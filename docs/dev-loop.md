# `/dev-loop`

## What it does

`/dev-loop` takes GitHub issues and produces pull requests. It plans each issue, implements it commit
by commit, reviews the result, runs your suite against it, pushes, and opens the pull request — each
issue in its own git worktree, several issues at once, with two human gates.

It is an **orchestrator**. The skill itself never writes code, plans, reviews or debugs: it does
intake, gates, worktree provisioning and removal, push and pull requests, and delegates everything else
to a roster of agents that ship with the plugin. That division is the whole design. The orchestrator
stays cheap and stays in the main worktree; the expensive work happens in subagents with their own
context windows, in checkouts that cannot collide.

`/implement` in [`mattpocock/skills`](https://github.com/mattpocock/skills) is the skill this is
adjacent to, and the comparison is the fastest way to see the shape. `/implement` commits to the
branch you are on, one ticket at a time, in your checkout. `/dev-loop` owns worktrees, parallel lanes,
layering, gates and bounded loops — all of which `/implement` explicitly declines. If you want one
ticket built on the branch you are standing on, reach for `/implement`. If you want three issues
worked at once and three pull requests at the end, reach for this.

## The vocabulary you need first

Four words, and the rest of this page reads.

| Word | What it means |
|---|---|
| **lane** | one issue's run, end to end |
| **sub-lane** | one pull request's worth of a lane, when the plan splits an issue across several |
| **layer** | the **horizontal** set of sub-lanes that run concurrently, all based on branches that already hold their commits |
| **stack** | the **vertical** chain of branches each based on the one below, sitting on the trunk |

A layer is not a stack. Three independent lanes sharing a layer form no chain at all — which is why
one word cannot serve for both, and why "layer 2 runs after layer 1" reads correctly where "stack 2
runs after stack 1" would assert the opposite. `CONTEXT.md` carries the full glossary.

## When to reach for it

You invoke this by typing `/dev-loop`. It is not something an agent reaches for on its own, and
invoking it **is** your explicit opt-in to multi-agent orchestration — the skill will not stop to ask
whether it should run the phases you just asked for.

| The work is… | Reach for |
|---|---|
| One or more issues on the tracker, already specified | `/dev-loop 41 42 43` |
| The same, and you will not be at the keyboard | `/dev-loop auto 41 42 43` |
| One ticket, on the branch you are standing on | `/implement` |
| Not written down as an issue yet | `/to-spec` then `/to-tickets`, then come back |
| Already built, and you want it checked | `/code-review` |
| Merged work you want reaped | `/dev-loop-cleanup` |

## Prerequisites

**The Workflow tool.** `/dev-loop` dispatches every stage through it. A session without it is refused
at intake, told the setting — `"enableWorkflows": true` in `~/.claude/settings.json` — and told that a
**restart is required**, because tool availability is fixed at session start. A supervised run asks you
once per machine and persists the answer in that settings file; a persisted refusal is honoured without
asking again. An unattended run asks nothing and writes nothing there — it refuses, and the next
supervised run is what offers you the choice.

**The plugin, installed rather than linked.** `/plugin install ieuanign-skills@ieuanign` is what
installs the agent roster. `npx skills add` picks up the skills alone, and a lane with no roster has
nothing to dispatch.

**The roster's preloaded skills, resolving.** Several of those agents preload a skill of the declared
dependency through their frontmatter, such as `code-writer`'s `mattpocock-skills:tdd`; the roster's own
`skills:` lines are the list. An entry that does not resolve is dropped silently, so the agent
launches without the method it was written around and returns less, which is indistinguishable from
clean code. Intake looks for each entry among the session's own skills and refuses the run when one is
absent, naming the agent and the entry — under both run modes, and asking nothing. Installing the
plugin is what supplies them; a dependency that is present but disabled, or whose version renamed the
skill, refuses the same way.

**`gh`, authenticated.** Every `gh` command runs inside a checkout of your repository, so the
repository is inferred from the remote and never passed.

**Nothing else is required — of a supervised run.** Everything the pipeline needs about *your*
repository it either derives at intake or asks you once and writes down, so there is no configuration
step to do first. An unattended run has nobody to ask, and three of those answers have no honest
default it could take instead: **Setup command**, **Full-suite command** and `.worktreeinclude`. Until
one supervised run — or `/setup-ieuanign-skills`, whose Part 4 supplies all three at once — has
supplied them, `auto` refuses and says which of them are missing.

## What one run does

Six acts, in order.

1. **Act 0 — intake.** Parse the arguments, derive the facts, read both repository profiles, check the
   gitignore preconditions, refuse the whole run when an unattended one lacks a prerequisite — and
   report, without refusing, a main checkout that is not at the trunk — fetch the issues, refuse lanes
   whose blockers are open, work out what a resumed run already has, ask for anything they are still
   missing, then label each surviving issue in-progress.
2. **Act 1 — Phase A.** One architect per issue, in parallel. Each plans against the trunk as fetched,
   whatever branch the main checkout holds; it produces a plan file and summary bullets, and comments
   those bullets on the issue.
3. **Gate 1 — plan approval.** Every lane presented at once: summary, plan path, open questions. This
   is where you edit a plan file before approving it, and where lanes that touch the same files get
   sorted into layers.
4. **Act 2 — provisioning.** A worktree per sub-lane of the current layer, plus the gitignored files
   your `.worktreeinclude` names, plus your Setup command.
5. **Act 3 — Phase B.** Per lane: a writer per plan commit, a debugger when one fails, a reviewer over
   the sub-lane's range, fix cycles, the command settling each criterion the diff could not show, then
   your full suite. Every loop bounded.
6. **Gate 2 — push and pull request.** Per layer, per sub-lane: push, open the pull request — and,
   where the profile's **CI wait** is `wait`, wait for its GitHub Actions runs, fixing a red one the
   change caused — then remove the worktree and close the lane. Then, once per batch, record the stack on GitHub.

An unattended run adds a seventh: **Act 4**, a per-lane cost log under `.scratch/dev-loop-cost/`.

## Run shapes

### One lane

`/dev-loop 42`. One architect, one plan, one worktree, one branch, one pull request. One layer, and
therefore exactly one Gate 2. This is the shape everything else is a variation on.

### Parallel lanes

`/dev-loop 41 42 43`. Three architects at once, three worktrees, three branches, three pull requests,
all based on the trunk and all in layer 1. They finish together, because a layer's Gate 2 fires when
the layer ends — so the first lane to finish waits for the slowest. That is
an accepted cost, not a bug.

Gate 1 is **one** interruption for the whole batch, not one per lane.

### Stacked lanes

Also `/dev-loop 41 42 43` — you do not ask for a stack, Gate 1 works out that you need one. Two things
put a lane in a layer above the bottom:

- **a real dependency** — B consumes what A creates. The pipeline posts a discovered-blocker comment
  on B's issue and asks you whether to stack B on A or defer it out of the batch.
- **a same-region co-touch** — both lanes edit the same region of the same file. B drops a layer too,
  and the pipeline says plainly that it was *sequenced to avoid a textual conflict, not because one
  lane needs the other*. No comment is posted, because there is no dependency to record.

Layer 2 is provisioned only after layer 1's Gate 2, from the completed branches. Each pull request is
based on the branch below it, and at the batch's last Gate 2 the chain is recorded on GitHub as a
stack — where the extension for that is installed. Where it is not, nothing fails and nothing prompts;
the bases are still chained and the body still carries the stacked note.

### A split issue

Some issues are one issue and several pull requests. The architect decides that in the plan's
`Commit / PR breakdown`, and the lane splits into **sub-lanes** — sequential, in the plan's order, each
its own branch, worktree, review, suite run and pull request.

Two things follow that surprise people:

- **A sub-lane whose code depends on the previous one waits for the next layer.** Provisioning it
  earlier would capture a base with zero feature commits.
- **Each sub-lane is judged only on the acceptance criteria it owns.** The plan states which; anything
  the plan left unlisted falls to the last sub-lane in plan order. The last sub-lane's pull request
  additionally carries a whole-issue roll-up, so whoever merges the top of a chain can see whether the
  issue as a whole was delivered.

### An unattended run

`/dev-loop auto 41 42 43`. `auto` leads, because the word deciding whether you will ever be asked for
approval should be the second one you type.

**Suppression removes the questions, not the work.** Every step of both gates still runs; each question
resolves to its unattended answer. Lanes with a `READY` plan proceed; a dependent lane is stacked
rather than deferred; each sub-lane pushes and opens the pull request its terminal state names — ready,
draft, or none — and, where the profile's **CI wait** is `wait`, waits for that pull request's CI and
flips it between draft and ready where CI changed the answer. The default, `none`, waits for nothing.

**And it never interviews you.** The one-time preconditions are not gates, so suppression is not what
governs them; they resolve on a rule of their own. A key with a documented default takes it for that
run and is written into no profile — persisting a value nobody chose would spend the repository's one
question, and the human who would have chosen it would never be asked — and the pull request body lists
which defaults the work was built on. A prerequisite with no honest default refuses the run instead:
one report naming every missing one, commented on every issue you named and sent as a single `failed`
message. It fires before any lane is claimed, so no label is written and no `start` message goes out,
and nothing is left marked in-progress by a run that never began.

Three things an unattended run does that a supervised one does not: it writes workflow labels and
issue comments as it goes, it sends a one-line message per lane at start and close, and it writes the
cost log. All three are reporting; none of them changes what a lane does.

**An unattended run ends with only the main worktree remaining**, unless a removal was refused or a
push failed. A supervised run additionally keeps every worktree its human was offered and did not take.

### A resumed run

`/dev-loop 42` again. There are no state files — the pipeline re-derives the stage from artifacts:

- a plan file with `Status: READY` skips Phase A;
- plan commits already in the branch's git log are done, and a sub-lane whose commits are all present
  resumes by re-running the review, which is safe and idempotent;
- a worktree that already exists is reused as-is; a branch without a worktree is reattached.

This is also the answer to "the session died". Type the same command again.

### Cleanup

`/dev-loop-cleanup` is its own skill, so reaping does not load the pipeline. It **proposes, then
reaps**. One table lists every candidate this plugin's skills left behind, a row per branch:

`Lane | PR | Worktree | Branch | Scratch | Recommend | Why`

`/dev-loop-cleanup [auto] [<issue>]`. The scope is one argument and the mode another: an issue number
gathers one lane, `pr-<n>` or `infrastructure-<mode>` gathers that key, and a bare run gathers
everything. Either way the scope decides only what is shown, and nothing has happened when the table
prints.

Without `auto` the run stops at that table: what you pick from it is the whole of what gets deleted.
With `auto` it asks nothing and reaps exactly the `remove` rows — never a `keep`, never a row the table
does not show. The table is then the report of what was kept and why, followed by one line per reaped
row. A removal git refuses is reported with the refusal's own output and the row kept.

Beside a lane's worktree, branch and `.scratch/**/<n>-*.md` files, the candidates are:

- a lane's cost log, `.scratch/dev-loop-cost/<n>.txt`, in that lane's Scratch cell;
- `/mockup`'s branches `mockup/<N>-<slug>` and `design-fix/<N>-<slug>`, and its draft folder
  `.scratch/mockups/<N>-<slug>/` as a row of its own;
- `/infrastructure`'s worktree, a sibling of the checkout at `<checkout>-infrastructure-<mode>`, and its
  branches `infrastructure/<mode>` and `infrastructure/<mode>-<k>`;
- a `/pr-comments` worktree, `pr-<n>`, as a row keyed by its pull request;
- the staged phase scripts, `.scratch/dev-loop-scripts/`, as one row keyed `staged-scripts`;
- the main checkout itself, where it is on a branch other than the default, as one row keyed
  `main-checkout` — gathered only by a run with no scoping argument.

`remove` is recommended only where both halves hold: the pull request is **merged**, and the worktree
is clean — or absent, which is the ordinary case and has nothing to be dirty. The merge alone will not
do, because it says nothing about whether the run holding that checkout has finished with it — the
clean half is what answers that. A pull request **closed without merging** passes the first half only
when its head is the local branch's tip, so no unpushed commit goes with the branch. A draft folder has
no pull request: it is `remove` once its PRD's issue is closed, and so is a lane left with only its
scratch files, by its own issue. The staged scripts are always `remove`, since every run stages its own
copy before it reads one. Every other row is `keep`, with **Why** naming what failed — including a
state that could not be read, which is never taken as permission.

The `main-checkout` row is never `remove` and never a pick. Where both halves hold for its branch it is
`switch`, and its **Why** carries `git switch <default> && git pull --ff-only` for you to run; a later
cleanup can then reap the branch. Cleanup never switches the checkout itself, in either mode — `auto`
included. A lane row for that same branch is decided and reaped as it would be without it.

Each reaped row goes in one order — worktree, then branch, then scratch files — since a branch
checked out in a worktree is held by that checkout for as long as it stands. That first step is the
hand-off for the worktree `/dev-loop` deliberately left standing: cleanup is where its removal is
offered to you, once its pull request has merged. Worktree removal never passes `--force`, in either
mode. Safe to run at any time, including while another batch is mid-layer.

## Configuration

There is one rule, and it decides where a new value goes without a debate:

> **Varies per run → argument. Varies per repository → profile. Does not vary → constant.**

Your repository's own answers live in two files, split by what a fact describes rather than by who
reads it. `docs/agents/dev-loop.md` holds this pipeline's own artifacts — **Branch template**, **PR
title format**, **PR body template**, **CI wait**, **Constraints**. `docs/agents/worktree.md` holds what any skill
provisioning a worktree needs, this pipeline or not — **Setup command**, **Full-suite command**, **Fix
cycles** — so a second skill provisioning one reads those three without reading a profile named for a
pipeline it is not. Each key lives in exactly one of the two and is looked up there alone: one the
file lacks is missing, and is asked for rather than found in the other.

Both are written by the pipeline itself under **ask-then-persist**: the first time a run genuinely
needs a value it asks once, writes the answer down, and never asks again. A persisted `none` counts as
an answer. **The interview is the supervised run's alone**: an unattended run asks nothing and writes
nothing to either file, taking a key's documented default for that run only where it has one and
refusing where it does not. So a repository with no profile is never one you have to configure first —
it is one whose first gated run does the configuring, or whose `/setup-ieuanign-skills` wrote both
files up front in its Parts 4 and 5.

The rule **refuses** three things, and this page states them. They bind how the pipeline is configured
rather than what a run performs, so the skill carries neither them nor the reasoning behind them:

- **No per-repository effort tiers** — run spend that varies by repository cannot be compared across
  them, and the per-stage tiers are the whole argument for tiering at all.
- **No per-run overrides of gates, stages or cost reporting** — an override would be a second way to
  configure a run, and the run mode already selects everything a run is permitted to select.
- **The cost reporting target stays a constant** — it was measured as a single median across
  repositories, and nothing yet suggests it varies by one.

Each is a cheap promotion from constant to profile key if a repository ever actually needs one, and
that cheapness is the reason to refuse now rather than pre-empt.

Everything that makes `/dev-loop` fit *your* repository better is covered in
[improving-dev-loop.md](./improving-dev-loop.md).

## Common questions

**It appended `.claude/worktrees/` to my `.gitignore`, and the line was already there.**

It should not, and does not: the remedy reads the file first and skips an append where the exact line
is present. What it *does* do is probe **a path underneath** the directory rather than the directory
itself — `git check-ignore -q .claude/worktrees/probe`, never `.claude/worktrees`. `git check-ignore`
cannot classify a bare path as a directory unless that directory exists on disk, so a trailing-slash
pattern reports a correctly-configured repository as *unignored* right up until the first run creates
the directory — which is exactly when the check runs. A child answers the same question without
needing the classification: everything under an ignored directory is ignored, so the probe agrees with
the entry however it is written, and the probe path need not exist.

**A lane opened a draft pull request and I do not know why.**

Look at the top of the body. A draft carries a **Why this is a draft** line per trigger that fired, and
there are exactly five: open reviewer findings after the fix-cycle bound, a red suite at the gate's
ceiling, a red CI run on the pull request, an acceptance criterion the sub-lane owns that is `partial`
or `not-met` (or `suite` with neither the suite nor CI passed), or the sub-lane ending mid-pipeline. A
`partial` there is one no command could settle — a person is needed — or one whose check did not run.
The sections below it carry the detail.
A draft is the honest signal that the pipeline could not finish its own job.

**A lane finished and its issue still shows unticked checkboxes.**

Expected. The pipeline is **append-only** on anything a human authored: it comments, it adds and
removes its own workflow labels, and it sets state only on artifacts it created. It never edits an
issue body and never ticks a checkbox. The per-criterion verdicts are *reported* — in the pull request
body and in the lane's conclusion — because the closing keyword closes the issue on merge anyway, and
an issue body is the one artifact in the pipeline a human wrote by hand.

**Why does planning look so expensive in the cost log?**

Because it is: planning is roughly three tenths of a lane, and it lands in a **different transcript
directory** from execution's. A cost report that missed it would understate a lane by a third, which is
why the run keeps every transcript directory it touches — planning, every layer, and any Gate 1 re-run
of a blocked lane's architect.

**Can I set a token budget per lane?**

No, and this is deliberate rather than unbuilt. **Token spend is reported and enforced nowhere.**
A ceiling was specified once and dropped, for four reasons it could not work and one load-bearing
reason it was unnecessary: a lane is already bounded from five directions, and the most
expensive lane in the measured set was not stuck — it was thirteen commits of genuine work against a
median of three. A ceiling would not have caught a runaway; it would have refused a big issue.

**The suite gate says `not run`.**

That is a state of its own and is never reported as passed. Either the Full-suite command in
`docs/agents/worktree.md` is `none` — a real, persisted answer for a repository whose suite needs
infrastructure the pipeline does not stand up — or the gate found the command unrunnable. Either way
the pull request body says so, rather than showing an empty result that reads as green.

**A sub-lane ended and its worktree is still there.**

Under `gated` that is the design: you are here, you are expected to pick that branch up in that
checkout, and `/dev-loop-cleanup` is what later proposes its removal for you to accept, once the pull
request has merged. Under `unattended` it means one of two things — the push did not succeed, or
`git worktree remove` refused. A refusal means work was left behind, and the refusal **is** the
dirty-work guard: the pipeline never passes `--force`, so it can never talk its way past one. The run
reports `git status --porcelain` verbatim so you can see what.

**My session died mid-run. Is there a watchdog?**

No, deliberately. When the session stops — a rate limit, a closed terminal, a sleeping machine — no
code runs, so nothing is caught, and only what already reached GitHub survives. That is why the
in-progress label is written **before a single token is spent**: a start with no close, plus an issue
still wearing in-progress, reads as a dead run by inspection. You typed the command and can see your
own terminal; a watchdog is out of scope.

**Two lanes touched the same file and I got a merge conflict anyway.**

Possible, and bounded. The pipeline sorts overlaps into three outcomes and only serialises two of
them; an additive co-touch stays parallel and accepts the trivial rebase, because serialising it would
cost a whole layer of wall-clock. If a same-region overlap was read as additive, the conflict lands on
whoever merges — exactly where it lands today. You can move that line for your repository, in the
**Overlapping changes** section of `.claude/rules/pr-separation.md`.

**My main checkout is parked on another branch. Does the run care?**

No. Every lane branches from the trunk, `origin/<default>` as Act 0 fetched it, and every architect
plans against that same commit — reading the files it needs from the commit, not from your working
tree — so a checkout left on a branch merged weeks ago costs the run nothing, and the pipeline never
moves it. An unattended run says so in its output, naming the branch and whether its pull request
merged, and `/dev-loop-cleanup` shows a `main-checkout` row with the command to switch back.

## It's working if

- Gate 1 arrives **once** for the whole batch, with every lane's summary and plan path in it — not
  once per issue.
- The plan files exist on disk under `.scratch/`, at tens of kilobytes, and the issue comment carries
  the summary bullets and the path rather than the plan itself.
- Each lane's worktree appears under `.claude/worktrees/` while it runs, and is gone once its pull
  request opens.
- Every pull request body carries a Suite line that says `passed`, `failed` with identifiers, or
  `not run` with a reason — never a blank.
- A batch that stacked shows its pull requests chained by base, and each body carries the stacked note
  whether or not the stack extension is installed.
- An ended sub-lane's report names its label, its stage, the verbatim contract lines that produced it,
  its attempt log in order, and `/dev-loop <n>` as the resume command.
- Nothing in the run ever force-pushes, converts a pull request it did not open, or edits an issue
  body.
