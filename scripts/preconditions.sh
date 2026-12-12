#!/usr/bin/env bash
set -euo pipefail

# The dev-loop preconditions module run by path over throwaway git repositories, with `gh` stubbed
# on PATH so nothing reaches the network.

REPO="$(cd "$(dirname "$0")/.." && pwd)"
MODULE="$REPO/skills/dev-loop/preconditions.mjs"

# Outside any work tree: a fixture nested in this checkout would resolve this repository's refs.
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# A caller's global config (signing, hooks, default branch) must not change what a fixture repo is.
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null
export GIT_AUTHOR_NAME=fixture GIT_AUTHOR_EMAIL=fixture@example.invalid
export GIT_COMMITTER_NAME=fixture GIT_COMMITTER_EMAIL=fixture@example.invalid

failed=0
n=0

ok() { echo "ok    preconditions: $1"; }
fail() {
  echo "FAIL  preconditions: $1" >&2
  shift
  [ "$#" -eq 0 ] || printf '      %s\n' "$@" >&2
  failed=1
}

# The stub logs every call to $GH_LOG and answers `gh pr view` per $GH_STUB: merged, open or fail.
mkdir -p "$work/bin"
cat >"$work/bin/gh" <<'EOF'
#!/usr/bin/env bash
echo "$*" >>"$GH_LOG"
[ "$1 $2" = "pr view" ] || { echo "gh stub: unexpected call: $*" >&2; exit 64; }
case "${GH_STUB:-}" in
  merged) echo '{"number":7,"state":"MERGED","mergedAt":"2026-01-01T00:00:00Z"}' ;;
  open) echo '{"number":8,"state":"OPEN","mergedAt":null}' ;;
  *) echo "gh stub: failing on purpose" >&2; exit 1 ;;
esac
EOF
chmod +x "$work/bin/gh"
export PATH="$work/bin:$PATH"
export GH_LOG="$work/gh-calls"

# The first two blocks as they stood before the main-checkout report; a change to either fails here.
COMPLETE='### Missing, cannot run

None.

### Missing, default taken

None.'
NO_INCLUDE='### Missing, cannot run

- **`.worktreeinclude`** — the repository root, tracked, in gitignore syntax — one gated `/dev-loop` run offers the candidates and writes the file.

### Missing, default taken

None.'
UNAFFECTED='This run is unaffected: plans are drawn against the trunk and worktrees branched from it.'

# A fresh repository on `main` with a complete profile, its trunk fabricated at HEAD; cwd moves into it.
new_repo() {
  n=$((n + 1))
  root="$work/repo-$n"
  mkdir -p "$root/docs/agents"
  cd "$root"
  git init -q -b main
  printf '## Branch template\nfeat/{issue}\n## PR title format\nx\n## PR body template\nx\n## CI wait\nnone\n' \
    >docs/agents/dev-loop.md
  printf '## Setup command\nnpm ci\n## Full-suite command\nnpm test\n## Fix cycles\n2\n' >docs/agents/worktree.md
  echo '!.claude/worktrees/**' >.worktreeinclude
  git add -A
  git commit -q -m initial
  git update-ref refs/remotes/origin/main HEAD
  git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/main
  : >"$GH_LOG"
}

# expect <scenario> <want-exit> <want-stdout> — runs the module on $root with $GH_STUB as set.
expect() {
  local scenario="$1" want_rc="$2" want_out="$3" out rc
  out="$(node "$MODULE" "$root" dev-loop 2>"$work/stderr")" && rc=0 || rc=$?
  if [ "$rc" -ne "$want_rc" ]; then
    fail "$scenario" "exit $rc, expected $want_rc" "stdout: $out" "stderr: $(cat "$work/stderr")"
  elif [ "$out" != "$want_out" ]; then
    fail "$scenario" "stdout: $(printf '%q' "$out")" "expected: $(printf '%q' "$want_out")"
  else
    ok "$scenario"
  fi
}

expect_no_gh() {
  if [ -s "$GH_LOG" ]; then fail "$1: gh not called" "called: $(cat "$GH_LOG")"; else ok "$1: gh not called"; fi
}

new_repo
expect "HEAD at the trunk: no entry" 0 "$COMPLETE

### Main checkout

At the trunk, \`origin/main\`."
expect_no_gh "HEAD at the trunk"

# A branch one commit past the trunk.
on_branch() {
  git checkout -q -b "$1"
  git commit -q --allow-empty -m "on $1"
}

new_repo
on_branch feature
GH_STUB=merged expect "a branch whose pull request merged" 0 "$COMPLETE

### Main checkout

$UNAFFECTED

- **\`feature\`** — not at the trunk, \`origin/main\` — its pull request #7 merged."

new_repo
on_branch feature
GH_STUB=open expect "a branch whose pull request is open" 0 "$COMPLETE

### Main checkout

$UNAFFECTED

- **\`feature\`** — not at the trunk, \`origin/main\` — its pull request #8 is not merged."

new_repo
on_branch feature
rm .worktreeinclude
GH_STUB=fail expect "gh failing: not read, never not merged; exit from the first block" 1 "$NO_INCLUDE

### Main checkout

$UNAFFECTED

- **\`feature\`** — not at the trunk, \`origin/main\` — its pull request was not read."

new_repo
git commit -q --allow-empty -m ahead
expect "the default branch off the trunk" 0 "$COMPLETE

### Main checkout

$UNAFFECTED

- **\`main\`** — not at the trunk, \`origin/main\`."
expect_no_gh "the default branch off the trunk"

new_repo
git commit -q --allow-empty -m ahead
git checkout -q --detach
expect "a detached HEAD off the trunk" 0 "$COMPLETE

### Main checkout

$UNAFFECTED

- **Detached \`HEAD\`** — not at the trunk, \`origin/main\`."
expect_no_gh "a detached HEAD off the trunk"

new_repo
git symbolic-ref -d refs/remotes/origin/HEAD
git update-ref -d refs/remotes/origin/main
rm .worktreeinclude
expect "a trunk git cannot resolve: an entry, exit from the first block" 1 "$NO_INCLUDE

### Main checkout

$UNAFFECTED

- **\`origin/main\`** — git cannot resolve the trunk."
expect_no_gh "a trunk git cannot resolve"

exit "$failed"
