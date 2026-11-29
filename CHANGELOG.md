# ieuanign-skills

## 0.37.1

### Patch Changes

- [#419](https://github.com/ieuanign/skills/pull/419) [`a5293dd`](https://github.com/ieuanign/skills/commit/a5293dd935254508f5f014bcff7e38349ff430e8) Thanks [@ieuanign](https://github.com/ieuanign)! - infrastructure: on a repository whose GitHub plan withholds rulesets, branch protection and GitHub environments (a private repository on GitHub Free), one read decides that the plan's features are unavailable and neither mode raises a person's part nobody can close. First-run sets the merge method alone; environment binds its deployment jobs to no GitHub environment, on repository secrets and variables named `<ENVIRONMENT>_<name>` that the Repository part sets. Both name what is unavailable — GitHub's message, and a paid plan or a public repository as the two ways to have it — in the pull request body and the return, and a run after an upgrade or after the repository goes public builds what was unavailable ([#418](https://github.com/ieuanign/skills/issues/418)).

## 0.37.0

### Minor Changes

- [`f246c4a`](https://github.com/ieuanign/skills/commit/f246c4a4e2fcb4f34dcc5e22d80b00d05355a4dd) Thanks [@ieuanign](https://github.com/ieuanign)! - architecture: a new skill that keeps a project's Architecture in `docs/architecture/` — an index plus blueprint, data, behavior and deployment sections, each saying what and why per layer with a mermaid diagram — and plans each PRD against it as a Spec, an issue under the PRD listing its changes to the Architecture, which `/to-tickets` then cuts into tickets. Observe drafts the Architecture from the code and Spec drafts a PRD's changes against it, each returning one question set and asking nobody; Write turns an answered set into the Architecture or the Spec, adds the agents' pointer in `docs/agents/domain.md` only where missing, and never commits; Check reports every checklist line and drift against the code, writing nothing. Bundles a template and a worked example that passes its own Check. Model-invoked.

- [#412](https://github.com/ieuanign/skills/pull/412) [`1d2f7e6`](https://github.com/ieuanign/skills/commit/1d2f7e63a5ebbf9f3739163bf4c6ab49b6411796) Thanks [@ieuanign](https://github.com/ieuanign)! - setup-ieuanign-skills: the stacked pull requests reference says what to do with a pull request a rebase empties — close it unmerged with a comment naming the pull request its change now sits in, base the one above it on the one below, then `gh stack rebase` and `gh stack push`, each step beside the reason it comes where it does. The rule file carries the instruction, and its pointer names the new case.

## 0.36.0

### Minor Changes

- [`ad1cc3f`](https://github.com/ieuanign/skills/commit/ad1cc3f952d2d0188ce659b2ac8c7f3ee2a1cb9e) Thanks [@ieuanign](https://github.com/ieuanign)! - A change that breaks an existing test now carries that test's update, whatever area order the PR separation policy names: the `architecture-engineer` puts the update in the commit that breaks the test and names its files in that commit's breakdown entry, and the `pr-separation.md` template's **Order** section says the order places new tests, not updates to existing ones.

- [`fc7d8f6`](https://github.com/ieuanign/skills/commit/fc7d8f63d50c1e7298a8983130bb4195f882db08) Thanks [@ieuanign](https://github.com/ieuanign)! - qa-review: a title starting `test(e2e): #<n>` is reviewed as a PRD's `test(e2e):` pull request only when issue `#<n>` carries a comment headed `## Test cases`. A ticket's own end-to-end pull request, which carries the same title shape, is now reviewed as a ticket's pull request instead of stopping for want of test cases. A PRD with no `## Test cases` comment still stops the review, writing nothing.

### Patch Changes

- [`85e58c0`](https://github.com/ieuanign/skills/commit/85e58c0fed85472977e5d6179046f45e41823cc9) Thanks [@ieuanign](https://github.com/ieuanign)! - infrastructure, setup-infra, infra-report, infra-diagnose: nine fixes from running the skills unattended on a Compose staging ([#398](https://github.com/ieuanign/skills/issues/398)).

  - Every pull request `infrastructure` opens ends with the `## Undo` section, so `check` can pass an `environment` or `first-run` pull request.
  - `check` reverts every commit a rebase merge landed, not only the last, and judges each workflow's newest run at the merge commit rather than every run.
  - `apply` now deploys an environment that has no successful Deployment yet, dispatching `deployment.yml` at the commit it applied and returning the run's conclusion and link.
  - A change to the Compose files or the monitoring stack alone deploys every service. `changed-paths.sh` is version 2 (`changed-paths.sh <environment> [<glob>…]`) and is now an `environment` deliverable; the next `environment` or `maintain` run refreshes a shipped copy and reports an edited one.
  - A contact point's numeric id, such as a Telegram chat id, is provisioned as a quoted literal, which Grafana accepts where it refuses an expanded variable.
  - Each credential key names its file's form. A provider or DNS file holds the value alone, one line — a `KEY=value` line no longer works; rewrite it. The Grafana file is a `curl` config holding `header = "Authorization: Bearer <token>"`.
  - `INFRA_CREDENTIAL_GITHUB` names the token's permissions: Administration write and Environments write.
  - A wizard script reads the repository's name before any `cd`, so the runner's registration URL is right.

## 0.35.0

### Minor Changes

- [`7074808`](https://github.com/ieuanign/skills/commit/7074808f626521512c86e80df993b0bc6f75a191) Thanks [@ieuanign](https://github.com/ieuanign)! - delivery-policy and infrastructure: each environment gains a `runner` rule — `github-hosted`, the recommendation, or `self-hosted` with the `runner_label` the runner registers with — and Observe reads it from an existing deploy job's `runs-on`. With `self-hosted`, `infrastructure` puts the deployment job on that runner, and the wizard's Machine part registers the runner as a service and, on a public repository, first sets the fork pull-request approval policy to `all_external_contributors`. An existing policy fails Check with `environments.<name>.runner: missing` until a later `/setup-infra` run writes it.

## 0.34.0

### Minor Changes

- [#395](https://github.com/ieuanign/skills/pull/395) [`afc046a`](https://github.com/ieuanign/skills/commit/afc046ac9678610966b06a78eabdeca6cb3f4f68) Thanks [@ieuanign](https://github.com/ieuanign)! - qa-review: a repository whose CI runs every end-to-end test on each pull request can say so in `docs/agents/qa.md`, `## End-to-end scope`: `prd — <job>`, naming that CI job. The `test(e2e):` pull request then runs only the tests tagged `@REQ-<PRD>.` — the PRD's own and its bugs' — marks a case whose test lacks that tag `no-test`, skips assigning older tests' failures, and its verdict reads `Older tests: run by <job>, not here`. The guards on a retired case's test and on a diff that changes an older test stay. With no profile, or `all`, nothing changes.

## 0.33.0

### Minor Changes

- [#393](https://github.com/ieuanign/skills/pull/393) [`6b8911e`](https://github.com/ieuanign/skills/commit/6b8911ed6fc0637be4dbd3650dd55c194c6e24aa) Thanks [@ieuanign](https://github.com/ieuanign)! - test-cases: the `## Test cases` comment opens with a summary a person can scan when approving the cases — a line counting the positive and negative cases, then a table of the comment's cases (case, what it checks, requirement, kind, priority, surface) built only from each case's heading and `Requirement:` line. The Assumptions fold into a `<details>` whose `<summary>` carries their count; Retires stays open, and the cases follow unchanged after a `---`. A continuation comment carries a table of its own cases. Revise keeps every table and count in step and moves a comment in the older layout to this one; the checklist gains a line that the table matches the cases. A reader that found the Assumptions by their `**Assumptions**` line reads the `<summary>` instead.

## 0.32.0

### Minor Changes

- [`e6dab6a`](https://github.com/ieuanign/skills/commit/e6dab6aac50f59dd8bb09b048a03a6f5d4612a84) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: an unattended run settles what it can before it drafts. A `partial` criterion now carries the reviewer's `check` — one command whose exit status settles it — and the lane runs it after review: exit 0 is `met`, anything else `not-met`, and only a criterion a person must settle stays `partial`. Where a repository opts in with the new `docs/agents/dev-loop.md` key **CI wait** — `wait`, against the default `none`, which waits for nothing — Gate 2 then waits for the GitHub Actions runs its push started: a red run the change caused goes through a debugger and writer fix cycle of at most 3 rounds, pushed forward and never forced; one it did not cause ends the sub-lane. Under `unattended` the pull request flips between draft and ready where CI changed the answer, and the worktree, closing message and label all follow CI. The pull request body gains a **CI** section beneath **Suite**.

- [`36582da`](https://github.com/ieuanign/skills/commit/36582dae33d7472a49905b158eb1e242ee554617) Thanks [@ieuanign](https://github.com/ieuanign)! - qa-review: the `test(e2e):` pull request runs every end-to-end test on the branch, not only the PRD's own, and the verdict records the run's duration. An older test that fails twice is run alone at the trunk fork point — failing there too it is `fails on <trunk> too` and fails nothing — or else bisected up the stack to the lowest pull request whose head fails it, which answers for it as `not-met` (`not-met — assigned to #<n>` on the e2e pull request) or, where the older case and this PRD's requirement cannot both hold, as a `conflicts` line that fails the status and faults the test cases or the PRD. A retired case's test still on the branch is `not-met`, and a diff that changes or deletes another older case's test is `not-met` on the pull request whose diff does it.

## 0.31.0

### Minor Changes

- [#375](https://github.com/ieuanign/skills/pull/375) [`79d3f05`](https://github.com/ieuanign/skills/commit/79d3f05eade0cf1873d072cc25e3dc26b95cd33b) Thanks [@ieuanign](https://github.com/ieuanign)! - mockup: a draft is drawn from the reference page, and everything it adds is listed, where a page's own `<style>` or an inline `style` could redraw anything without counting as an addition.

  - Build reads `reference.html` and `skeleton.css` for each surface the screens use, then looks each pattern up by the screen's surface: that surface's design prototypes first, then its kit at the path the components comment names.
  - Every screen carries a `sources` list in the design record: one line per pattern, naming the path where it is already built, from the repository root. Confirm carries it into the design prototype's panel with `settled`, `todo` and `choices`, and the panel draws it as its own section.
  - `<style data-additions>` is the one way a draft adds. Every rule in it is on the footer's additions list, and an addition is new, never a restyle: a rule whose selector `skeleton.css` already defines is a conflict.
  - A page has no inline `style` but a custom property carrying a value a component takes, and a design prototype has no `<style>` at all.
  - The template's `prototype.html` follows it: its toast's rule moves into `skeleton.css` as `.toast`, and its panel carries a `sources` list.

  The skill's checklist fails a class defined neither in `skeleton.css` nor in the page's `<style data-additions>`, a `sources` line naming a path that does not exist, an inline `style` that is no custom property, a `<style>` that is not `<style data-additions>`, a rule of `<style data-additions>` missing from the additions list or written on a selector `skeleton.css` defines, and any `<style>` on a design prototype.

  **For a project already set up:** copy the contract comment from the template's `skeleton.html` into the project's. A design prototype with a `<style>` of its own moves its rules into `skeleton.css`, with an example on `reference.html`, and drops the block. A page gets its `sources` list the next time a PRD's Confirm writes it; no check fails a design prototype from before this change for carrying none.

- [#376](https://github.com/ieuanign/skills/pull/376) [`d11f7c6`](https://github.com/ieuanign/skills/commit/d11f7c61810f7748f6c2e7e8dc7b6f6c1766f692) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: Adopt reads a prototype folder the project keeps — one page per screen, sharing a stylesheet and a script, at a path the person names — where it read a design system from code alone.

  - Adopt is picked for a prototype folder as it is for a token file and a component kit, while `docs/design-system/skeleton.html` does not exist. Upgrade still does not read one.
  - Review reads every page in the folder, the stylesheet and the script they share, and each page's own `<style>`, beside the code. A token or component of the folder that differs from the app's token file or kit is listed as missing.
  - The shared script is sorted hook by hook, a hook being one behaviour the script gives the pages. Each is one the skeleton has, noted with the skeleton's attribute for it as the contract comment names it, or one the skeleton lacks, which becomes a project hook. None is dropped.
  - The shared stylesheet's components and layouts go into `skeleton.css` under the frame of each surface they draw, and the rules of a page's own `<style>` join them.
  - Each project hook goes into `PROJECT.hooks` in `project.js`, written as the contract comment's hook rule has it. The personas go into `PROJECT.personas` and the shell into `PROJECT.shells`, item for item and route for route. Nothing of the folder goes into `skeleton.js`.
  - The tokens follow One source for the tokens: the app's token file where it has one, otherwise the custom properties of the folder's stylesheet, name for name and value for value.
  - The folder's pages are left where they are: none is rewritten, moved or copied under `docs/design/`, and the index gets no row for one.

  Adopt's return lists every hook of the script with where it went — the skeleton's attribute for it, or its name in `project.js` — beside the files written, the list of what is missing and the checklist result.

- [#377](https://github.com/ieuanign/skills/pull/377) [`4c92ded`](https://github.com/ieuanign/skills/commit/4c92dede61c381a280a19c5c6f38beba66978181) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a new branch, **Fold**, for a project whose screens already exist as pages that are not design prototypes. It is picked when a person asks for pages to be folded in: a prototype folder's pages, or pages under `docs/design/` that are not design prototypes, such as one page per PRD. It needs `docs/design-system/prototype.html` and `docs/design/index.html`, and where either is missing it writes nothing and names the branch that writes it.

  Fold rewrites each page asked for into design prototypes built from `prototype.html` to the contract comment, one per screen, so a page of several screens is split. Each keeps every state, control and link, and its notes go to the panel. A hook the skeleton has is written as the skeleton's attribute, a rule of the page's own `<style>` moves into `skeleton.css` with an example on `reference.html`, and a value the comment requires that the page lacks is taken from the page's own name or path and listed in the return. Requirement ids are found on the page, never made up: a page naming none gets an empty `data-req`.

  A screen that already has a design prototype is never written over. The differences are recorded as a `conflicts` item on that design prototype, naming both sides and their paths, and the old page is left as it was. Fold rules on no conflict.

  Fold deletes an old page only once the design prototype written from it passes `mockup`'s Check, after pointing every link to it at the new page. A fail it cannot fix leaves the old page as it was and takes its design prototype and row back out. It deletes nothing else — not a prototype folder's stylesheet or script, not `brand/` — rewrites no token and commits nothing: every file, the deletions among them, waits on the person's review.

  The index gains a list of the pages not folded yet, under its own heading, each linking the page where it still is. The contract comment's Index block marks it up, and it is absent when empty. Fold takes one batch, the folder or the list a person named, and that list is the record of what remains. Build, Adopt and Upgrade write it too, for each page under `docs/design/` that is neither the index nor a design prototype.

  mockup: Build and Check tell a design prototype from any other page under `docs/design/`. A page not folded yet marks no screen existing, is neither read nor folded by Build, and needs no row on the index. Check takes a design prototype's PRDs from its `data-req` ids, so it needs no `N`; with an empty `data-req` it reads no PRD, and each line that reads one passes.

  **For a project already set up:** the contract comment changed, so run `/design-system` and it picks Upgrade, which brings the Index block in; then ask it to fold, naming the folder or the pages. Review the uncommitted files, the deletions among them, before committing them.

- [#374](https://github.com/ieuanign/skills/pull/374) [`59e958f`](https://github.com/ieuanign/skills/commit/59e958f6cba66d1d9fb4c0fa676ebd765c4a81ae) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: the skeleton holds each surface's own components and the layouts pages share, where it held one kit, the web's, and no layout.

  - `skeleton.css` heads its components with a kits comment: one entry per surface, in the contract's names, each the kit's repo path or `none yet`.
  - A surface's own components sit under its frame, after the web's, which stay bare. The template ships the email's button, `.frame-email .button`: a link drawn as a button, with the email's padding and radius.
  - A layouts part follows the components, each layout a class. `.page` and `.page.narrow` move there unchanged, joined by a page header with its actions (`.page-header`, `.page-actions`) and a list under its toolbar (`.list`, `.list-toolbar`).
  - `reference.html` has a section per surface the skeleton frames — Web, Phone, Email, PDF, Notification — each drawing the surface's frame with its components inside, in place of one Components section and a Frames section. A Layouts section draws each layout with its regions labelled.

  Adopt reads each surface's kit — the web kit, the mobile app's, the email templates, the PDF templates — and the app's pages for the arrangements two or more share, and lists as a gap a value, in code that cannot read the token file, that equals no token. Build takes each surface's components and the layouts from the chosen direction.

  The skill's checklist fails a surface whose kit is named with no components drawn inside its frame on the reference page, and a layout with no example there.

  **For a project already set up:** the contract comment in `skeleton.html` changed, so `/design-system` picks Upgrade. Each surface's components, the kit paths and the layouts are read from the code as Adopt steps 1 and 2 read them. Pages already drawn need no edit.

### Patch Changes

- [#379](https://github.com/ieuanign/skills/pull/379) [`a80b376`](https://github.com/ieuanign/skills/commit/a80b3761d72f7258147df9fadefb3497aa9c9acc) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system and mockup: the same rules, arranged for a shorter read. Nothing either skill writes changes.

  design-system: each branch but Check now lives in its own file under `branches/`, read only when that branch is picked, and what the skeleton, the reference page and the index hold once written is in `writing.md`, which Build, Adopt and Upgrade read with their own file. `SKILL.md` keeps what every branch needs, and says outright to read the contract comment before writing or checking a page: what the design system is, the template and its line, One source for the tokens, Pick the branch, Check, Contrast and the checklist. A run reads about half of what it did. A hook, a design prototype and a prototype folder are each defined once, at the top, and "the components comment" is the one name for the comment in `skeleton.css` that names each surface's kit.

  mockup: Build's Inventory and Patterns steps, Confirm's Transform step and Check are set out as lists, and a step in another branch is referred to by its name, never its number.

## 0.30.0

### Minor Changes

- [`2197756`](https://github.com/ieuanign/skills/commit/2197756b4e7b26ac553d2c405123a5dc958ba9ec) Thanks [@ieuanign](https://github.com/ieuanign)! - qa-review: a failing case is also an inline comment on the line that fails it. A `not-met` or `no-test` case whose evidence is a `file:line` on the head side of the pull request's diff is posted as an inline comment at that line, in the same comment-only review as the verdict — one review, body and comments together, on every verdict the skill posts. A case with no such line stays in the body alone. A later run resolves the thread of a case that is now `met`, and no other thread — not a person's, not one whose case is `untested`, not run or out of scope — and a case that already has an open thread gets no second one. The verdict body and the `qa/review` status are unchanged, so `/pr-comments` reads each failing case as its own fix-or-skip row beside the one row for the body.

## 0.29.0

### Minor Changes

- [`b5200fa`](https://github.com/ieuanign/skills/commit/b5200fab76d3b9cafca280028a62f4d9d191160a) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop-cleanup: `/dev-loop-cleanup auto` reaps every row the table recommends removing and asks nothing, so an unattended run can be followed by an unattended tidy-up; a run without `auto` is unchanged. The table now also lists what the plugin's other skills leave: a lane's cost log, `mockup`'s two branches and its draft folder — `remove` once the PRD's issue is closed — and `infrastructure`'s sibling worktree and its branches. A pull request closed without merging counts as `remove` when its head is the local tip, so nothing unpushed is lost. Reaping the infrastructure worktree by a glob over sibling paths was rejected: the one exact path `git worktree list` reports is the only shape admitted outside the worktrees folder.

- [`7aa24c5`](https://github.com/ieuanign/skills/commit/7aa24c5742ab6d52ee217756155fc42d9971ad2a) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a project's design prototypes are now listed on one page, `docs/design/index.html`, written from the new `template/index.html`. It holds a section for each folder under `docs/design/`, with the app's name and a "Start at" link to the screen a person reaches first, and in it a row for each view: the screen's name linking to the page, its route, and one line on what it shows. A row is keyed by its page's path in `data-page` and carries the page's `data-route`, so a person may put the rows and the sections in any order. A second row for the same page opens it in a state or as a persona. The markup is the new "Index" section of the contract comment in `skeleton.html`.

  Every design prototype's floating panel now opens with a link "All pages" to the index. `skeleton.js` draws it, so no page carries it.

  mockup: a design prototype's folder is the app the screen belongs to, no longer its surface. A project names its folders — a staff app and a customer site are two, both web — and one with a single app per surface keeps the surface's name, as `web`. How a screen is framed is still its `data-surface`. Build files a new screen in the folder whose pages carry its shell or link to it, and opens a folder for an app that has none.

  Confirm keeps the index current: a row for each new design prototype under its folder's section, a section for each new folder, and an existing page's row left where it is with its route and its line made current. Publish stages the index with the pages.

  The checklist gains three lines for the index: every design prototype has a row, every row's page exists, and every row's route is its page's.

  **For a project already set up:** `mockup` now refuses, naming `/design-system`, until `docs/design/index.html` is on the default branch. Write it from `template/index.html` with a section for each folder under `docs/design/` and a row for each design prototype in it, never the template's example section as it is. Copy the new `skeleton.js`, the `.panel-body > a` rule from `template/skeleton.css`, and the "Files", "Design prototype" and "Index" sections of the contract comment in `skeleton.html`. Pages already drawn need no edit, and a folder already named for its surface keeps its name.

- [`29b399d`](https://github.com/ieuanign/skills/commit/29b399d05f9a87e0fe272ed88ead12f3e331f4e5) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a design prototype keeps its design record. The contract gains four optional lists, in a mockup's footer and in a design prototype's panel: `conflicts`, every conflict still open, with both sides and their paths; `settled`, every conflict ruled on, with the date and the ruling; `todo`, the code a ruling leaves to change and the issue filed for it; and `choices`, what the page chose that no requirement did.

  `skeleton.js` draws every `data-list` the panel holds — these four, the placeholders and any list a project adds alike — after Behaviour and in the page's order, as a section headed by the list's name and its count, as "Settled (1)". The heading is the list's `aria-label` where it carries one, else its name with each hyphen a space and its first letter a capital. A list that is empty or absent draws nothing. The collapsed panel shows a badge counting the open conflicts, and none when there are none. `prototype.html` shows a `settled` and a `choices` line on the sign-in example.

  mockup: a conflict is recorded where it is found, on its screen's `conflicts` list. With a person in the session it is grilled to a ruling as before; with nobody to ask, its screen is drawn as the design prototypes have it and the conflict stays open on the draft, where Build used to write nothing. A ruling moves the item to `settled`; the issue filed for the code side is named in a `todo` line, and a design-fix pull request carries the ruling on each design prototype it changes. A copy of an existing screen keeps its panel's lists, less each `todo` whose issue is closed. Revise moves a named option into `choices`. Confirm refuses while a conflict is open and carries each screen's lists into its panel. The checklist fails a `todo` that names no issue or a closed one, and an open conflict on a design prototype.

  **For a project already set up:** copy the new `skeleton.js` and the contract comment in `skeleton.html` from `template/`, and copy the `.panel-toggle .badge` rule from the page pieces of `template/skeleton.css` into the project's own. Pages already drawn need no other edit: their placeholders are now headed with their count.

- [#360](https://github.com/ieuanign/skills/pull/360) [`af67ab3`](https://github.com/ieuanign/skills/commit/af67ab3315659b1eac263524a484770567659ec7) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a screen that opens over another — a side panel, a sheet, a dialog with its own route — is drawn over it. `data-over="<page>"` on an element of the screen makes `skeleton.js` draw that page's design prototype in it, behind the rest of the screen, dimmed and inert, with no floating panel of its own. The page behind fills the screen's `.viewport`, so it is drawn at the screen's own size.

  The value is a link as an `<a href>` is. It may name a state, as `data-over="orders.html?state=filtered"`, and it carries the theme, the size, the persona and every other switch, so the page behind is drawn again whenever one changes and never differs from the screen over it. `data-when` and `data-perm` choose a `data-over` element as they do any other: a state with nothing behind hides it, and two of them under their own keys give each persona the page it is really over.

  A design prototype drawn inside another page draws no panel, no size and no backdrop, fills its frame, and leaves the address and what the browser keeps as they are. `reference.html` draws one live, in a "Page behind" card under "A page's own pieces".

  mockup: Build names, for each screen that opens over another, the screen behind it, and the draft carries `data-over` — the draft's copy of that screen, else its design prototype, else the bare name of a screen new in the draft, which stands in by its name. Confirm writes each as the path of the page behind, and the checklist fails a `data-over` whose page does not exist.

  **For a project already set up:** copy the new `skeleton.js` and the contract comment in `skeleton.html` from `template/`, and copy the `[data-over]` and `.framed` rules from the page pieces of `template/skeleton.css` into the project's own. Pages already drawn need no other edit; to draw a screen over the one it opens over, add an element with `data-over` to its `.viewport`.

- [`7879d15`](https://github.com/ieuanign/skills/commit/7879d150eed9a3f7db6b739a00265a0178830e8c) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: `skeleton.js` gains the interactions most screens need, each one attribute documented in the contract comment in `skeleton.html`.

  - `data-go` and `data-then` may name a page in place of a state: a link to another screen's design prototype, as `data-go="home.html"` or `data-then="../web/orders.html?state=empty"`. A value with `.html` in it, alone or before a `?` or a `#`, is a page; any other is a state. The page opens as a followed `<a href>` does, carrying the same switches.
  - `data-go` on a checkbox: ticked, the screen moves to that state; cleared, it returns to the state it left.
  - `data-value-when` and `data-checked-when` take the list `data-disabled-when` does: a field shows its `value` attribute, and a box is ticked, in the states listed, and is empty or clear in every other.
  - `data-countdown="<seconds>"` with `data-wait="Resend code in {t}"` on a button: disabled when the page opens, it shows `data-wait` with the time left, then its own text at 0, and a click starts it again.
  - `data-filter-scope` around a list: inside it `<button data-filter="<key>=<value>">` shows only the `data-row` elements carrying `data-<key>="<value>"`. One filter holds at a time, a second click clears it, and a state change clears them all. `<span data-count>` in a filter button holds the rows it would show, and `data-hide-empty` hides the button at 0.
  - `data-rowlink` on a row or a card holding an `<a href>`: a click anywhere in it but on a control follows its first link.

  `reference.html` works each one live, in a screen of its own under "A page's own pieces".

  mockup: the checklist lets a `data-go` or a `data-then` name a page that exists, as well as a state.

  **For a project already set up:** copy the new `skeleton.js` and the "State" section of the contract comment in `skeleton.html` from `template/`, and copy the `[data-rowlink]` rule from the page pieces of `template/skeleton.css` into the project's own. Pages already drawn need no edit.

- [`d5d188c`](https://github.com/ieuanign/skills/commit/d5d188cf84fabec4d05dad15285ae64b9bf1845f) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a design prototype's floating panel docks either side, opens by the window's width, and steps aside for what it would cover. A dock switch in the panel moves it between the bottom right and the bottom left; the browser keeps the side, and the side it starts on is the project's, `dock` in `project.js`, `"left"` or `"right"`, with right the side when none is set.

  A browser that has kept nothing opens the panel in a window 64rem or wider and collapsed in a narrower one; once a person toggles it, that choice holds at every width. The side and whether the panel is open are the browser's alone — neither has a key in the page's address, and neither is carried on a link.

  `data-avoid` on an element of the screen the panel must not cover, such as a toast region, makes the panel move to the top of its side while that element shows in its corner, open or collapsed, and come back when it no longer does. An element on the other side leaves the panel where it is. `prototype.html` shows one: the sign-in example's signed-in toast.

  The panel's state buttons are drawn under their kind, in the contract's order — default, error, empty, loading, success, dialog, first-run — with a kind that has no state left out and a kind the contract does not name last. The page's own order is unchanged, so its first button is still the default state, and a mockup section's states stay as written.

  **For a project already set up:** copy the new `skeleton.js` and the "Design prototype" section of the contract comment in `skeleton.html` from `template/`, and copy the `[data-panel].docked-left`, `[data-panel].raised` and `[data-panel] .states .kind` rules from the page pieces of `template/skeleton.css` into the project's own. To start the panel on the left, add `dock: "left"` to `project.js`. Pages already drawn need no other edit; mark what the panel must not cover with `data-avoid`.

- [`f1db552`](https://github.com/ieuanign/skills/commit/f1db552f791a1bd863192ccaee646c26ddf29e0b) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a design prototype can be viewed as each persona who uses it. The template gains a sixth file, `project.js`, which holds what the project defines once as one object, `PROJECT`; `PROJECT.personas` gives each persona its label, name, email and keys. A screen names who it opens as with `data-persona`, and `skeleton.js` draws the switch between them — in a design prototype's floating panel under "Signed in as", above that persona's name and email, and in a mockup section's `.head`.

  `data-perm="<key> !<key>"` shows an element only to a persona holding every key listed and none marked `!`. An element carrying both `data-perm` and `data-when` is shown only when both allow it. A screen naming no persona, such as sign-in or an email, has no switch and holds no keys.

  The persona is a panel switch like the others: `?persona=<persona>` opens a design prototype as that persona, the screen's own leaves the key out, a link to another design prototype carries it, and one `project.js` lacks opens the screen's own. A screen announces a change as a `persona` event, `personaOf(screen)` reads the persona in effect, and `setKeys(screen, keys)` sets the keys in effect apart from the persona's own.

  mockup: a persona or key a draft needs and `project.js` lacks is an addition. It sits in the page's `<script data-additions>` and its additions list, and Confirm writes it into `project.js`.

  **For a project already set up:** copy `project.js` and the new `skeleton.js` from `template/`, write the project's own personas into `project.js`, link it before `skeleton.js` on every page, and copy the contract comment in `skeleton.html`. Pages already drawn need no other edit.

- [#370](https://github.com/ieuanign/skills/pull/370) [`07cf07e`](https://github.com/ieuanign/skills/commit/07cf07eb71840d9d24878ba18f9175b6f208a21e) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: everything a project owns in the skeleton's script is in `project.js`, and `skeleton.js` is the template's file, which no project edits.

  `PROJECT` gains four keys beside `dock`, `personas` and `shells`, each documented in the contract comment in `skeleton.html`:

  - `PROJECT.sizes`: the sizes the size switch offers each kind of screen, and the one each opens at.
  - `PROJECT.sprite`: the icons' symbols.
  - `PROJECT.theme`: a function that applies a theme name to an element, the one place that knows what the token file keys a theme on. The template's sets `data-theme`.
  - `PROJECT.hooks`: the project's own hooks. Each is given the screen, and `skeleton.js` runs them for every screen after its own hooks and again when the screen's state, persona or keys change. Each is listed in `project.js`'s header.

  `skeleton.js` reads each of these from `PROJECT` and holds no default for any: a page linking no project file has no size switch, no sprite and no hook, its theme switch applies nothing, and its states still run.

  The template ships one hook as an example, a password field's strength marked beside the field, and `reference.html` shows it live with the other hooks under "A page's own pieces". `reference.html` reads its token values in both themes through `PROJECT.theme`.

  The skill's checklist fails a `skeleton.js` that differs from the template's.

  **For a project already set up:** move the sizes, the sprite, the theme key and any hook of its own from `skeleton.js` into `project.js`, then copy the new `skeleton.js` whole and the contract comment in `skeleton.html` from `template/`. Pages already drawn need no edit.

- [`31bfc19`](https://github.com/ieuanign/skills/commit/31bfc19d45ab0c68d30d2714f0e5e434f457220c) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: an app's shell — the frame every signed-in screen shares — is drawn once, by the project. A screen marks where it goes with `data-shell="<name>"` on an element in its `.viewport`, around its own content, and `skeleton.js` draws the shell of that name from `project.js` around it, so no page carries a copy of the frame. `PROJECT.shells.<name>` holds `draw`, a function given `{ persona, route, switches }` and returning the frame in the skeleton's components with a `<div data-shell-slot>` where the screen's content goes, and `switches`, each a name with its values, the first its default.

  `data-route="<route>"` on a web or phone screen names its route in the app, as `/orders/{id}`. Each navigation item in a shell carries its own `data-route`, and `skeleton.js` marks one `aria-current="page"`: the item whose route is the screen's, or else the longest one the screen's sits under, as `/orders` for `/orders/{id}`.

  A shell's switches are panel switches like the others: in a design prototype they sit in the floating panel below the states, and each travels in the address as `?<switch>=<value>`, left out at its default and carried on a link to another design prototype. In a mockup they sit in the section's `.head` and leave the address as it is. The frame is drawn again when the persona or a switch changes, and the screen's content is moved into it rather than written again, so its states and its own script keep working.

  The template ships one shell, `app`: a navigation list, the signed-in person, and a `notifications` switch — closed, open, empty, loading, failed. Its styles sit in the components section of `skeleton.css`, with the narrow layout as an `@container` rule, and `reference.html` draws it live in a Shell section.

  mockup: Build names each web or phone screen's route, and a signed-in screen sits in its app's shell rather than carrying a copy of it. A navigation item the PRD adds and `project.js` lacks is an addition: it sits in the page's `<script data-additions>` and its additions list, and Confirm writes it into the shell in `project.js`.

  **For a project already set up:** copy the new `skeleton.js` and the contract comment in `skeleton.html` from `template/`, write the app's own shell into `project.js` under `shells` with its styles in the components section of `skeleton.css`, and show it on `reference.html`. A page already drawn keeps working as it is; to put one in the shell, add `data-route` to its screen and `data-shell` around its signed-in content, and delete its copy of the frame.

- [`c5bec8a`](https://github.com/ieuanign/skills/commit/c5bec8afd7d797e613e02378d9887246f6e886f9) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a new branch, **Upgrade**, for a project whose skeleton is behind the template. It is picked when `docs/design-system/skeleton.html` exists and any of three template lines fails: the contract comment of `skeleton.html` is not the template's, `skeleton.js` differs from the template's, or a file the template holds is missing. The app's token file linked in place of `tokens.css` is not a missing file.

  Upgrade keeps what is the project's — its token names and values, its frames and components, its screens, `project.js` — replaces what is the template's, and writes each missing file from the template with the project's tokens and components in its example screens. Whatever of the project's sits in what is the template's — the sizes, the sprite and the theme key of an old `skeleton.js`, a persona, shell or hook added there — moves into `project.js`, and what `project.js` already holds is kept. A project on one `skeleton.html` with its styles and script inline is taken the whole way: to the linked files, the template's comment and its own screens.

  Where the contract comment differed, Upgrade rewrites `reference.html`, the index and every design prototype under `docs/design/` to the comment, keeping each page's screen, states, controls, links, requirement ids, behaviour and placeholders. A value the comment requires that a page lacks is taken from the page's own name or path and listed in the return. Any other page under `docs/design/` is left as it is and listed.

  Upgrade deletes no file, leaves `brand/` untouched and commits nothing: the rewritten pages wait on the person's review.

  "The template" now says, file by file, what is the template's, what is the project's and what is written from the template around the project's content; Build, Adopt, Upgrade and Check all take the line from there. The three template lines join the checklist, so Check reports them too — each fail naming the file and what differs — and still changes nothing.

  **For a project already set up:** run `/design-system` and it picks Upgrade where the skeleton is behind; review the uncommitted files before committing them.

- [`c76767c`](https://github.com/ieuanign/skills/commit/c76767c1719e2ebc2c486d81108222a0e114ac17) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: every switch in a design prototype's floating panel now travels in the page's address. The state, the size and the theme each have a key in the query — `?state=<state>`, `?size=<size>` (its label in lower case, as `phone`), `?theme=<light or dark>` — so one link names the whole view. A state or a size at its default leaves its key out; the theme is always in the address, since without it each reader gets their own. Switching rewrites the address without a reload and without a history entry.

  A link to another design prototype, when followed or opened in a new tab, carries every switch but the state, and a key the link sets itself wins; a link that is only a `#…` fragment, or that leaves the page's origin, is left as written. `?theme=` is read on every page that links `skeleton.js` — the skeleton and the reference too — ahead of the theme the browser kept, and is never saved as kept.

  `#<state>` still opens a design prototype in that state, so links already written keep working, but it is no longer written and has left the contract comment in `skeleton.html`: write `?state=<state>`.

  **For a project already set up:** copy the new `skeleton.js` and the "Design prototype" section of the contract comment in `skeleton.html` from `template/`. Pages already drawn need no edit.

## 0.28.2

### Patch Changes

- [#335](https://github.com/ieuanign/skills/pull/335) [`0c44140`](https://github.com/ieuanign/skills/commit/0c44140b53c3cee4445710e6b4b3dcabf6ec8c98) Thanks [@ieuanign](https://github.com/ieuanign)! - mockup: Confirm's last step is now named **Publish**, and Revise uses the same word, lowercase, for the same act on a pull request's branch. The step commits the design prototypes, pushes them and opens the pull request; "lock in" said "make final", which names none of that and which Revise contradicts by adding commits afterwards. "Fold into the prototype" was rejected, because Transform already names that act. What the step does, and when it is done, are unchanged.

## 0.28.1

### Patch Changes

- [#332](https://github.com/ieuanign/skills/pull/332) [`72f1160`](https://github.com/ieuanign/skills/commit/72f11605ba465e1348dc8b0ba4edff5267b1d091) Thanks [@ieuanign](https://github.com/ieuanign)! - setup-infra: the `gh` scope check no longer reports `repo` and `workflow` missing on a token that carries no scopes. Where `gh auth status` prints a `Token scopes` line — a `gh auth login` or classic personal access token — each of the two scopes absent from it is still reported missing, and a line reading `none` reports both. Where it prints none — a GitHub App installation token or a fine-grained personal access token, whose access is repository permissions — the skill reports one note instead: scopes do not apply to this token, and its permissions to push to the repository, `.github/workflows/` included, and to call the repository API were not checked. The next step lists that note after the missing items, as a note and never as one of them.

## 0.28.0

### Minor Changes

- [#330](https://github.com/ieuanign/skills/pull/330) [`6492ab2`](https://github.com/ieuanign/skills/commit/6492ab2c7797815899d05ea0c7343500db1e768a) Thanks [@ieuanign](https://github.com/ieuanign)! - mockup, design-system: a mockup is now a throwaway draft, and what lasts is a **design prototype** per screen. `/mockup` drafts a PRD's screens under `.scratch/mockups/<N>-<slug>/` with no branch and no pull request; once the person confirms the design, its new Confirm branch turns each screen into one interactive page at `docs/design/<folder>/<screen>.html` — `web`, `mobile`, `email`, `pdf` or `notification` — and opens one pull request, `Design: <name>`. A screen has one page however many PRDs touch it: a later PRD drafts from a copy of the page an earlier one left. Before drawing, Build follows the patterns the design prototypes and the code components already use, and a conflict between them is raised, ruled on and fixed first.

  A design prototype carries a floating, collapsible panel with every state, a size switch (web: 360, 768, 1024 and the full window; mobile: a 360 × 800 phone and a 768 × 1024 tablet), the theme switch, its requirement ids, its Behaviour list and its placeholders. Controls move the page between states through `data-go` and `data-then`; `data-when` shows an element in the states it names, and replaces `data-state-panel`.

  The skeleton is no longer one inline page. `/design-system` writes `tokens.css`, `skeleton.css`, `skeleton.js`, `skeleton.html` and `prototype.html` from `template/`, and every page links them by relative path, so a token added later reaches every page already drawn. Where the app's own token file is plain CSS a browser loads as it stands, pages link that instead; otherwise `tokens.css` mirrors it. `reference.html` has a template too, and reads its colour and contrast tables from the linked tokens. `test-cases` and `reproduce` find a PRD's design prototypes by the ids in `data-req`.

  **Breaking for a project already set up:** an inline `skeleton.html` and pages at `docs/design/<N>-<slug>.html` are not read any more. Split the skeleton into the linked files and move each screen to its own page before running `/mockup` again; `/mockup` refuses until `docs/design-system/prototype.html` is on the default branch.

## 0.27.0

### Minor Changes

- [`5def3cd`](https://github.com/ieuanign/skills/commit/5def3cdc03b75487a773b1f2ed4e2cc46604100a) Thanks [@ieuanign](https://github.com/ieuanign)! - delivery-policy: a new skill under `skills/infrastructure/` that observes, writes and checks a repository's `docs/delivery-policy.md` — YAML front matter validated by a versioned JSON Schema bundled with the skill, plus a body saying the same for people. Observe reads the repository's workflows, rulesets, environments, deployment files and history and returns one question set, asking nobody; Write turns the answered set into the file, marking each rule `client`, `suggested` or `required`, and never commits; Check runs the bundled `check-policy.mjs` and prints pass or fail per rule, writing nothing. Model-invoked.

- [`9445920`](https://github.com/ieuanign/skills/commit/9445920746923a0a27ac91d0212c88848a293690) Thanks [@ieuanign](https://github.com/ieuanign)! - infrastructure: a new skill under `skills/infrastructure/` that changes a repository's pipeline and infrastructure code only through a merged pull request, taking every tool from `docs/delivery-policy.md`. It reads the policy and runs `delivery-policy` Check first, writing nothing and naming what is missing when either fails; logs tools in with credential files from the caller's arguments or `.infra.local.env` without reading them; and never applies from a branch. Its first mode, first-run, opens one pull request holding the pull request check workflow, the bundled `derived-files.sh` (passes a change touching only derived files, or an exact revert) and `changed-paths.sh` (the services changed since an environment's last successful Deployment), and the branch rules as infrastructure code where a GitHub admin credential is given, otherwise as a `wizard` step on one issue it stops for; where nothing differs it opens nothing and proves the pipeline passes read-only. `npm run check` drives both scripts over fixtures and caps the spine plus its largest act. Model-invoked.

- [`7b2ea84`](https://github.com/ieuanign/skills/commit/7b2ea84662bce155c848360f5b38c7f97e513c8e) Thanks [@ieuanign](https://github.com/ieuanign)! - infra-report: a new skill under `skills/infrastructure/` that posts one report as a comment beginning `## Report` on the pinned "Infrastructure reports" issue — cost per environment from the provider's billing API (or `list price` from the infrastructure code), usage per host as PromQL through Grafana's datasource proxy, pipeline minutes from the Actions API, the last restore, and right-sizing suggestions measured against the delivery policy's thresholds, each a numbered block carrying query, window, current size, proposed size, monthly saving and source. Every figure names its source or reads `not available` with the reason; credentials are passed to tools by path and never read. Report writes only the issue (created and pinned when absent) and its one comment, changing no infrastructure; Check passes only when every figure in the latest report names its source, writing nothing. Model-invoked.

- [`e93f4de`](https://github.com/ieuanign/skills/commit/e93f4de3b3ddb1ca5cf6492445cf0117444ce133) Thanks [@ieuanign](https://github.com/ieuanign)! - setup-infra: a new skill under `skills/infrastructure/` that a person runs first and again whenever the setup changes. It puts `delivery-policy` Observe's question set to the person by rounds, each question with its recommendation, and writes the answers through `delivery-policy` Write; checks that the tools on `PATH`, credential files (by existence only) and `gh` scopes the policy needs are in place, reporting every missing item; writes this machine's credential paths to a gitignored `.infra.local.env`; opens a first policy as its own pull request, or hands a later change to `infrastructure` change; and ends by naming the `infrastructure` call to make next. It builds nothing, and writes only on an explicit yes. User-invoked.

- [`00a6fee`](https://github.com/ieuanign/skills/commit/00a6fee2815760c5413d17c4f9bb74abc8e97016) Thanks [@ieuanign](https://github.com/ieuanign)! - infrastructure: a new mode, set up one environment, that takes one environment from `docs/delivery-policy.md` to infrastructure code, hosts or a cluster, DNS and TLS, GitHub configuration, a deployment workflow, monitoring, nightly production backups proven by one restore, staging test accounts and patched hosts, in one pull request — none where nothing differs, proving the pipeline and health check instead. The runtime side lives in a `compose` and a `kubernetes` act, each read only when the policy names that runtime; the deployment opt-ins (mobile, previews, soft release, the tag, end-to-end tests) in an act read only when one is on. It refuses to restart a data store or scale outside the policy's bounds, routes every secret through `wizard`, and reports a pending reboot without performing it. Five bundled tool scripts — `rollback.sh`, `restart.sh`, `scale.sh`, `prune.sh`, `restore-test.sh` — are copied into the policy's tools path, each with a `compose` and a `kubernetes` branch, `--dry-run` and one record line; `npm run check` runs them dry against fixtures for both runtimes.

- [`a8ce7cc`](https://github.com/ieuanign/skills/commit/a8ce7cc4062cb3f2a969979547d73ab83f8bc843) Thanks [@ieuanign](https://github.com/ieuanign)! - infrastructure: four more modes and a completed check. Change takes a request as given — a person's words, an `infra-diagnose` request or one `infra-report` suggestion — and opens one pull request holding the infrastructure-as-code tool's plan and an `## Undo` section, refusing and opening nothing when the machine-readable plan destroys or replaces a data-holding resource; a policy change edits `docs/delivery-policy.md` and the pipeline together, after `delivery-policy` Check passes. Apply runs only from the trunk's current head after the merge and refuses any other ref by name. Maintain, the monthly run, bumps pinned versions and refreshes unedited tool scripts through one change pull request, reports the diff of each edited one, prunes backups past retention and checks certificates and DNS; a major upgrade is held out into its own pull request listing its breaking changes. Restore runs `restore-test.sh` and records a `## Restore` comment on the pinned `Infrastructure reports` issue, creating and pinning it when absent. Check passes only when the pipeline passed on the merge commit, every environment's health check answers and the change can be undone.

- [`8240356`](https://github.com/ieuanign/skills/commit/8240356a60c4d8aaabd2b90902dd60fec391d802) Thanks [@ieuanign](https://github.com/ieuanign)! - infra-diagnose: a new skill under `skills/infrastructure/` that takes one Grafana alert — a webhook payload or text naming the rule, environment, labels, firing time and link — finds or opens its `Alert: <rule> (<environment>)` issue, reads Prometheus and Loki through Grafana's datasource proxy with a viewer token passed by path and never read, and writes a `## Diagnosis` comment naming every query with an Explore link. Each run ends in exactly one way: a remediation through a tool script the delivery policy's allowlist names for that environment (a dry run, one action, its record line quoted in a `## Remediation` comment, then a re-check that closes the issue only once the alert has cleared), a change handed to `infrastructure`, a `bug` carrying redacted log evidence, or `not actionable` with the reason. Check passes only when every diagnosis names its queries and every remediation was allowed and carries its record line, writing nothing. Model-invoked.

### Patch Changes

- [`0ecd940`](https://github.com/ieuanign/skills/commit/0ecd940ee206cbbe4b4a84273dcaab893ecff445) Thanks [@ieuanign](https://github.com/ieuanign)! - The README, the glossary and the maintainer layout now name the five infrastructure skills under
  `skills/infrastructure/`. The README links `/setup-infra`, `/delivery-policy`, `/infrastructure`,
  `/infra-diagnose` and `/infra-report`, and names `setup-infra` as the front door a person runs first
  and again whenever the setup changes; `CONTEXT.md` gains Delivery policy, Environment, Runtime,
  Person's part, Tool script, Alert, Remediation and Suggestion, with Remediation kept apart from
  **fix** and **fix cycle** and Suggestion from recommendation; `.claude/CLAUDE.md`'s layout lists
  `skills/infrastructure/` as a grouping folder.

## 0.26.0

### Minor Changes

- [#306](https://github.com/ieuanign/skills/pull/306) [`83e994d`](https://github.com/ieuanign/skills/commit/83e994d77987963444fbab19f29f7c3aad92205d) Thanks [@ieuanign](https://github.com/ieuanign)! - pr-comments: model-invoked — it no longer carries `disable-model-invocation`, so another skill or an agent can start it through the Skill tool (with `auto <n>` for an unattended run), and its description now says when to use it. A run itself is unchanged: a gated run still writes nothing before its one approval.

### Patch Changes

- [#307](https://github.com/ieuanign/skills/pull/307) [`b879f3d`](https://github.com/ieuanign/skills/commit/b879f3dd257a63ad7928bda8f1e1af88b7c385e2) Thanks [@ieuanign](https://github.com/ieuanign)! - pr-comments: its worktree is made runnable — it copies what `.worktreeinclude` lists and runs `docs/agents/worktree.md`'s Setup and Full-suite commands where the repository has them, and works them out from the checkout where it does not. It never asks for, writes, or refuses on either file; a Full-suite `none` reports the suite as not run. `preconditions.mjs`, `check.sh` and setup-ieuanign-skills no longer say `/pr-comments` refuses without the worktree profile — only `/dev-loop auto` does.

- [#308](https://github.com/ieuanign/skills/pull/308) [`f74a4bf`](https://github.com/ieuanign/skills/commit/f74a4bfbba11ba4f0ac2e303d12316de25656548) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: a criterion the repository's full suite decides no longer drafts a pull request whose suite gate passed. The reviewer, which never runs a full suite, marks such a criterion `suite` once everything the diff can show is verified; under `unattended` the terminal-state table settles it from the gate — ready when the suite passed, draft with the reason when it failed or did not run. `partial` and `not-met` still draft.

## 0.25.0

### Minor Changes

- [`df8bf38`](https://github.com/ieuanign/skills/commit/df8bf38544eea6137a01610ab0e05249e48cf31d) Thanks [@ieuanign](https://github.com/ieuanign)! - grill-prd: a new skill that interviews a brief in plain words — who it is for, what each person can do and see, what goes wrong, what it replaces, what is fixed and what is left out — through `mattpocock-skills:grilling` and `mattpocock-skills:domain-modeling` (glossary terms only), fetching code facts from a sub-agent that answers as "what a person can do today". It judges a too-big brief in its first round, offers the topic to take first, and ends by calling `to-prd` once every part of the brief has a home.

  to-prd: a new skill that writes, revises or checks a non-technical PRD on the issue tracker, with stable `REQ-<prd>.<n>` ids, a `Visible` mark per requirement and a seven-line checklist, and files an epic when a too-big brief was narrowed. It stops for no one, so an agent can call it alone; it creates the `prd` and `epic` labels when they are missing.

- [#297](https://github.com/ieuanign/skills/pull/297) [`2929970`](https://github.com/ieuanign/skills/commit/292997077a433ca3668085468e2112fdf0ce5576) Thanks [@ieuanign](https://github.com/ieuanign)! - design-system: a new skill that sets up a project's design system as plain HTML under `docs/design-system/` — a reference page with every token and component in both themes, the `skeleton.html` every mockup is built from, and the client's `brand/` read as it is. It draws three directions on a PRD's real screens, builds the design system from the one a person picks, adopts one already in code, or checks it against a four-line checklist. It bundles the skeleton template, whose leading comment is the one source of the markup contract a mockup follows, and commits nothing.

  mockup: a new skill that mocks up every screen a PRD changes, each in all its states, as one self-contained page at `docs/design/<PRD number>-<slug>.html` built from the skeleton, and opens one pull request for it from a worktree, so the invoking checkout never moves. It revises the page from a person's reasons or a revised PRD — redoing only the sections its last Revisions line names — or checks it against a five-line checklist. Both skills are model-invoked, load nothing from the network but fonts, and their Check branches write nothing.

- [`fe43687`](https://github.com/ieuanign/skills/commit/fe436877d88b59ea2c63bdd11f96205dbb793e1c) Thanks [@ieuanign](https://github.com/ieuanign)! - test-cases: a new skill that writes, revises or checks a PRD's test cases — one plain-words check per requirement, read from `to-prd`'s PRD and `mockup`'s mockup where there is one — and posts them as one `## Test cases` comment on the PRD's issue.

  qa-review: a new skill that judges one pull request against those test cases, taking `code-review`'s Spec model with the cases as the spec, and posts a per-case verdict as a comment-only review and the `qa/review` commit status.

  qa-verify: a new skill that runs the end-to-end tests against a deployed environment, or a local stack where there is none, raises a `bug` (or `flaky`) issue per failure, and sets the `qa/verify` commit status.

  reproduce: a new skill that turns a reported bug into a minimised red repro against a local stack at the default branch, through `diagnosing-bugs`' first two phases, and posts it with one test case as a `## Test case` comment on the bug. All four live under `skills/qa/`, are model-invoked and ask nobody.

## 0.24.0

### Minor Changes

- [#288](https://github.com/ieuanign/skills/pull/288) [`61f9dca`](https://github.com/ieuanign/skills/commit/61f9dca0a1039dc04acacdc0eaecfef33468ad6a) Thanks [@ieuanign](https://github.com/ieuanign)! - setup-ieuanign-skills: Part 3 splits `worktree-removal` and `stacked-prs` in two — the rule under `.claude/rules/` is cut to the instruction and names `.claude/reference/<name>.md`, which holds the rule in full — so a session no longer carries either whole at launch. With `worktree-removal` it also offers four `permissions.deny` entries for `.claude/settings.json` that refuse `git worktree remove --force` outright. `scratch-files.md` now also says where throwaway files go, and setup checks the directory is ignored. `pr-separation.md` drops the sentence naming who reads it. The `reviewer` and `architecture-engineer` agents now open the path-scoped rules matching the files in play, which were never in their context at launch.

## 0.23.0

### Minor Changes

- [#286](https://github.com/ieuanign/skills/pull/286) [`fc681af`](https://github.com/ieuanign/skills/commit/fc681af7778d8240f9349de988efd06d313f8239) Thanks [@ieuanign](https://github.com/ieuanign)! - pr-comments: replies end with the hidden marker only (no visible "Generated with Claude Code" footer), are extremely concise, to the point and in simple terms, and the run no longer posts a conclusion comment — its report stays in the session. Rows with no thread to reply in still share one comment, posted only where there are any.

## 0.22.4

### Patch Changes

- [`4111552`](https://github.com/ieuanign/skills/commit/4111552f4ab0ea0d007108a5f293b8e8f6ff07d5) Thanks [@ieuanign](https://github.com/ieuanign)! - change model for architecture-engineer

## 0.22.3

### Patch Changes

- [#283](https://github.com/ieuanign/skills/pull/283) [`6ee270b`](https://github.com/ieuanign/skills/commit/6ee270bc445ff87d468e4d847ea1c37c2e48a091) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s spine defines `<this-skill-dir>` and `<STAGED>` among its derived facts, so an
  orchestrator that no longer holds the act file still composes a correct `scriptPath`.

  [#279](https://github.com/ieuanign/skills/issues/279) moved the phase scripts out of the skill directory and into `<MAIN>/.scratch/dev-loop-scripts/`,
  but stated that exception only inside `acts/act-1.md` and `acts/act-3.md`. The spine teaches the
  opposite pattern thirteen times over — `<this-skill-dir>/<asset>` for every bundled asset — and never
  defined `<this-skill-dir>` at all. An act file is read at its boundary and dropped; the spine's
  Derived facts stay in context for the whole run. So an orchestrator that compacted, or re-entered at
  Act 3, composed `<this-skill-dir>/phase-plan.js` and the Workflow tool rejected it. Both facts are now
  Derived facts: `<this-skill-dir>` carries the exclusion that makes it **never a `scriptPath`**, and
  `STAGED` sits directly under it because that exclusion is its whole reason to exist. The two act files
  now say `<STAGED>` at all six staging sites; `<this-skill-dir>` stays as the `cp` source, and
  `skillDir` still names the real skill directory.

  `npm run check` gains an **act placeholders are defined in the spine** stage: it parses the bolded
  heads of the spine's `## Derived facts` list, collects placeholder references from
  `skills/dev-loop/acts/*.md`, and fails on any reference no fact covers, naming file, line, token and
  remedy. It sits beside the `scriptPath is a working-tree path` stage — same failure family, a
  placeholder that resolves for whoever wrote it and for nobody else.

  The stage discriminates by **shape**, not by a list of known names: an all-caps token of two or more
  characters, plus the literal `<this-skill-dir>`. A named exception list was rejected as a maintenance
  burden that grows with every prose stand-in — `<n>`, `<slug>`, `<branch>`, `<base>`, `<wt>` — while the
  two-character floor excludes the `<A>`/`<B>` labels mechanically, and a single-letter derived fact is
  not plausible. The spine itself is not scanned: it is the definition source, and excluding its own
  definitions would buy nothing.

## 0.22.2

### Patch Changes

- [#280](https://github.com/ieuanign/skills/pull/280) [`c727ee1`](https://github.com/ieuanign/skills/commit/c727ee177314417b83f1a1c59462228f5ac2f365) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop` stages its phase scripts into the working tree before handing them to the Workflow tool,
  so a run works on the supported `/plugin install` path.

  The Workflow tool gates `scriptPath` against a narrower allowlist than `Read`: a path it returned
  itself, the working directory, or an `/add-dir` directory. Acts 1 and 3 both passed
  `<this-skill-dir>/phase-*.js`, which lands inside the checkout only while `scripts/link-skills.sh`
  has dogfood-symlinked the skill into `.claude/skills/` — so the maintainer's own links were what hid
  it, and `/dev-loop` had never run anywhere else. Both call sites now `mkdir -p` and `cp -f` their
  script into `<MAIN>/.scratch/dev-loop-scripts/` immediately before the call and point `scriptPath` at
  that copy. `<MAIN>` is already a spine derived fact; `mkdir -p` because Act 0 guarantees `.scratch/`
  is gitignored, not that it exists. Only `scriptPath` moves — `skillDir` still names the real skill
  directory, which is where the notifier resolves `notify.sh` and `notifications.md` from, and
  `acts/act-3-contract.md` now says so, so the next reader who notices the two paths disagree does not
  "fix" it.

  **Re-staging before every use is what keeps the copy disposable.** No act file reads a copy it did not
  just write, so nothing depends on the directory surviving — which is what lets `/dev-loop-cleanup`
  offer it under the fixed key `staged-scripts`, `remove` unconditionally, with no lane to check and no
  risk to a run in flight. That row is repo-keyed rather than lane-keyed: gathered only in an unscoped
  run, a Scratch cell alone, and reaped as exactly that one directory path, never a glob.

  `npm run check` gains a **scriptPath is a working-tree path** stage that fails on any `scriptPath:`
  in `skills/**/*.md` whose value starts with `<this-skill-dir>`, naming the file, the line and the
  remedy. It sits beside the agent-types stage, which exists to catch the same class of defect: a
  placeholder that resolves for whoever wrote it and for nobody else. It anchors on `scriptPath:` so
  that `<this-skill-dir>` as the `cp` _source_ is not flagged, scans `skills/` only so the frozen [#121](https://github.com/ieuanign/skills/issues/121)
  quotes in `docs/dev-loop-rule-inventory.md` stay verbatim, and fails when it measured nothing at all.

## 0.22.1

### Patch Changes

- [#272](https://github.com/ieuanign/skills/pull/272) [`ef5b002`](https://github.com/ieuanign/skills/commit/ef5b0021731cba7f386eb7e83ca5664bcd247f8d) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s worktree-removal guardrails are stated in the spine's `## Hard rules`, not in the act
  file that performs the removal.

  They sat in `acts/gate-2.md`'s step 3 — a file read at each layer's Gate 2 and nowhere else. The
  rules bind _between_ layers as much as during one, so between those reads they were resident only
  because an earlier read happened to leave them there, and an orchestrator that had compacted since
  was holding a destructive-action guard from memory. Three of the six statements already half-lived
  in the spine — the never-`--force` sentence, resting on the act file for the mechanism it states;
  the main-worktree prohibition, without the pre-removal confirmation; push-before-remove, without its
  consequence — and the dirty-worktree refusal itself was in the spine nowhere.

  **All six are stated there now**, folded into the bullets already present rather than appended beside
  them: `git worktree remove` without `--force` refuses on tracked modifications or on untracked
  non-ignored files, and **that refusal IS the guard**; a refusal is reported with
  `git -C <wt> status --porcelain` verbatim and keeps that worktree; ignored files — provisioning's
  copied-in configuration and dependency directories among them — do not trip it; a push that failed or
  never ran keeps its worktree; and the main worktree is confirmed against the first entry of
  `git worktree list` before any removal. There is still exactly one rule about force-pushing and one
  about the main worktree, and no rule reaches into an act file for its own statement.

  **Step 3 keeps the procedure**: the worktree invariant, the sub-lane state table, the removal command
  carrying the sentence `scripts/check.sh` pins on it, the disposition of what the table kept, the
  _Name what the removal destroys_ paragraph, and a one-line citation that carries its own why — the
  rules are the spine's _because_ this file is read per layer. Nothing is relaxed and no statement is
  lost. `/dev-loop-cleanup` and `/pr-comments` keep their own copies, deliberately: none of the three
  skills loads the others.

- [#273](https://github.com/ieuanign/skills/pull/273) [`a452d1d`](https://github.com/ieuanign/skills/commit/a452d1d4778910464b4b9114037e9a8ceee10d8b) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s Gate 2 splits: `acts/gate-2.md` keeps what a layer performs, and a new
  `acts/gate-2-reference.md` holds the material that cannot vary between layers, read once.

  `acts/gate-2.md` was 14,404 bytes and re-read at EVERY layer's Gate 2, yet most of it was vocabulary,
  a format specification and invariant description — identical on the second read and every one after.
  It is now 5,964 bytes; the reference file is 9,284 and is read at the run's FIRST Gate 2 only,
  mirroring how `acts/gate-2-linking.md` is already read at exactly one boundary. `acts/gate-2.md`
  carries the pointer and its recovery clause — re-read the reference at any later Gate 2 where you no
  longer hold it — so a compaction between layers costs nothing.

  **Moved, not changed**: the three questions with their `unattended` answers, the findings ledger's
  eight categories, the pull request body's eleven elements verbatim with the no-profile fallback and
  the footer, step 4's label policy and its four-row result table, and the stacked-lanes and
  ended-sub-lanes tails. **Kept**: the per-layer firing rule, the per-sub-lane presentation, the
  contested-findings arbitration, and steps 1–5 whole — including step 3's worktree invariant and the
  removal command. Nothing is deleted; every instruction, condition, refusal and default is in one file
  or the other.

  **No worktree, push or main-worktree rule lives in the reference file**, and its header says why:
  read-once material is evictable under compaction, and a destructive-action guardrail has to be
  resident at every boundary it binds. Those stay in `acts/gate-2.md` and the spine's **Hard rules**.

  `SKILL.md`'s Gate 2 bullet names the new file and its read-once rule, and `notifications.md` repoints
  its findings-ledger citation at it.

- [#274](https://github.com/ieuanign/skills/pull/274) [`0359eb4`](https://github.com/ieuanign/skills/commit/0359eb4586434bcdd4de3319c6274a70004bb383) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s Act 3 splits the way its Gate 2 already has: `acts/act-3.md` keeps what a layer
  performs, a new `acts/act-3-contract.md` holds the material that cannot vary between layers, and
  `acts/act-2.md` sheds its vocabulary to the spine.

  Both act files are re-read at EVERY layer, and both opened with material identical on the second read
  and every one after. `acts/act-3.md` was 5,507 bytes, most of it restating `phase-execute.js`'s
  argument contract, the script's own behaviour, the shape of its results, and a lane-building rule it
  itself called "decided ONCE per run"; `acts/act-2.md` was 1,698, opening with the layer-versus-stack
  vocabulary and the layer-numbering rule the spine already half-stated. The pair is now **2,448 bytes**,
  down from 7,205.

  **Moved to `acts/act-3-contract.md`** — 4,596 bytes, read at the run's FIRST Act 3 and re-read at any
  later layer where the orchestrator no longer holds it: every argument key's contract with its
  absent-key default, the ones that fail silently included — `skillDir` omitted dispatches no notifier,
  `agentNamespace` omitted where the roster IS namespaced fails every dispatch in the phase, a `none` or
  omitted `suiteCommand` leaves every sub-lane's suite not run — plus the lane and sub-lane shapes, the
  `commits` and `ownedCriteria` build rules with the once-per-run allocation and its last-in-plan-order
  fallback, the phase script's behaviour, the two ending labels, the per-lane `crashed` and `notified`
  flags with `notified`'s carry-forward across layers, the per-sub-lane `terminal`, and the
  commit-breakdown check.

  **Kept in `acts/act-3.md`**: the invocation with its seven-key `args` list, the pointer to the contract
  file, the one argument fact that does vary by layer — `subLanes` holds only THIS layer's sub-lanes —
  the per-layer transcript KEEP, and the between-layers transition whole.

  **Folded into the spine**: the layer/stack distinction and the layer-numbering rule are stated once, in
  `SKILL.md`'s per-LAYER lead-in, where the provisioning-order sentence they qualify already sat;
  `acts/act-2.md` keeps neither and is down to its three provisioning steps. `SKILL.md`'s Act 3 bullet
  names the contract file and its read-once rule in the same shape as the Gate 2 bullet's, and
  `notifications.md`'s two citations of the ending labels follow them to their new file.

  Nothing is deleted: every key, default, shape and rule is in one file or another. No pipeline
  behaviour, argument or gate changes — only which file states a rule, and when it is read.

- [#275](https://github.com/ieuanign/skills/pull/275) [`4193fbb`](https://github.com/ieuanign/skills/commit/4193fbb2ec8766e5a0ad4757bd9d59b4403fb089) Thanks [@ieuanign](https://github.com/ieuanign)! - `npm run check` gains a **per-layer read budget** stage: the act files `skills/dev-loop/SKILL.md`
  lists under **Then per LAYER** are summed and fail the check over **9,000 bytes**.

  `/dev-loop`'s orchestrator re-reads that set at every layer of every stacked run, and nothing held its
  size. It was 21,953 bytes on `main`; [#268](https://github.com/ieuanign/skills/issues/268), [#269](https://github.com/ieuanign/skills/issues/269) and [#270](https://github.com/ieuanign/skills/issues/270) cut it to 8,412 by moving read-once material
  out, and the next paragraph appended to one of the three would have put the cost straight back —
  showing up only as a slightly larger context on a run nobody measures. The budget is not the achieved
  figure: [#269](https://github.com/ieuanign/skills/issues/269) caps `acts/gate-2.md` at 6,000 and [#270](https://github.com/ieuanign/skills/issues/270) caps `acts/act-2.md` and `acts/act-3.md` at 2,500
  between them, so 9,000 clears the worst base those tickets permit with headroom. A clarifying clause
  passes; a new paragraph does not.

  **The set is derived, never listed.** No act filename appears in the stage. It reads the spine's own
  lead-ins — the numbered items between `Then per LAYER` and `Last, once per run:` — and takes the
  `acts/…` path from each item's **title parenthetical only**. That is what excludes the read-once
  siblings named mid-prose inside the same items, `acts/gate-2-linking.md`, `acts/gate-2-reference.md`
  and `acts/act-3-contract.md`: measuring one of them would put once-per-run bytes into a per-layer
  budget and make the number meaningless. An act file that later becomes per-layer is covered the moment
  it moves into that block, with no edit to the stage. Bytes, not tokens — a tokenizer is a heavier
  dependency than the `shellcheck` this script has already refused, and bytes track the guarded thing
  closely enough to catch a regression.

  **Half a parse is a FAIL, never a skip and never a pass**, in the shape [#257](https://github.com/ieuanign/skills/issues/257)'s stage already has:
  missing lead-ins fail naming which anchor was found, a numbered item whose title parenthetical yields
  no path fails naming that line and the shape that was expected, an extracted path absent from
  `skills/dev-loop/` fails naming it, and zero files or zero bytes fails on its own — a stage that passed
  on nothing measured is indistinguishable from the protection existing. Every `grep` feeding one of
  those guards ends `|| true`, because under `pipefail` a no-match would end the run before the guard
  could name anything.

  `CLAUDE.md` states the rule where an act file gets edited, under § Adding or changing a skill: prose
  added to a per-layer act file is paid at every layer, the same prose in a read-once one is paid once,
  and the stage is what says the current total and the budget. It holds no second copy of the number, so
  there is nothing to drift. Nothing under `skills/` changes and no existing stage was touched.

## 0.22.0

### Minor Changes

- [#260](https://github.com/ieuanign/skills/pull/260) [`e189170`](https://github.com/ieuanign/skills/commit/e1891705982c94bd87e1610b2fc2bde07fc5d32a) Thanks [@ieuanign](https://github.com/ieuanign)! - `/setup-ieuanign-skills` gains a fourth part that writes the worktree profile and
  `.worktreeinclude`.

  The first three parts write smell overrides, the workflow labels and six `.claude/rules/` files, and
  touch neither repo profile. A repository where this skill was the only setup that ran therefore
  still had no `docs/agents/worktree.md` and no `.worktreeinclude`, and `/dev-loop auto` and
  `/pr-comments auto` both refused at intake naming three missing preconditions — the **Setup
  command** and **Full-suite command** keys and the file. Supplying them meant a supervised run of one
  of those pipelines, which is a long way round for three answers.

  **Part 4 supplies exactly those three, plus Fix cycles**, in the shape Part 2 already has: check
  what is there → agree the values → write → say what still will not work. Resolution is **per key,
  not per file** — each key answers against its own `## ` heading with no fallback, an
  already-answered key is never re-asked and its section is left byte-for-byte alone, and only missing
  sections are appended. An existing `.worktreeinclude` is reported as it stands and not rewritten;
  `/dev-loop`'s Act 0 guarantees its guard line's position on every run of its own accord.

  **Configuration, never discovery.** Candidates are read from the repository and offered — a
  committed lockfile's clean-install command, a `test` or `check` script, a Makefile target, the CI
  config — but nothing is persisted that the user did not choose, because a discovered-and-unconfirmed
  Full-suite command hands every later run a green-looking batch nothing tested. `none` and `0` are
  persisted answers like any other, each offered with what it costs. `.worktreeinclude`'s candidates
  come from `git ls-files -oi --exclude-standard --directory`, narrowed to what a cold checkout cannot
  run without — env files and local config, never dependencies — and whatever is chosen, the file's
  **last** line is `!.claude/worktrees/**`: gitignore matching is last-match-wins, so only the final
  position reliably stops a copy mechanism cloning existing worktrees into a new one.

  **`skills/setup-ieuanign-skills/worktree-profile-template.md`** is the skeleton, shaped like the
  skill's other templates. It carries a preamble sentence and the three `## ` headings with a
  placeholder slot apiece, and its instructions say to substitute the agreed value into every one: the
  precondition check judges presence and not value, so a slot left as it is would silence a
  prerequisite with a value nobody chose. What a key means and when a run reads it stays in
  `/dev-loop`'s `acts/act-0.md`, cited as the source by both the skill and the file it writes rather
  than copied into either.

  `## Done` names what Part 4 wrote and the two skills that read it, and closes with what a declined
  Part 4 leaves behind — `/dev-loop auto` and `/pr-comments auto` refusing at intake on **Setup
  command**, **Full-suite command** or `.worktreeinclude` until a gated run supplies each by hand. An
  unanswered **Fix cycles** refuses nothing: an unattended run takes `2` for that run and persists it
  nowhere. `skills/dev-loop/preconditions.mjs`, the act files and `skills/pr-comments/` are
  unchanged — Part 4 is a shortcut in front of the ask-then-persist those already perform, not a
  replacement for it. `.claude-plugin/plugin.json` needed no entry: it lists the skill folder, so the
  new template ships as-is.

- [#265](https://github.com/ieuanign/skills/pull/265) [`e9ebc9e`](https://github.com/ieuanign/skills/commit/e9ebc9e70cef0189551ac9172a4abb1ab3c47cc9) Thanks [@ieuanign](https://github.com/ieuanign)! - `/setup-ieuanign-skills` gains a fifth part that writes the pipeline profile
  `docs/agents/dev-loop.md`.

  Four keys there describe the artifacts `/dev-loop` writes — **Branch template**, **PR title format**,
  **PR body template** and **Constraints** — and none of them refuses a run. Three take a documented
  default for the run that needed them, reported and persisted nowhere, and nothing asks for
  **Constraints** at all. A repository that only ever ran `auto` was therefore never asked for one and
  never got a file: it ran on the defaults indefinitely, with nothing on disk to edit. Part 4 closed
  the equivalent gap for the worktree profile, where the refusal at intake at least made itself heard.

  **Part 5 supplies all four**, in the shape Parts 2 and 4 already have: check what is there → agree
  the values → write. Resolution is **per key, not per file** — each key answers against its own `## `
  heading with no fallback, an already-answered key is never re-asked and its section is left
  byte-for-byte alone, and only missing sections are appended. That bites harder here than in Part 4:
  a gated run persists the branch template into this file at Act 0, so finding the file already there
  is the ordinary case rather than the edge one.

  **The PR body template is presented as the optional one**, with the reason stated rather than
  implied: `/dev-loop` asks for that key at the **first Gate 2**, where the user is looking at a real
  pull request while they answer, so answering it up front is answering it blind. Whatever shape is
  chosen, Gate 2's core elements have to survive it — the statement, never the list, which is Gate 2's
  and has grown repeatedly. Declining takes no follow-up question and writes no section: a heading with
  nothing under it reads to a human as an answered key, and the precondition check judges non-blank
  content only, so it would report and default the key regardless. **Constraints** has nothing to
  default, and `none` is a real answer there, written as a visible `None recorded.`

  **`skills/setup-ieuanign-skills/pipeline-profile-template.md`** is the skeleton, shaped like the
  skill's other templates: a preamble sentence and exactly those four `## ` headings with a placeholder
  slot apiece. Its instructions say to substitute the agreed value into every one — any non-blank line
  under a heading answers that key, so a slot left as it is answers one with a value nobody chose — and
  that every `##` line of a body shape stays inside the fence, because an unfenced one starts a new
  section and splits the file into sections nothing reads. The split with Part 4's template runs one
  way in both directions: neither carries a heading belonging to the other, fenced or not.

  `## Done` names `docs/agents/dev-loop.md` and the one skill that reads it. `/pr-comments` provisions
  worktrees but writes none of this pipeline's artifacts, so it reads the worktree profile and never
  this file. A declined Part 5 refuses nothing — an unattended run takes each documented default for
  the run that needed it and reports it, leaving nothing behind to edit.
  `skills/dev-loop/preconditions.mjs`, the act files and `skills/pr-comments/` are unchanged: Part 5 is
  a shortcut in front of the ask-then-persist those already perform, not a replacement for it.
  `.claude-plugin/plugin.json` needed no entry, because it lists the skill folder and the new template
  ships as-is.

### Patch Changes

- [#261](https://github.com/ieuanign/skills/pull/261) [`f98928e`](https://github.com/ieuanign/skills/commit/f98928ecbb20c595b9de0879579f590b7c27ccb8) Thanks [@ieuanign](https://github.com/ieuanign)! - `npm run check` gains a **blocking precondition coverage** stage: every precondition
  `skills/dev-loop/preconditions.mjs` refuses an unattended run on has to be written by
  `/setup-ieuanign-skills`.

  Nothing checked that pairing. The existing **profile split** stage answers a different question — it
  validates _this_ repository's `docs/agents/worktree.md` — and it stayed green for the whole life of
  the gap [#256](https://github.com/ieuanign/skills/issues/256) closed, where the setup skill wrote no worktree profile and no `.worktreeinclude` while
  both pipelines refused at intake naming exactly those three. The two files can drift apart again the
  moment a fourth blocking entry is added, and a refusal nobody can satisfy without a supervised run is
  the failure that follows.

  The stage reads both sides **as text**: an awk range over each caller's `blocking: [` block yields one
  label per entry — a `profileKey(...)` call's key literal, and `WORKTREEINCLUDE`'s value for
  `worktreeinclude(...)` — and a label is covered when it appears anywhere in
  `skills/setup-ieuanign-skills/SKILL.md`. Uncovered labels FAIL, naming each one and the file it was
  expected in. The module is never imported and never run, so the stage holds no second copy of its
  blocks, its exit codes, or of what a label means; matching is substring, so Part 4's prose keeps its
  own formatting.

  **Half a parse is treated as a break, not a pass.** A caller key whose blocking range yields no label
  fails naming that caller, a blocking entry in a shape the extractor does not know fails naming its
  `file:line` alongside the two forms it reads, and either side coming up empty fails naming which side
  and what it found. A stage that silently compared nothing to nothing would reopen the gap it exists to
  hold shut. Every `grep` feeding one of those guards ends `|| true`, because under `pipefail` a
  no-match would end the run before the guard could name anything.

  `skills/dev-loop/preconditions.mjs` and `skills/setup-ieuanign-skills/SKILL.md` are unchanged, and no
  existing stage was touched.

## 0.21.0

### Minor Changes

- [`a81edb8`](https://github.com/ieuanign/skills/commit/a81edb8db6b0cfa372959ce30dbff8b07f47e3ac) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` is one lean file, and its fix work happens in the session you invoked it from.

  The skill was 52,814 chars — roughly 13.2k tokens, all of it resident from the moment it was invoked —
  and it drove its fixes through a bundled phase script: a writer, a review loop bounded by a fix-cycle
  count, and a suite gate, each dispatched as an agent. That script is deleted and the pipeline with it.
  `SKILL.md` is now 20,944 chars — about 5.2k tokens, 185 lines — and states the whole of a run: read,
  classify into a three-column table, one gate, the threads answered where they were raised, a worktree
  on the pull request's own head branch, the fixes, one push, the conclusion comment, disposal last.

  **The review over those fixes is one `/mattpocock-skills:code-review` pass**, applied once, then stop.
  A bounded loop needs its number written in the prose, held as a constant in the script, and a check
  comparing the two so they cannot disagree; one pass needs none of that, and a second pass would be the
  same session re-reading its own work. What it declines to fix is reported in the conclusion comment
  instead.

  **A run loads no file outside the skill's own folder** — no preconditions script, no notification
  channel, no repo profile. `docs/agents/worktree.md`'s **Setup command**, **Full-suite command** and
  **Fix cycles** are `/dev-loop`'s keys alone again: this skill makes the worktree runnable and finds
  the suite the way any session in that repository works them out.

  **`read-comments.mjs` now excludes what a previous run already answered** — a comment carrying the
  reply marker, the whole thread holding one, and any comment a previous conclusion named by id in
  `<!-- replied from /pr-comments: <id> <id> -->`, the longer marker form that conclusion writes for the
  comments with no thread to reply in. Re-running on the same pull request classifies what is new.

  The classify vocabulary is two statuses, `fix` and `skip`. The closed four-reason skip list and
  `unclassified` are gone: a skip carries its own evidence, and a comment the run cannot decide is a skip
  whose Action leaves it for a human. `scripts/check.sh` loses the dispatch-argument-keys stage and the
  ceiling pair that named the deleted script, and `scripts/state-machine.mjs` keeps only its
  phase-execute half.

## 0.20.0

### Minor Changes

- [#247](https://github.com/ieuanign/skills/pull/247) [`ec44f7d`](https://github.com/ieuanign/skills/commit/ec44f7df2619c278275dcd18d687d4fd377857d5) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s `SKILL.md` is a spine over staged act files, each read at the boundary where its act
  fires.

  The file was 61,782 chars — roughly 15.4k tokens — and every one of them loads into the orchestrator
  session at invocation and stays there. A run long enough to compact loses about two-thirds of its own
  contract, and what it loses is silent: the orchestrator carries on with whatever survived, and an act
  performed from a half-remembered contract looks exactly like one performed from the real thing.

  **The spine keeps only what binds _between_ acts** — the frontmatter, the identity paragraph,
  `## Arguments`, a skeleton naming each act and gate at a line apiece, `### Run mode`'s four decision
  lines, `### How you write a ⟨notify⟩ event`, `## Derived facts` and `## Hard rules` — and comes to
  12,461 chars. **Each act's whole contract moves into its own file** under `skills/dev-loop/acts/`:
  `act-0.md`, `act-1.md`, `gate-1.md`, `act-2.md`, `act-3.md`, `gate-2.md`, `act-4.md` — and Gate 2's
  once-per-batch stack-linking step into its own `gate-2-linking.md`, read only at the batch's last
  Gate 2, so the per-layer re-read of `gate-2.md` never carries a step that fires once. The standing
  rule in the skeleton is what makes the split work — read the act's file before performing it, at
  EVERY boundary where it fires, so an act that runs per layer is read per layer and the freshly read
  file, not the conversation, is the current word.

  **Nothing is relaxed, and the words themselves shrank.** Every rule, gate, refusal and
  unattended-answer row survives — contract prose relocated, script-enforced prose reduced to one-line
  pointers at the scripts that enforce it, and why-prose dropped where its reasoning already lives in
  `docs/dev-loop-internals.md` and `skills/dev-loop/notifications.md`, those pages gaining the few
  clauses they lacked. `## Where configuration lives` is gone from the skill entirely —
  `docs/dev-loop.md` now states the three refusals it used to defer to `SKILL.md` for — and the
  stack-linking table's **Why** column lives in internals §Stack linking, so the rules ride in
  `acts/gate-2-linking.md` as bare bullets. The defensive repetitions are deleted, except inside `## Hard
rules`, which stays verbatim on purpose. `## Repo profile` went into `acts/act-0.md`. Act files carry
  no frontmatter, which is what keeps them supporting files rather than eight more skills.

  `scripts/check.sh`'s worktree-removal guardrail follows the prose it pins: it scans every bundled
  `.md` rather than `SKILL.md` alone, because a skill may split its steps across supporting files and
  the removal travels with the step that performs it. `acts/gate-2.md` is the carrier the spine used to
  be, and the stage still reports three. `.claude-plugin/plugin.json` needed no change — it lists skill
  folders, so `acts/` ships and resolves as-is.

## 0.19.0

### Minor Changes

- [#240](https://github.com/ieuanign/skills/pull/240) [`4a7cdc8`](https://github.com/ieuanign/skills/commit/4a7cdc8687170b06d87a0365ede3f1bf77e39420) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` refuses at intake when an agent it dispatches names a preloaded skill that does not
  resolve.

  A roster agent preloads a skill of the declared dependency through its `skills:` frontmatter, and an
  entry that does not resolve is dropped **silently** — the agent launches without the method it was
  written around and returns less, which is indistinguishable from clean code. `/dev-loop` already
  refuses at intake on that and `scripts/check.sh` already catches a stale entry statically, but
  `/pr-comments` dispatches the same agents through its own fix phase and had no such guard. It lands
  worse here: there is no second gate, the reviewer's verdict is what drives the fix cycles and the
  conclusion comment, and under `unattended` nobody reads it at all.

  **Step 1 of `skills/pr-comments/SKILL.md` gains a second precondition**, above the first `gh pr view`,
  so a refusal has read nothing from the pull request. It reads the `skills:` lines off the roster for
  the three roles the fix phase dispatches — `code-writer`, `reviewer` and `debugger` — and looks for
  every entry among the session's own available skills, the introspection the run already performs for
  agent types. An entry it cannot find stops the run under both modes, asking nothing and writing
  nothing, and names the agent, the entry and the remedy the entry's own namespace decides: nothing of
  that namespace visible ⇒ install or enable the plugin that ships it, restart required; other skills of
  it visible ⇒ the entry is stale against the installed version, a defect to report against this plugin.
  Finding nothing at all — no roster file read, or no `skills:` line among the three — refuses too,
  because a check that resolved nothing has told you nothing. Only those three are checked: a preload
  dropped from an agent this skill never dispatches cannot reach the fixes it pushes.

  The preconditions renumber accordingly — the sibling-folder and shared-check one is now the sixth, and
  the first five fire under both modes — and `docs/pr-comments.md`'s prerequisites describe the new
  refusal. No agent definition changes, no sixth roster agent and no new check stage: only a live session
  can see which preloads actually resolved, which is why this half of the guard is prose and the roster
  stage in `scripts/check.sh` remains the static half.

## 0.18.0

### Minor Changes

- [#227](https://github.com/ieuanign/skills/pull/227) [`bfebb49`](https://github.com/ieuanign/skills/commit/bfebb495dd8a32020c9143d2dee6e6ea3f18ec11) Thanks [@ieuanign](https://github.com/ieuanign)! - The three keys about the worktree live in a profile named for the worktree, not for `/dev-loop`.

  `docs/agents/dev-loop.md` held two kinds of fact: how the pipeline names branches and writes pull
  requests, and how any skill makes a fresh worktree runnable and proves a change good. `/pr-comments`
  needs only the second kind, so it was reading **Setup command**, **Full-suite command** and **Fix
  cycles** out of a file named for a pipeline it is not — and any later skill that provisions a worktree
  would have had to do the same.

  Those three now live in **`docs/agents/worktree.md`**, moved verbatim. **Branch template**, **PR title
  format**, **PR body template** and **Constraints** stay in `docs/agents/dev-loop.md`, whose preamble
  narrows to the pipeline's own artifacts. Each key resolves against exactly one file and **there is no
  fallback**: one absent from the file that holds it is missing, never looked up in the other. So a
  repository on the old layout is asked once and self-heals under `gated`, and under `unattended` refuses
  on the same two commands it always refused on — the ask-then-persist rule is the migration, and no code
  detects, copies or rewrites an old profile. Neither skill gains a key of its own and no profile is
  added for `/pr-comments`; there are two profile files, not three.

  `skills/dev-loop/preconditions.mjs` now names a file per key, in the blocking table and the defaults
  alike, so a refusal tells an operator which file will hold the answer rather than which skill wanted
  it. Both output blocks keep their headings and shape, and a missing argument still prints usage.

  This repository's own profile is split accordingly, and `scripts/check.sh` gains a **profile split**
  stage: for each of the three headings it fails when the heading survives in both files — naming the
  heading and both paths — and when it is absent from `docs/agents/worktree.md`. A move half-done pins a
  repository to the copy nothing reads, which is the one failure the no-fallback rule cannot report for
  itself.

- [#230](https://github.com/ieuanign/skills/pull/230) [`41cca38`](https://github.com/ieuanign/skills/commit/41cca38d4cdeae0b6f59e6dd549269f5b4f0d691) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` runs a fix phase of its own, and the roster stops naming who dispatches it.

  The lane drove its approved fix rows through `skills/dev-loop/phase-execute.js`, a script written to
  run many lanes over many issues, and `skills/pr-comments/SKILL.md` paid for the mismatch in prose: a
  lane-and-sub-lane nesting it has exactly one of each of, four omitted keys with a paragraph justifying
  each, a run mode the script never branched on, and a rule forbidding the skill from editing the
  sibling it depended on.

  **`skills/pr-comments/phase-fix.js`** now ships with the skill. It keeps every behaviour the lane
  needs — the per-commit implement loop with its two debug+fix attempts and give-up clause, the review
  loop under its no-progress threshold and 5-fix-cycle ceiling, the suite gate's 8-round and
  2-rounds-without-a-new-failure bounds, the debugger on a failed writer and on a red suite, the `HALT`
  and `FAILED` endings — and sheds what belonged to the pipeline: the lane and sub-lane nesting, the
  spec-axis keys, the notifier and its skill directory, the run handle, the draft-state token, the
  sub-lane area and the run mode. Its arguments are flat — `pr`, `planPath`, `worktree`, `branch`,
  `base`, `commits` as message strings whose position is the ordinal, `suiteCommand`,
  `fixCycleThreshold`, `agentNamespace` — and the sub-lane record comes back directly. Its header names
  what it was derived from and which invariants must not drift, which is where that belongs: a decision
  is recorded with the code it binds, so `CONTEXT.md` gains no note about the copy.

  **`/dev-loop`'s execute phase, its lanes and its behaviour are untouched.** Sharing survives where it
  was built to — `preconditions.mjs` and `notify.sh`, both the unattended branch's alone — so the
  sibling-folder precondition moves into that branch, naming those two files, and a supervised run reads
  nothing from the sibling skill folder at all. The plan file's path is unchanged, so
  `/dev-loop-cleanup`'s existing sweep still finds it.

  **The roster states its own contracts rather than its caller's.** `code-writer` and `reviewer` name
  the plan sections they read — and treat one they do not find as empty, not as a malformed plan — take
  their commit message from the plan instead of templating an issue number, and stop naming one
  pipeline's plan directory; `debugger`'s replan diagnosis names the section that must change instead of
  who re-plans it. Nothing is renamed, and the architect's plan template is unchanged.

  `scripts/state-machine.mjs` compiles both phase scripts and drives the new one's loops, bounds and
  endings with nothing dispatched. `scripts/check.sh` gains a stage that fails, naming both sides, when
  an argument key the script reads is absent from the skill's dispatch block, and its review-loop ceiling
  stage now takes a list of script-and-prose pairs, so each lane's ceiling is pinned against its own
  documentation page. The syntax and resolved-agent-type stages cover the new script by filename glob,
  with no edit.

## 0.17.0

### Minor Changes

- [`e1a4258`](https://github.com/ieuanign/skills/commit/e1a42581814723a00e791d5e86b94dcc9c90de52) Thanks [@ieuanign](https://github.com/ieuanign)! - A roster agent whose preloaded skill does not resolve now stops the run, rather than quietly weakening
  it.

  A roster agent may preload a skill of the plugin's declared dependency through its `skills:`
  frontmatter — `code-writer` takes `mattpocock-skills:tdd`, for one. An entry that does not resolve is
  dropped silently: that agent launches without
  the method it was written around and returns less, which is indistinguishable from clean code. It
  resolves for the maintainer, whose dependency is installed and enabled, and dies for the consumer whose
  install lacks it, has disabled it, or carries a version that renamed the skill.

  **`npm run check` gains a `roster skill preloads` stage.** Every `<plugin>:<skill>` in an `agents/*.md`
  frontmatter is resolved against `claude plugin details <plugin>`, and every shape that does not resolve
  is a FAIL naming the agent and the entry — a `skills:` line the stage cannot read, an entry that is not
  `<plugin>:<skill>`, a plugin that lists no skills, a roster that declares none at all. Never a skip: a
  silent skip is the failure the stage exists to catch. It stands down only where `claude` is off PATH,
  as the plugin-manifest stage beside it already does. That stage catches none of this — `claude plugin
validate --strict` passes on a wholly invented plugin and skill.

  **`/dev-loop` refuses at intake.** Act 0's session-capability step gains a second check beside the
  Workflow tool one: the orchestrator reads the entries off the roster's own `skills:` lines, then looks
  for each among its own available skills, because only the session knows what actually resolved for the
  agents it is about to dispatch, where a manifest, a path or a subprocess knows only what is on disk. Under `gated` the run stops there naming
  the agent and the entry; under `unattended` those same names join the ⟨notify⟩ Intake refusal, whose
  source list goes from two to three. Nothing is asked under either mode and no profile key is added —
  this is not an answer a human can supply to the run.

  `docs/dev-loop.md` records it beside the prerequisites it sits with. No agent definition was edited.

- [`8c80740`](https://github.com/ieuanign/skills/commit/8c807400f012e9d89c274c8081893abd805ca0ab) Thanks [@ieuanign](https://github.com/ieuanign)! - `/setup-ieuanign-skills` Part 3 offers a sixth `.claude/rules/` convention: where a review finds the
  repository's standards.

  Two facts a review depends on were stated only inside a review skill — that
  `docs/agents/smell-overrides.md` is a standards source which only ever _subtracts_ from the code-smell
  baseline, and that a near-empty root `CLAUDE.md` is not a repository without conventions. A review
  that does not load that skill has neither, and reports a standard the repo deliberately overrode or
  concludes the repo documents nothing. `.claude/rules/*.md` arrives at launch in every session and
  every sub-agent, so the rule reaches a review however it was started; a convention that holds with or
  without the plugin is `.claude/rules/` territory by this skill's own uninstall test.

  Fixed text, no substitutions, and deliberately no `paths` frontmatter — scoping it to file types is
  exactly what would keep it out of the review that needs it. It points and never copies: no baseline,
  no override entry, and the standing note that an absent overrides file is the ordinary state, never
  asked for and never reported missing.

- [#224](https://github.com/ieuanign/skills/pull/224) [`b933375`](https://github.com/ieuanign/skills/commit/b933375a40b7b9e14137eff452a8245e928c44da) Thanks [@ieuanign](https://github.com/ieuanign)! - `/code-review-mp` is retired. `/mattpocock-skills:code-review` is the command to reach for by hand,
  and the `reviewer` agent preloads that same skill — one review model, in two shells.

  The fork carried its own copy of the twelve-smell Fowler baseline and so did `agents/reviewer.md`,
  with nothing comparing either pair; the fork had meanwhile drifted three versions behind the skill it
  was forked from. The agent now takes the baseline and its two binding rules from the preload, and
  states which four of that skill's process steps a `/dev-loop` run governs instead — the fixed-point
  pin, the spec source, the parallel sub-agents, and the `## Standards` / `## Spec` aggregation format.
  Its seven priority-ordered rubric dimensions, its Spec axis and its return format are untouched, so
  the pipeline parses the same contract it always did.

  Nothing to migrate but the name: `/mattpocock-skills:code-review` arrives with the plugin dependency,
  so it is already installed wherever `/code-review-mp` was. `/setup-ieuanign-skills` and its
  smell-overrides template, `README.md`, `CONTEXT.md` and `docs/pr-comments.md` all name it now.

## 0.16.2

### Patch Changes

- [#211](https://github.com/ieuanign/skills/pull/211) [`dce7b05`](https://github.com/ieuanign/skills/commit/dce7b0538298ebbb89e26c0e4bf6f5bbb8f2c4a4) Thanks [@ieuanign](https://github.com/ieuanign)! - `docs/pr-comments.md` says where a rule lives, so a passage standing in both it and the skill file
  reads as deliberate rather than as drift.

  A run loads none of that page: `skills/pr-comments/SKILL.md` is the whole of the host load, so a
  sentence moved out of it is a sentence the run no longer has. The page's new final section says
  nothing is deleted from the skill file on the grounds that the page carries it; that what may live
  here alone is the justification that survives its removal, while a "why" welded into an operative
  sentence stays in the skill file and is said again here in this page's own words; and that where a
  rule is stated in both, the repetition is deliberate — the vocabulary is fixed, so restating a rule
  in different words would describe a run that does not exist. What is forbidden is the two
  disagreeing: an edit to a rule lands in both files or in neither.

  The overlap is broad rather than incidental, and measured: 69 shared runs of seven words or more, the
  longest 88 words — the gate's question-and-answer table, repeated whole. That is why deliberateness
  is one rule covering the file pair rather than 69 annotations. The one verbatim pair the audit named,
  _Proximity is never sameness_, also says at its own site that it is repeated on purpose, and the four
  audited clauses ride along as worked examples, each with its classification and where it now lives.

  [#145](https://github.com/ieuanign/skills/issues/145)'s sixth criterion — the skill's own file carries steps and tables only, with rationale in the
  narrative — is narrowed there with its reason: a skill's file cannot cite a page it never loads, so
  that can only ever mean the justification which survives its removal. No `SKILL.md` was edited.

- [#210](https://github.com/ieuanign/skills/pull/210) [`d07a8d9`](https://github.com/ieuanign/skills/commit/d07a8d95fbc81af8c0fa4ee325e9c97fa0d511bf) Thanks [@ieuanign](https://github.com/ieuanign)! - The worktree-removal guardrail asks for the guard sentence only from skills that actually remove a
  worktree.

  [#187](https://github.com/ieuanign/skills/issues/187) added the stage, and it selected the skills it binds with a bare substring match on
  `worktree remove`. That caught `skills/setup-ieuanign-skills/SKILL.md`, whose single mention is prose
  describing the fixed text of `worktree-removal-template.md` — the rule file it proposes to a consuming
  repo — rather than an instruction to remove anything. The skill was required to state
  `Worktree removal never passes --force.` verbatim for an operation it never performs, and `main` went
  red the moment both changes sat on it: each pull request was green on its own, because the mention and
  the stage arrived from different ones.

  A carrier now has to **name what it removes**. The three skills that do write the target beside the
  command — `git worktree remove <WORKTREES>/<slug>`, `git worktree remove <path>`,
  `git -C <MAIN> worktree remove <WORKTREES>/pr-<n>` — while a mention followed only by a flag is prose
  about the rule, which is what the stage's own comment meant by "every skill that removes a worktree".
  It reports three carriers rather than failing on a fourth that was never one, and it still fails,
  naming the file, when a skill that does remove a worktree drops the sentence.

  The guard phrase is unchanged and no `SKILL.md` was edited to satisfy it — a skill made to carry a
  sentence about something it does not do would have made the false positive permanent.

## 0.16.1

### Patch Changes

- [`4d06ad0`](https://github.com/ieuanign/skills/commit/4d06ad0feb376c08377ac3096dffe8372348951d) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop-cleanup` proposes every candidate a run left behind, and reaps only the ones a human picks.

  Cleanup reaped a merged lane's branch and its plan file, and was forbidden from touching worktrees at
  all. But `/dev-loop` deliberately keeps a sub-lane's worktree in three cases — a `gated` ending, a lane
  held at Gate 2, a refused removal — and when that pull request later merged, nothing removed it. The
  branch could not go either: one checked out in a surviving worktree is undeletable.

  The skill is now **propose, then reap**. Candidates come from three observable sources unioned by lane
  number — worktree directories under `<WORKTREES>`, local branches, and `.scratch/**/<n>-*.md` in any
  folder. An argument scopes the run to one lane and no argument lists every candidate; session context
  is never consulted for scope. One table — `Lane | PR | Worktree | Branch | Scratch | Recommend | Why` —
  prints in both modes, and nothing has happened when it does. `remove` is recommended only where
  `gh pr view` reports merged **and** `git status --porcelain` is empty; everything else is `keep`, with
  **Why** naming the half that failed. A lane whose worktree is already gone is the ordinary case, not a
  failed condition. Then the skill stops and asks, in plain text, because the table has an arbitrary
  number of rows and `AskUserQuestion` has four options. **Naming an issue on the command line is not
  consent to delete its artifacts** — the answer is.

  Picked lanes reap worktree, then branch, then scratch, in that order because a branch is held by the
  worktree it is checked out in. Removal is `git worktree remove` against a path under `<WORKTREES>`
  confirmed not to be the main worktree, and a refusal is reported with that worktree's porcelain status
  rather than retried. `git branch -d` escalates to `-D` only where the merged check already passed —
  squash and rebase replay the work under new shas, so ancestry can no longer prove a merge — and only
  against a local ref. Scratch reaping widens from `.scratch/*/plans/<n>-*.md` to every scratch file
  keyed to that number in any folder, which brings `/pr-comments`'s comment table into scope; that
  skill's sentence claiming otherwise is corrected in the same change that falsifies it.

  `/dev-loop`'s hand-off now says cleanup removes the worktree that run kept, so both skills describe one
  contract in the same words.

  `npm run check` gains a **worktree removal guardrail** stage. Three skills state
  `Worktree removal never passes --force.` because none of them loads the others, so the copies can drift
  silently and a guardrail nobody notices going missing is one an agent can talk its way past. The stage
  requires that sentence, verbatim and markup-free, in every `SKILL.md` under `skills/` that mentions
  `worktree remove`, and fails naming the files that lack it — the same treatment the cost-stage
  vocabulary and the review-loop ceiling already get.

- [#196](https://github.com/ieuanign/skills/pull/196) [`7fa2e90`](https://github.com/ieuanign/skills/commit/7fa2e903426490a6bf59f5f668dfe2b690bfecff) Thanks [@ieuanign](https://github.com/ieuanign)! - The documents describing `/dev-loop-cleanup` describe propose-then-reap, and the rule inventory
  records what that rewrite retired.

  `README.md`'s row, `docs/dev-loop.md`'s **Cleanup** section and `docs/dev-loop-internals.md`'s
  rejected alternative all still described a skill that left every worktree standing. The narrative
  home is `docs/dev-loop.md`: both modes stop at one table —
  `Lane | PR | Worktree | Branch | Scratch | Recommend | Why` — where `remove` is recommended only
  where the pull request merged and the worktree is clean, your pick is what authorises a deletion, and
  each picked row is reaped worktree, then branch, then scratch. The "a sub-lane ended and its worktree is still there" answer now names
  `/dev-loop-cleanup` as what later proposes that worktree's removal for you to pick, rather than
  leaving a maintainer to clear it by hand. `README.md` and the internals clause stay one line each.

  `docs/dev-loop-rule-inventory.md` supersedes rather than rewrites. [#127](https://github.com/ieuanign/skills/issues/127)'s ticks, destinations and
  totals stand; nine A16 rows carry `superseded [#187](https://github.com/ieuanign/skills/issues/187)` in their ✓ cell, and one block records what each
  retired entry lost, what stands in its place, and — as prose, with no IDs — the rules the rewritten
  skill introduces.

## 0.16.0

### Minor Changes

- [`16dd78e`](https://github.com/ieuanign/skills/commit/16dd78eedef56937088b04cdd6ad98735e54704a) Thanks [@ieuanign](https://github.com/ieuanign)! - Under `auto`, every precondition now resolves — to a documented default or to a refusal — in
  `/dev-loop` and `/pr-comments` alike. Before this, both skills exempted their ask-then-persist
  preconditions from gate suppression, so an unattended run in a repository whose profile was incomplete
  raised a question with nobody there to answer it.

  **Preconditions are the fourth thing the run mode decides**, stated once in `/dev-loop`'s Run mode
  section and binding pipeline-wide, beside gate suppression, notifications and the cost log. Under
  `gated` nothing changes: same questions, same persistence, same one-question-ever guarantee. Under
  `unattended` nothing is asked. Each precondition site says which of the two answers is its own, and
  never whether it fires.

  **An unattended default is used, reported and written into no profile.** Persisting one would spend the
  repository's single question, and the human who would have chosen the value would never be asked — so
  the branch template, PR title format, PR body template and fix cycles apply to that run alone, and the
  pull request body carries a **Defaults taken** element naming which.

  **A refusal names every missing prerequisite at once**, each with the key or file, where it belongs, and
  the run that supplies it — a report naming only the first turns one fix into three failed runs. The
  wording lives in one new bundled module, `skills/dev-loop/preconditions.mjs`, invoked
  `node <path> <repo-root> dev-loop|pr-comments`: it reads the profile, stats `.worktreeinclude`, prints
  a **Missing, cannot run** and a **Missing, default taken** block, and exits non-zero when the first is
  non-empty. It writes nothing, reaches nothing, and neither `SKILL.md` restates a line of it. The caller
  selects the remediation as well as the key set, because naming a run that cannot supply the thing is
  worse than naming nothing.

  `/dev-loop` refuses in Act 0 **above the step that claims a lane** — no label of any role, no `start`
  message, nothing a later run has to clear — and reports it as one comment on every issue the arguments
  named plus one `failed` message for the run. `/pr-comments` runs the same check as Step 1's
  precondition 6, before its own `start`, and comments the report on the pull request; its Step 6 ask is
  now `gated`-only with its timing untouched, and an unattended run takes fix cycles `2`, reported in the
  conclusion comment.

  Because a refusal can close a run that never opened one, the pairing property in
  `skills/dev-loop/notifications.md` is now one-directional: a `start` is never left unpaired, and a close
  with no `start` reads as a run that never began.

  `CONTEXT.md` gains **Precondition**, whose _Avoid_ names **gate** — a gate is a human approval point
  inside the run's flow and is suppressed wholesale, where a precondition is what the run needs in order
  to have a flow at all and resolves instead. `docs/dev-loop.md`, `docs/pr-comments.md` and `README.md`
  say which prerequisites refuse an unattended run and which default, so an operator can read what to fix
  without opening a transcript.

- [`6e25608`](https://github.com/ieuanign/skills/commit/6e256089569cf1a78707e391822650304591b738) Thanks [@ieuanign](https://github.com/ieuanign)! - `/retire-adr` retires one architecture decision record: it deletes the record and refactors everything
  that pointed at it, in one gated operation.

  A stale record actively misleads — someone debugging reads it as normative and hunts for behaviour
  that changed years ago — and deleting the file alone makes that worse, because every doc, rule,
  comment and changelog entry citing it becomes a dangling reference. So retirement is a refactor. The
  human names one record; the skill derives the set of forms the repo actually cites it by (filename,
  stem, title, path, and the bare identifier in whatever formats appear locally), sweeps tracked files
  only for every one of them, and gives each hit one disposition from a closed set of four — **rewrite**,
  **delink**, **drop**, **leave**. A changelog entry defaults to **delink**: it states what was true when
  it was written, so removing the pointer keeps it honest where a rewrite would falsify it.

  A decision still binding the code is relocated to the code it binds — carrying the reasoning itself and
  never a pointer, since a pointer is what retirement removes. The relocation is named before anything is
  written and lands before the record is deleted, so no interruption leaves the reasoning nowhere.

  The gate is the whole protection: the record, each relocation and a table of every reference with its
  current text, disposition and replacement are rendered, and then the run stops. Nothing is written
  before the answer, and declining writes nothing at all. There is no unattended mode and no "find stale
  records" scan — zero references is not evidence of staleness in a repo whose comment conventions forbid
  citing a record at all. The skill commits nothing and names how to review and undo what it wrote.

- [#198](https://github.com/ieuanign/skills/pull/198) [`552860b`](https://github.com/ieuanign/skills/commit/552860b3cc8e26ac47b35b05e7037e493159424f) Thanks [@ieuanign](https://github.com/ieuanign)! - `/setup-ieuanign-skills` Part 3 offers a fifth `.claude/rules/` convention: never force a worktree
  removal.

  `/dev-loop`, `/pr-comments` and `/dev-loop-cleanup` each already refuse to pass `--force` to a
  removal of a worktree they made. Those copies bind a running pipeline and nothing else — they say
  nothing to a person at a terminal typing the command themselves, and a repo that ran setup may have
  no plugin installed at all. A convention that binds with or without the plugin is `.claude/rules/`
  territory by this skill's own uninstall test, so the rule is now proposed like the other four and
  named in the closing summary.

  The rule forbids _forcing_ a removal, never removal itself: a refusal is the guard doing its job,
  what it guards exists in exactly one copy, and `git status --porcelain` says what to commit or move
  before the plain removal succeeds. `rm -rf` on the directory is named as the same forcing under
  another name, and the main worktree as never a removal candidate.

- [#199](https://github.com/ieuanign/skills/pull/199) [`94e797e`](https://github.com/ieuanign/skills/commit/94e797ef957ef2b1e31f143fa52c7474db66e7e9) Thanks [@ieuanign](https://github.com/ieuanign)! - The architecture engineer reads decision records where the repo says it keeps them, instead of
  listing `docs/adr/` on every run.

  A decision-record directory is not a fixture of every repository. Baking one path in means the
  orienting step points at nothing in a repo that keeps no records, and at the wrong place in a repo
  that keeps them somewhere else — while the repo's own `docs/agents/` layer already states the answer,
  exactly as it does for the reviewer's smell overrides and the notifier's label vocabulary. So the
  sweep is now a read of that configuration rather than a directory listing: where it names locations,
  the same limiter applies and only the records governing the area are opened; where it names none, or
  is itself absent, that is the ordinary state — proceed silently, never report it missing, never ask,
  and never guess at a directory to make up for it. A repo that keeps no records gets none planned into
  a plan's touchpoints.

  The respect clause generalises with it: the decisions a repo records bind the plan wherever it keeps
  them, including the ones written inline at the code they bind, which is the shape a repo with no
  directory uses. And because the architect now sweeps agent configuration too, the Hard-constraints
  section's "only channel" sentence widens to cover it — the Code Writer does not open that file either,
  so a rule living there still reaches the writer only by being stated outright.

## 0.15.0

### Minor Changes

- [`3e74d35`](https://github.com/ieuanign/skills/commit/3e74d35ebf886930bafd43e09495d6fe99bdc644) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` turns one pull request's unresolved comments into a table, and the approved
  fix into a pushed commit.

  It reads the comments through the normaliser the folder already held, classifies each **fix** or
  **skip** on its own plain reading, and shows every one of them — the skips included, since those are
  the half a human is likeliest to disagree with. Nothing below the approval gate runs without an
  explicit answer, and exactly one **fix** row may proceed: more than one shows the table and stops,
  because grouping several fixes into commits is not built.

  The fix itself runs on `/dev-loop`'s existing execute phase — writer, review loop and suite gate,
  dispatched with no phase script of its own and no edit to that one. The worktree attaches to the pull
  request's **existing** head branch and invents none, its tip sha becoming the sub-lane's base so the
  reviewer diffs this run's work rather than the human's whole pull request. There is no issue behind a
  review comment, so no acceptance-criteria axis is passed and none is reported.

  The artifacts belong to someone else, so the whole run makes two writes: one `git push` to the branch
  the pull request already has — never forced, in any form — and one `gh pr comment` carrying the
  findings ledger. No review thread is resolved, no draft state converted, no label added, no body
  edited. A sub-lane that ends pushes nothing and keeps its worktree; removal happens only after a
  push has succeeded.

  Gated only — there is no unattended mode and no token that asks for one.

- [`60801bc`](https://github.com/ieuanign/skills/commit/60801bc76dac564466674bacdafa70fa6d8a0f55) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` skips are now checkable rather than taken on trust.

  A skip carries one reason from a closed list of four — `question`, `already addressed`, `out of
scope for this branch`, `disagreed with` — and free text never stands where a reason goes. Each
  takes its own kind of evidence: a verbatim fragment of the body for a question, the short sha and
  subject of a commit **this pull request holds** for one already addressed, the separate piece of
  work for one deferred, the reasoning in full for one disagreed with. A skip whose evidence cannot
  be produced is not a skip: it comes back as `unclassified`, a third intent beside **fix** and
  **skip**, which the run states plainly and nothing acts on. A comment fitting none of the four is
  the signal to widen the vocabulary deliberately, never a licence for prose.

  `already addressed` is the one reason whose evidence lives outside the comment set, so it reads
  `gh pr view <n> --json commits` and names a commit that read returned. Thread metadata is not
  evidence — an outdated comment is one whose code moved, which says nothing about whether anyone did
  what it asked.

  The table gains a reason column so the eye runs down it, and stays **one line per comment**:
  anything longer than a clause goes to a keyed expansion beneath it. A `disagreed with` row is
  marked `(!)` — plain ASCII, legible in a terminal and in GitHub's renderer alike — and its
  expansion is mandatory, because that row is the harness overruling a human reviewer. Fix rows state
  their intent in one clause, and it is that clause, character for character, that reaches the writer.

  One table definition renders in all three places it appears: the approval gate, the file the execute
  phase reads, and the ledger comment — the only copy that outlives the run.

  Still read-only up to the gate and append-only past it. The one new call, `gh pr view <n> --json
commits`, is a read; no thread is resolved, least of all one reasoned `already addressed`.

- [`5261058`](https://github.com/ieuanign/skills/commit/5261058a1597960bd8e7f1b8379953264e27f529) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` runs a whole pull request's comments in one pass, and the table says which
  commit each fix becomes.

  The one-fix ceiling is gone: every **fix**-classified comment proceeds, and the default is one commit
  each. Two share an ordinal only where they ask for the same change — two reviewers wanting one rename
  — and that row states what makes them one. **Proximity is never sameness**: two comments on the same
  region of a file take one commit each, because silent merging is the thing the table exists to
  prevent. A run left with no fix row shows the table and stops, provisioning no worktree and
  dispatching no phase.

  Grouping is decided at classification time, the table being the plan — approving those rows is what
  approves the commits. Ordinals run file by file and ascending by anchor within each, fixes anchored to
  no file last, and all of them in **one** sub-lane: sequential commits in one worktree is the only
  thing that makes a later fix open a file with the earlier one already in it. The table gains a Commit
  column and is ordered by it, so a shared ordinal shows by adjacency; every row is still one line and
  an excerpt rather than a body, so fifteen rows read as three do.

  The file the execute phase reads grows a real breakdown — one entry per ordinal, each naming by number
  and url exactly the comment(s) it satisfies and carrying their bodies verbatim, every message unique,
  and every anchor labelled a **pre-run** position, since the first commit's edit moves the second's line
  number. The `commits` array handed to the phase is that breakdown entry for entry, and is never empty.

  The ledger reads its commit list from `git log <base>..<branch>` in the worktree rather than from the
  writer's returned one, and reports `<n> planned, <m> made`: a `wip:` commit is listed and not counted,
  and a planned commit the branch does not hold is named as not made.

  Unchanged: the gate above every write, the two writes below it, no force-push in any form, and nothing
  under `skills/dev-loop/` touched — its execute phase already ran a sub-lane's commits sequentially in
  one worktree.

- [`6e6f1b8`](https://github.com/ieuanign/skills/commit/6e6f1b8e2b30e78bd7c7810e48bff10bf1b1a741) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments auto <pull request>` runs the whole harness unattended, and reports itself on
  the pull request rather than into a terminal nobody is watching.

  A leading `auto` — the same token in the same position `/dev-loop` takes it in — is read off the
  arguments once and carried as one value: no later step re-derives it, and no other argument and no
  profile key overrides it. It suppresses the approval gate and nothing else. Every comment is still
  classified, the table is still rendered and still written to the file the execute phase reads, and
  each of the gate's questions resolves to a stated default: every **fix** row proceeds, a **skip** stays
  skipped with its reason and evidence, an **unclassified** row is reported and acted on by nothing, and
  a table with no fix row at all stops the run having provisioned nothing. The preconditions are not
  gates and fire under both modes, so no unattended default is invented for a profile key.

  Where the gate asked, an unattended run posts the table on the pull request. Where it finishes — or
  ends mid-flight — it posts one conclusion comment beside that one: the findings ledger where the
  commits reached the branch, and where they did not, the step that stopped it and that step's message
  verbatim, the table in full either way, the kept worktree and table file by path, and the run handle
  that locates the run's transcript. Two comments per run, never a third, and the second is never an
  edit to the first — one only where the run ended at its read of the comments, that explanation being
  the whole account of a run there was never a table to post for.

  A `start` message goes out once the preconditions pass, and exactly one closing message as the run's
  last act — the pull request's number, a state token, the reason, the link — through the sibling
  skill's `notify.sh` with the payload on standard input. `halt` where something deliberately stopped,
  `failed` where something broke, `ready` where the commits reached the branch; `draft` cannot apply
  here and no sixth token is invented, which is what keeps a `start` with no close after it readable as
  a dead run. No notification failure changes the run it reports.

  Unchanged: the append-only discipline, narrower here than `/dev-loop`'s because the artifacts belong
  to someone else — no thread resolved, no draft or ready state converted, no label on anything, no body
  or comment edited — one push, no force-push in any form, and nothing under `skills/dev-loop/` touched.
  No notifier is dispatched either: one lane with one sub-lane returns to a session that can write every
  event itself.

- [`dbf573c`](https://github.com/ieuanign/skills/commit/dbf573c5c8c2af39cad022a75eb19a10ec9ff3db) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` gets the written record: a narrative a human reads and no run loads, and the
  glossary entries that make it readable.

  **`docs/pr-comments.md`** is modelled section-for-section on `docs/dev-loop.md`. What it does,
  the four words you need before the rest reads, when to reach for it over `/dev-loop` or
  `/code-review-mp`, prerequisites, what one run does in order, both run shapes end to end, the questions
  people actually ask — each answered with the reason rather than the rule — and an "it's working if"
  list of observable signals. It is in `docs/` rather than the skill because every byte of a `SKILL.md`
  is loaded by every run of that skill, and a file no orchestrator opens costs a run nothing. The review
  loop's bound is linked to `docs/dev-loop-internals.md`, not restated: `npm run check` cross-checks that
  number against the pipeline, and a second prose home for it is drift waiting to happen.

  It states the refusals plainly and gives the reason behind each: no review thread resolved, no draft or
  ready conversion, no label, no body or comment edited, no comment re-classified to reach a different
  intent, and a push that is never forced. The discipline is deliberately narrower than `/dev-loop`'s
  because every artifact in sight belongs to somebody else — this run opens no pull request, so it has no
  state of its own to set.

  **`CONTEXT.md`** gains **comment table**, **fix**, **skip**, **unclassified** and the **pull
  request-comment lane**. The last defines itself rather than leaning on "lane", which the glossary does
  not carry, and names what it lacks: no architect-authored plan, because the table's fix rows _are_ the
  plan the execute phase runs on; no acceptance criteria, and so no spec axis and no criterion verdicts;
  and no pull request created, because it pushes to one that already exists.

  **No decision record accompanies any of this, and that is the call rather than an omission.** This
  repository keeps none — `docs/agents/domain.md` says so outright, and `1653f05` deleted the eight it
  had. The comment-table-is-the-plan decision is written into the narrative instead, with the
  alternative it beat (a planning stage between the comments and the writer) and the reason it lost: the
  comments are already the brief, and a derived plan would have the gate approving a table while the
  writer worked from a paraphrase of it.

  `README.md` links the narrative. Nothing under `skills/` or `agents/` changes, and a run behaves
  byte-identically before and after.

- [`e99f8cd`](https://github.com/ieuanign/skills/commit/e99f8cda9e8cf69cb8cea32c1a27c59828c24c02) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` answers a skipped comment in the thread that raised it.

  A skip used to be delivered only in the run's table, and both of this skill's comments post at the
  foot of the pull request — so the person whose comment was skipped was notified about _the pull
  request_ rather than about _their comment_, and the thread they were watching stayed silent. For a
  `disagreed with` skip that is the worst shape it can take: the harness overrules a human reviewer,
  somewhere that reviewer has no reason to look.

  Every skip whose entry carries a `threadId` now gets one reply in that thread, immediately after the
  gate — its named reason and that reason's evidence, the same strings the table carries and never a
  second wording, a `disagreed with` reply carrying its reasoning in full. One reply per thread however
  many of its comments were skipped, since a thread is one conversation.

  Immediately after the gate rather than with the ledger, because the skip rows are settled at approval
  and nothing downstream depends on them: a reply held to the end never arrives on any path that ends
  before it. The cost is that a reply carries no link to the table, the comment holding it not having
  been posted yet.

  A skip with no thread — a review body, an issue comment — has no reply primitive to use, so none is
  invented for it; nothing acts on an `unclassified` row, a reply included. The ledger names both, plus
  every thread the run did reply in and every reply that failed. A failed reply is reported and changes
  nothing else about the run, the same way a failed notification does.

  The write budget in the hard rules moves with it: one push, one comment under `gated` or two under
  `unattended`, and one reply per skipped thread. Nothing else about append-only is relaxed — a thread
  is replied to, never resolved, and no state, label, body or comment of anyone else's is touched.

- [`912ac0f`](https://github.com/ieuanign/skills/commit/912ac0f4304e6cd03797026a45b3153789cd6933) Thanks [@ieuanign](https://github.com/ieuanign)! - `/pr-comments` answers every comment in the thread that raised it, and reads a question for its
  answer rather than its grammar.

  [#178](https://github.com/ieuanign/skills/issues/178) gave the skipped reviewer a reply in their own thread and left three holes behind it. The reply
  never fired on the run most likely to need it: Step 4 ended the run where no row was a **fix**,
  _above_ the section that replies, so a pull request whose every comment was skipped answered nobody.
  A comment that was _acted on_ heard nothing at all, leaving its author to read a diff to find out.
  And the mutation's JSON was hand-written by the agent, so a multi-paragraph `disagreed with` reply
  was a parse error rather than an escaped string.

  **Every review thread the table covers now gets exactly one reply, whatever its rows were
  classified** — fix, skip and unclassified alike, under both modes. `gated` and `unattended` differ
  only at the listing step, where a developer sees what will be fixed and skipped and why; that
  difference no longer reaches the threads. A thread holding no fix row is answered at Step 4; one
  holding a fix waits for Step 10, so its reply carries the short sha and subject of the commit that
  answered it — or, where nothing was pushed, what stopped it, never a sha the remote does not hold.
  Replies are one line, the strings the table already carries; `disagreed with` remains the single
  exception and carries its reasoning in full. The gated gate now asks on every path that reaches it,
  which is what closes the hole.

  **A question is classified on what its answer implies, never on its grammar.** Answer it first, then
  look at the answer: an answer naming something the code should do differently makes the row a
  **fix**, and that answer is its clause of intent; an answer that stands on its own with the code
  unchanged makes it `skip — question`, and that answer is its evidence and its reply. _"Why not use a
  hook rather than copying this three times?"_ and _"why is this constant in a utils file?"_ are both
  sincerely interrogative and both fixes. A comment settled by a standing convention names the
  convention — the file and what it says — the way `already addressed` names a real commit.

  **Every write carries its provenance**: a hidden `<!-- replied from /pr-comments -->` marker and a
  visible `🤖 Generated with Claude Code` footer. `gh` authenticates as the human who invoked the run,
  so without the footer every comment and reply read as written by them.

  The reply mutation now passes its body through `gh` with `-F b=@-`, so multi-paragraph prose full of
  backticks and quotes is serialised rather than hand-escaped. `Step 2`'s key list gains the `id` the
  reader has always emitted.

  `docs/pr-comments.md`, `CONTEXT.md` and `README.md` describe the behaviour that now ships — the run's
  step list, the write budget, both new questions in the FAQ, and the glossary's `Fix`, `Skip`,
  `Unclassified` and lane entries.

  Nothing about append-only is relaxed: a thread is replied to, never resolved, and no state, label,
  body or comment of anyone else's is touched. The hard rules shed the fourteen bullets that restated a
  step, keeping the write budget, append-only, and the two destructive operations that stay explicit
  bans; the shell and provenance rules every write shares move into one **How this run writes** section
  rather than being restated at each site.

### Patch Changes

- [`0e6eac9`](https://github.com/ieuanign/skills/commit/0e6eac9af2f68328131b6a3a9831c8b606bf65de) Thanks [@ieuanign](https://github.com/ieuanign)! - A pull request's unresolved comments now read as one list, whatever kind each comment started as.

  `skills/pr-comments/read-comments.mjs` returns thread-anchored review comments, review bodies and
  issue comments in a single shape. Resolved threads are excluded on GraphQL's own `isResolved` rather
  than on an inference — REST does not expose thread resolution, and guessing hands back every comment
  a long-lived pull request ever carried. Hidden comments are excluded too, because minimising one is
  a human saying it is dealt with.

  Bodies are carried byte for byte and never reach a shell: `gh` is spawned with an argument array and
  its stdout is parsed, which is what makes a body containing backticks, `$(...)` and quotes inert.

  Every entry names the thread it sits in. Replies on one conversation share a `threadId`, which is
  null on a review body and an issue comment because neither belongs to a thread — so a consumer can
  answer a conversation once rather than once per reply.

  Absence stays absence. An outdated comment keeps `line: null` while its stale `originalLine` anchor
  travels separately, so a consumer can tell _no line_ from _line moved_ rather than being handed a
  location the file no longer has. Every connection is paginated, and a failed read exits non-zero with
  no JSON — an empty list can only ever mean no unresolved comments.

  The folder holds the module and nothing else: no `SKILL.md` and no manifest entry, so nothing
  installs or invokes it yet.

- [#161](https://github.com/ieuanign/skills/pull/161) [`f89fd2f`](https://github.com/ieuanign/skills/commit/f89fd2fd0f55b4d7f32816938a833cda5d010fe1) Thanks [@ieuanign](https://github.com/ieuanign)! - A bundled module invoked through a symlinked skill directory now runs, instead of exiting 0 having
  done nothing.

  `read-comments.mjs` and `cost-report.mjs` are invoked by path, and on a checkout that links its
  skills into `.claude/skills/` that path runs through a symlink. Node resolves a module's own path
  through symlinks when it sets `import.meta.url` but leaves `process.argv[1]` exactly as the caller
  typed it, so a main-module guard comparing the two unresolved was false there and `main()` never ran.

  The failure had the worst shape available to it: exit 0, no output, nothing on stderr. A silent
  success reads as an empty result, so `read-comments.mjs` reported every pull request as having no
  unresolved comments and `cost-report.mjs` reported every run as having cost nothing. Both now
  resolve the invoked path before comparing.

  `npm run check` gained the check that would have caught it: every bundled module with a `main` entry
  is invoked through a symlinked parent with no arguments and must answer with its usage and a
  non-zero exit. Neither module reaches the network before parsing an argument, so it stays offline.

## 0.14.0

### Minor Changes

- [#147](https://github.com/ieuanign/skills/pull/147) [`664faf8`](https://github.com/ieuanign/skills/commit/664faf841bbb76a1b25b46f376c9b178b627423c) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s rationale moves to `docs/`, where a human reads it and no run loads it. **Purely additive** — nothing under `skills/` or `agents/` changes, no file is deleted, and a run behaves byte-identically before and after. This is the expand step: the new form exists beside the old so that later changes can delete the old without losing anything.

  **`docs/dev-loop.md`** is the narrative. What the pipeline does, the four words you need before the rest reads (lane, sub-lane, layer, stack), when to reach for it over `/implement`, prerequisites, what one run does in six acts, and then the seven run shapes end to end — one lane, parallel lanes, stacked lanes, a split issue, an unattended run, a resumed run, cleanup. It closes with the questions people actually ask, each answered with the reason rather than the rule: why a draft opened, why the issue's checkboxes are still unticked, why planning looks expensive in the cost log, why there is no token budget, why a worktree is still standing, why there is no watchdog.

  **`docs/dev-loop-internals.md`** is the mechanism. Every loop, every bound, every route, every ending, and the reasoning that fixed each one where it is: the per-commit implement loop and its give-up clause, the review loop's progress-sensitive counter with both worked traces, finding identity, the suite gate and why a red suite is diagnosed rather than handed to the writer, the commit-breakdown check, the lane conclusion, the worktree invariant, the terminal-state table and its four-way ready predicate, the findings ledger, and touchpoint overlap with its two accepted costs. A reader wants this; the orchestrator never branches on any of it.

  It also records **why the suite gate has no agent definition while the notifier has one**, so the asymmetry is not later "fixed". The rule behind both: a role gets a definition when it has judgement to constrain. The suite gate runs a quoted command and has none — which is also why its effort tier lives at its dispatch site, there being nowhere else it could live.

  Three architecture decision records for decisions that were load-bearing and unrecorded:

  - **[ADR-0005](https://github.com/ieuanign/skills/blob/main/docs/adr/0005-no-token-ceiling.md)** — token spend is reported, never enforced. Four reasons a ceiling could not work, and the load-bearing reason it was unnecessary: a lane is already bounded from five directions, and the most expensive lane in the measured set was not stuck but thirteen commits of genuine work against a median of three. A ceiling would not have caught a runaway; it would have refused a big issue.
  - **[ADR-0006](https://github.com/ieuanign/skills/blob/main/docs/adr/0006-empty-returns-stay-failed.md)** — an empty return is reported as an empty return, and its ending stays `FAILED`. A skipped agent and a dead one are indistinguishable from where the pipeline sits, so asserting a death sends a reader looking for a crash that may never have happened; and calling it a halt would assert the one thing known not to have happened.
  - **[ADR-0007](https://github.com/ieuanign/skills/blob/main/docs/adr/0007-per-commit-push-is-not-implementable.md)** — per-commit push cannot be built from where the commits happen, and buys nothing where it could. No stage in the pipeline consumes an intermediate push.

  A fourth was expected and turned out to exist already: the implement loop keeping a flat bound where the review loop is progress-sensitive is [ADR-0002](https://github.com/ieuanign/skills/blob/main/docs/adr/0002-review-loop-progress-sensitive-bound.md)'s, written when that bound changed. Ticked against it rather than duplicated — a derived copy with no invalidation is what ADR-0001's first corollary forbids.

  92 of the rule inventory's 389 entries are ticked, each recording where it landed.

- [#149](https://github.com/ieuanign/skills/pull/149) [`292e8e0`](https://github.com/ieuanign/skills/commit/292e8e0c0f815fd942af54bf7511beed1f5d986f) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop` runs on the Workflow tool only — the Agent-tool fallback is deleted.

  Mode A was a natural-language reimplementation of the phase scripts: the same state machine expressed
  as instructions to be followed rather than code to be run, so its bounds were remembered rather than
  enforced and nothing could test them. It never implemented the unattended half of lane conclusion, and
  it was tier-locked by construction — the direct Agent tool has no effort parameter.

  The `enableWorkflows` ask-then-persist flow is promoted from an `auto`-only guard to a precondition of
  the whole pipeline: a session without the Workflow tool is refused at intake whatever the run mode,
  told the setting and that a restart is required, and asked once per machine. A persisted refusal is
  honoured without asking again.

  The rule requiring a behaviour change to edit the contract first and then both implementations is
  retired, there now being one implementation. `docs/adr/0004-mode-a-deleted.md` records what Mode A
  was, why it goes, and what is lost.

- [`07ef6ef`](https://github.com/ieuanign/skills/commit/07ef6efc4c1393f5906a1a5fb96c5a11a538670e) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop-cleanup` becomes its own skill, so reaping merged work no longer loads the pipeline.

  Cleanup was a mode of `/dev-loop` reached by a trigger word — material only some runs reach, and
  therefore disclosed reference rather than an in-file step. It keeps its behaviour exactly: it reaps on
  a **merged** signal and never a pushed one, deleting the local branch and the plan file once the pull
  request has merged, and it **lists** lingering worktrees with the reason each is still there while
  removing none. A branch whose pull request is still open keeps its branch and its plan, which is what
  a reviewer or a resume reads.

  In-run worktree removal is unchanged and did not move: `/dev-loop` still removes a sub-lane's worktree
  the moment its push and pull request succeed.

  `/dev-loop`'s own file no longer carries cleanup mode and points at the new skill instead.

- [`ee4ebba`](https://github.com/ieuanign/skills/commit/ee4ebba52ac197df320710ece97b0bc2abd126c2) Thanks [@ieuanign](https://github.com/ieuanign)! - `contracts.md` is deleted, and the half the orchestrator actually evaluates now lives in `SKILL.md`.

  With one implementation left, the phase script **is** the specification. Roughly half of `contracts.md`
  documented what `phase-execute.js` already enforces mechanically and the orchestrator never branched
  on any of it; that half is in `docs/dev-loop-internals.md` for a human. Each rule the script enforces
  is named in a short comment at the site that enforces it — the reasoning stays in the internals doc,
  where a maintainer reads it and no run loads it.

  What the orchestrator does evaluate became four tables in `SKILL.md`:

  - **touchpoint overlap → layer assignment** — the three outcomes, plus the repository's
    `Overlapping changes` declaration and where each value puts the line;
  - **the worktree invariant** — the five sub-lane states, plus push-succeeds-first and
    dirty-keeps-itself;
  - **the findings ledger** — the eight categories a conclusion and a pull request body surface;
  - **stack linking** — when it fires, how chains are derived, and what a gap in a chain means.

  The terminal-state table deliberately did **not** move: the phase script returns each sub-lane's
  `terminal` pre-applied, so the orchestrator obeys a value rather than re-deriving a table.

  The roster agents already carried their own return contracts, so nothing under `agents/` needed to
  change. `docs/adr/0008-append-only-invariant.md` records why the label clause sits inside the
  append-only invariant and why a per-criterion verdict never reaches the issue's checklist.

  `scripts/check.sh` had a hard dependency on `contracts.md` — it greps the review-loop ceiling out of
  its prose to compare against `REVIEW_CEILING`. That check now reads `docs/dev-loop-internals.md`, and
  still passes.

- [#152](https://github.com/ieuanign/skills/pull/152) [`cda48f7`](https://github.com/ieuanign/skills/commit/cda48f757b358ff12115deb4660a814cc8c166eb) Thanks [@ieuanign](https://github.com/ieuanign)! - Two pieces of specification move to the party that actually uses them.

  **The notifications specification is the notifier's.** The notifier already read `notifications.md`
  itself at runtime, so the orchestrator loading it too was a second payment for the same material — and
  worse, a derived copy, since every rule the orchestrator restated was already stated there. The
  orchestrator now keeps only the format of the three events it writes directly — lane start, plan
  comment, lane conclusion — stated inline at the boundaries that write them, including the message
  shape and the label-selecting question. `skillDir` is still passed, because the notifier needs both
  `notifications.md` and `notify.sh` by path; its justification now says which of them the notifier reads
  and the host does not.

  **The pull request body template is a repository profile key.** A repository's pull request format is
  that repository's fact, per ADR-0001's config boundary, so it joins the existing keys under the same
  ask-then-persist rule, asked once at the first Gate 2. This retires the single largest line in the
  skill: a 4,764-character sentence enumerating ten conditional sections, now a ten-row table of core
  elements that any template must carry.

  A repository with no profile still opens a pull request carrying every core element, in order — the
  template lets a repository match its house style and is never a precondition.

- [`ee71ff3`](https://github.com/ieuanign/skills/commit/ee71ff3f453fee83efc88bcb9b5b5a7cff724ee3) Thanks [@ieuanign](https://github.com/ieuanign)! - `SKILL.md` is compressed to the writing-for-agents standard, and the host load is measured rather than
  projected.

  Four levers over what the relocations left behind. **No-op and rationale removal** did most of it: the
  file argued with itself constantly, and an orchestrator does not need to be persuaded of a rule it is
  being given. **Positive phrasing** replaced prohibitions, since steering by prohibition makes the
  forbidden behaviour more available rather than less — with exactly three destructive operations keeping
  an explicit ban alongside the positive, because they are hard guardrails: removing or force-modifying
  the main worktree, passing `--force` to `git worktree remove`, and force-pushing. **Leading words**
  collapsed restatements into the terms `CONTEXT.md` already carries. And the **description** — loaded in
  every session on the machine, not only runs that invoke the skill — is now one line with one trigger
  per branch.

  The notifier's `model` and `effort` move into its own frontmatter and the dispatch site stops setting
  them: a second copy of a tier can only drift. The suite gate's stay at its dispatch site, since it has
  no agent definition by design and there is nowhere else they could live.

  `CONTEXT.md` gains four terms that were being used interchangeably: **discovery cost** (what a skill
  costs a session that never invokes it), **host load** (what the orchestrator carries for a run),
  **agent load** (what one dispatched subagent carries), and **run spend** (what a run actually consumes,
  measured after the fact).

  Measured host load — `wc -c` over every file the orchestrator loads — is **146,547 → 53,273 bytes**, a
  63.6% reduction, or roughly 36,700 → 13,400 tokens on the metric the baseline was taken on.

### Patch Changes

- [`b87cef7`](https://github.com/ieuanign/skills/commit/b87cef78250835705ce25b1e057231062f7feb45) Thanks [@ieuanign](https://github.com/ieuanign)! - The sixteen findings from the two-axis review of the compression stack are resolved, and the two that mattered most turn out to be one real documentation defect and one refuted regression.

  **The notifier's tier was the live risk, and it is fine.** Moving `model` and `effort` into `agents/notifier.md`'s frontmatter left the cheapest role in the pipeline resting on an untested claim — that an agent definition's frontmatter applies when the agent is dispatched from inside a workflow script rather than by the Agent tool. It does. The run's own workflow transcript records `notify:[#154](https://github.com/ieuanign/skills/issues/154)` at `claude-haiku-4-5-20251001` while every other roster dispatch in the same script ran at `claude-opus-5[1m]`, which is exactly the split the frontmatter names. `docs/dev-loop-verification.md` carries the table, because a tier nobody can see is a tier that drifts silently.

  **Two ADRs cited a file that no longer exists, in the present tense.** `0002` and `0003` were written when `contracts.md` existed and `/dev-loop` had two execution modes, and `0003` still invoked the "edit the contract first, then both implementations" rule this effort deleted. Their Status lines now say where each rule actually lives — the review ceiling in `docs/dev-loop-internals.md` against a `phase-execute.js` constant, the no-token-ceiling argument in ADR-0005, the ready predicate in the internals doc — and each carries a note recording that the decision below it stands unchanged while its homes moved. The decisions themselves are untouched: an ADR is a record, not a draft.

  **The measurement was narrower than its own definition.** [#130](https://github.com/ieuanign/skills/issues/130) asked for `wc -c` over every file the orchestrator loads; the figure covered the skill files only, while Act 0 also reads the repo profile under both run modes and `docs/agents/triage-labels.md` under `unattended`. Both are now counted and, because they sit unchanged on both sides of the comparison, they move the percentage without moving the saving: 62.9% on the skill files, 61.8% gated, 60.5% unattended, and ~23,100 tokens saved per run in every column.

  **One config home was undeclared four lines from the table that declares them.** `SKILL.md` tables where a value lives and then reads `.claude/rules/pr-separation.md` without ever having named it as a home. The table gains the row and the rule gains its one carve-out: a repository convention that binds every session whether or not this plugin is installed is not the pipeline's to store.

  The rest are duplication and record-keeping. `docs/dev-loop.md` stopped restating the config refusals normatively and keeps only the reasoning `SKILL.md` deliberately does not load; the ten-line namespace rationale duplicated across both phase scripts compresses to five, the full version already living in `docs/dev-loop-internals.md`; `CONTEXT.md`'s **Run spend** entry stops banning a word its own siblings use, and now bans it only as a bare synonym; the state-machine harness no longer reads as though the script it tests outranks it — the script governs the _prose_, and a failing scenario is the script's bug; and the four `docs/dev-loop*.md` files are linked from `README.md` instead of from nothing.

  **Three findings are recorded rather than fixed, because each is a child ticket disagreeing with its parent** — [#125](https://github.com/ieuanign/skills/issues/125)'s flat-bound ADR already existed as ADR-0002, [#129](https://github.com/ieuanign/skills/issues/129)'s first criterion is met in substance by the pointer [#121](https://github.com/ieuanign/skills/issues/121)'s own Destinations table asks for, and two defect fixes ship outside a scope line that admits no behaviour change, because leaving `SKILL.md` contradicting itself through a rewrite premised on it being the single normative source is the worse trade. `docs/dev-loop-verification.md` names all three.

  **What the suite still owes is now filed rather than implied.** The host load missed [#121](https://github.com/ieuanign/skills/issues/121)'s ~5,000-token target by 2.7×, and six of the ten scenarios never ran — including the gated run that [#128](https://github.com/ieuanign/skills/issues/128), [#130](https://github.com/ieuanign/skills/issues/130) and [#131](https://github.com/ieuanign/skills/issues/131) each require, which is the only thing that exercises Gate 2's rewritten arbitration and draft-offer branches. Those are [#158](https://github.com/ieuanign/skills/issues/158) and [#159](https://github.com/ieuanign/skills/issues/159), and the verification record says the suite is not green rather than implying it is.

- [`e115ff8`](https://github.com/ieuanign/skills/commit/e115ff8332b0a0fd8bafe97991bd4571a090a9ae) Thanks [@ieuanign](https://github.com/ieuanign)! - Three rules weakened by [#130](https://github.com/ieuanign/skills/issues/130)'s compression are restored, and two long-standing defects in `SKILL.md`
  are fixed.

  Every one of the 389 entries in the rule inventory is now ticked. The 223 destined for `SKILL.md` were
  checked against the pre-rewrite blob rather than against the inventory's own summary of it: 220 were
  present as written, and three had lost a clause with independent scope while the rule around it
  survived.

  - **`S-236`** — "work one Bash command does is yours" had become a two-item enumeration. ADR-0007
    cites the general form by name as the reason per-commit push may not spend an agent on `git push`,
    so the enumeration left the next unlisted cheap task unbound.
  - **`C-137`** — "and no profile key mirrors it" had gone from the overlap declaration, while the
    config-home rule still points a future implementer at the profile for exactly that per-repository
    value. Nothing forbade the derived copy ADR-0001 exists to prevent.
  - **`C-128`** — the layer-is-horizontal / stack-is-vertical distinction survived only in `CONTEXT.md`,
    which does not ship in the plugin, so a consumer lost it entirely.

  Two defects that predate this effort, found while verifying:

  - `SKILL.md` contradicted itself on the shape of `terminal`, describing it once as `{pr, push, reasons}`
    and once as `{pr, reasons}` with "It carries no push column". `terminalState()` returns no `push`
    key, so the first was wrong and is corrected.
  - The discovered-blocker comment was specified with `--body "<text>"`, which the same file's comment
    mechanism forbids in terms — agent-generated free text composed into a shell string. It now uses
    `--body-file -` like every other comment the pipeline writes.

- [#146](https://github.com/ieuanign/skills/pull/146) [`5c77211`](https://github.com/ieuanign/skills/commit/5c772113f34866b5c33e8db685564fff2bccdcc9) Thanks [@ieuanign](https://github.com/ieuanign)! - `docs/dev-loop-rule-inventory.md` records every normative statement in `/dev-loop`'s two large documents and assigns each exactly one destination in the structure that replaces them.

  This is the prefactor for the host-load compression. `SKILL.md` and `contracts.md` between them carry 389 statements that bind behaviour — conditions the orchestrator evaluates, bounds, routes, endings, prohibitions, invariants — plus the rationale written to stop a past decision being re-litigated. Moving them is only provably lossless if something says in advance where each one goes: without it nobody can tell a rule that was deliberately deleted from one that was quietly lost, because both look identical in a diff that also relocates three hundred others.

  Each entry carries enough of the original wording to stay recognisable after its source file changes, one destination drawn from the effort's own Destinations table, and the ticket that lands it. Later tickets tick entries; the final one verifies that every entry is ticked or explicitly marked dropped with a reason.

  Two things fall out of writing it down. **Twenty-two entries are deleted rather than moved**, and they cluster into exactly three groups — Mode A and its vocabulary (seventeen), `contracts.md`'s claims about its own normativity (four), and the orchestrator's second read of the notifications specification (one). Nothing that binds a run's behaviour is deleted outside the first group, which is one recorded decision rather than a scatter. And **ADR numbering is reserved rather than sequential**: `0004` is spoken for by the Mode A deletion, which lands after the rationale extraction, so the rationale ADRs take `0005`–`0008` and a reader who sees `0005` land first has somewhere to read why.

  No skill, agent or phase script is modified.

## 0.13.0

### Minor Changes

- [#117](https://github.com/ieuanign/skills/pull/117) [`ccc076c`](https://github.com/ieuanign/skills/commit/ccc076c22ddcba71d74c92a77c8f832393f3792a) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`: a sub-lane of a split issue that finished its own job cleanly now opens a **ready** pull request. Before this, it could not — `ready` was unreachable for any issue `pr-separation.md` split.

  **Two correct rules composed into a broken one.** The reviewer judges one sub-lane's commit range but was handed the whole issue's acceptance criteria, and recorded a criterion another sub-lane delivers as `partial` so that an early pull request would not read as a failure of work not yet due. The terminal-state table then drafts on any criterion that is `partial` or `not-met`. So every pull request of a split issue drafted, including the top of the chain — and the draft signal, which also carries open findings, a red suite and an ending mid-pipeline, stopped meaning anything.

  **Ownership is now a fact the plan states and the host applies.** On a plan holding two or more pull requests, the architect names on each pull request entry the acceptance criteria that pull request delivers — ordinals into the issue's checklist plus each criterion's first clause — in the same `Commit / PR breakdown` the host already parses for commits. The host reads them off and hands each reviewer only its own. Anything the plan left unlisted falls to the **last sub-lane in plan order**, which is what makes a single-pull-request plan own its whole checklist, makes a plan written before this change run unchanged, and stops a criterion the architect missed from going unjudged. Falls-to-last is the host's rather than the phase script's: a phase script sees one layer's sub-lanes with their commit lists already built, so it cannot identify the last sub-lane of a lane that spans layers.

  **The reviewer judges only what it was given**, against its own range, and an owned criterion it cannot find is `not-met` rather than `partial`. The `out of this range → partial` rule is deleted — not reworded — from `contracts.md`, the reviewer agent and the execute phase's prompt, because a reviewer never sees another sub-lane's criterion now. It still receives the issue body verbatim and whole: a checklist line rarely reads as its own specification, and the pipeline does not rewrite what a human wrote.

  **Nothing new to reason about.** The verdict vocabulary (`met | partial | not-met`), the reviewer's return schema and the ready predicate are unchanged. The predicate gained no filtering clause — it simply now sees only the criteria the sub-lane owns. A sub-lane owning none returns an empty list and is vacuously met, the path the no-issue-body case already takes. A single-pull-request plan, and an issue with no acceptance criteria, behave exactly as they do today.

  Corrected in passing: the findings ledger described criterion verdicts as informational, "nothing in the pipeline branches on it", while the terminal-state table has drafted pull requests on them all along. [ADR-0003](https://github.com/ieuanign/skills/blob/main/docs/adr/0003-criterion-ownership.md) carries the decision and its rejected alternatives.

- [#118](https://github.com/ieuanign/skills/pull/118) [`798bde3`](https://github.com/ieuanign/skills/commit/798bde3323f75e17e810103140faef43d862885e) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`: the last pull request of a chain now carries a **whole-issue roll-up** — every acceptance criterion of the issue, its verdict, and which sub-lane judged it — beneath its own criteria section.

  Scoping each reviewer to the criteria its sub-lane owns leaves every pull request body listing only its own slice, and the pipeline never ticks the issue's own checklist. So on a split issue nothing showed the issue's completeness in one place, on exactly the unattended runs where nobody watched. Whoever merges the end of a chain can now see whether the issue as a whole was delivered without opening every pull request under it.

  **No new cost and no new state.** The host assembles it from sub-lane records it is already carrying across layers, so no agent is dispatched and no stage is added to any loop. It is reporting only: it feeds no predicate and changes no terminal-state row. Every row stays decided per sub-lane from that sub-lane's own inputs, and a sibling's unmet criterion never drafts another sub-lane's pull request — the sub-lane that owns the gap has already drafted for it.

  Omitted on a lane with a single sub-lane, where it would repeat the section above it verbatim. Both execution modes compose it identically, the pull request body being the host's in both.

## 0.12.0

### Minor Changes

- [#110](https://github.com/ieuanign/skills/pull/110) [`0edbc67`](https://github.com/ieuanign/skills/commit/0edbc67789eb6870e9b7f0b465d3f560ba7ca35a) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s review loop stops abandoning lanes that are still converging.

  Its bound was a flat count, so it could not tell a loop that is stuck from one that is working. On the run that prompted this, three reviews produced three findings at three different lines, disjoint on every round, the third a regression created by the fix for the second — every cycle doing real work — and the bound fired anyway. The developer ran the next cycle by hand and it went green.

  **The loop takes the progress-sensitive shape the suite gate already had.** After a `CHANGES_REQUESTED` review the counter advances by one unless a previously unseen finding appeared, and a new finding resets it to 1. At the repository profile's **Fix cycles** value the loop stops — that key is now the **no-progress threshold** rather than a flat cap, default `2`, and `0` still spends no fix cycle at all.

  ```
  cycle 1: {A, B, C}   all unseen                    → count 1
  cycle 2: {A, B}      subset, nothing new           → count 2 → stop

  cycle 1: {A}                                       → count 1
  cycle 2: {B}         B unseen                      → reset to 1
  cycle 3: {C}         C unseen (regression from B)  → reset to 1
  cycle 4: {}          approved                      → done
  ```

  The first trace is the stuck case, and note it now stops **earlier** than the flat bound it replaces: the threshold catches a loop repeating itself, and a hard ceiling of **5 fix cycles** does the ordinary bounding. Both are checked before a cycle's writer is dispatched, so nothing is spent on a cycle that cannot run.

  **Finding identity** is the normalised file and defect clause, with the line number dropped as the volatile part — a fix shifts lines, and a shifted line is not a new defect. A round counts as no-progress only when _every_ finding in it matches a prior round's. It is deliberately conservative, because declaring sameness is what ends the loop early, and it is host arithmetic in plain code: no agent is dispatched to decide it and the reviewer's return contract is unchanged.

  **The escalation carries the trajectory.** An ending on either bound names which bound fired and states, per round, whether it brought previously-unseen findings or repeated prior ones — in the ending reason, in the findings ledger, and in the attempt log. That is what tells a reader whether one more cycle was worth running before they read a line of the diff.

  **Expect this to behave as a flat bound of 5 on most runs.** Independent reviewer invocations rarely word the same defect identically, so the threshold fires rarely. That is the design, recorded in [ADR-0002](docs/adr/0002-review-loop-progress-sensitive-bound.md) so nobody later "fixes" the counter for not advancing.

  **The per-commit implement loop is deliberately unchanged.** Its give-up clause instructs the writer of the final permitted attempt, and no earlier one, to commit abandoned work as evidence — which needs the last attempt known at dispatch time, and a progress-sensitive counter cannot supply that. `contracts.md` records the divergence so it is not tidied away.

  The contract was edited first and both execution modes in the same change. The ceiling is stated in the contract's prose and held as a phase-script constant, and `npm run check` compares them — the same drift check the cost-stage vocabulary already gets. Eight harness scenarios cover the motivating case, the stuck case, the ceiling, a threshold of `0`, a raised threshold, the trajectory, and that a re-confirmed dispute still ends a sub-lane immediately.

- [#112](https://github.com/ieuanign/skills/pull/112) [`09af8d9`](https://github.com/ieuanign/skills/commit/09af8d90df18942d2a1edc1af3594a3a9c057746) Thanks [@ieuanign](https://github.com/ieuanign)! - An unattended `/dev-loop` run now carries a **run handle** — the identifier that locates its own transcript.

  Endings already carried a resume command that re-derives everything from artifacts. That is correct, and it is not the same thing as being able to see what the reviewer actually said on cycle two: reconstructing that meant reading commit timestamps and inferring where one cycle ended and the next began. The evidence for the review-loop change in this same release had to be recovered exactly that way.

  The host reads the session identifier from its environment at intake and passes it into the phase scripts' arguments — the same class of fact as the skill directory and the agent namespace, both of which the host can see and a script cannot. It needs no new principle, only one more argument.

  **It is written in exactly two places.** The **ending comment on the issue**, by the notifier mid-lane and by the host for a lane that threw, where no notifier ever ran — which also closes a hole, because that lane was owed an ending comment nothing was writing. And the **pull request body** of an ended sub-lane, which is the only copy that outlives the run.

  **It is deliberately not in the message.** That is one line for triage from a phone; a handle in it would crowd out the reason, which is the thing the line exists to carry.

  **Where the environment shows no identifier the handle is omitted silently** — a missing line, never an error, never a question, and no lane's outcome changes.

  **It is a run handle and not a resume identifier**, and the distinction is load-bearing: an unattended conclusion removes an ended sub-lane's worktree, so the state a session resume would restore is the state the conclusion just deleted. `/dev-loop <n>` is unchanged and remains the resume mechanism.

### Patch Changes

- [#111](https://github.com/ieuanign/skills/pull/111) [`477fb4c`](https://github.com/ieuanign/skills/commit/477fb4c4d4adad175cc0bb1ccd69efba5334161c) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop` now actually asks for the two repository-profile keys Phase B needs.

  **Full-suite command** and **Fix cycles** were both documented as asked before a repository's first execution phase, and no step performed either ask. The obligation was asserted in passive voice in two places and implemented by none, so every repository has silently run on the defaults since the keys were introduced — including this one, whose profile carried one of the two only because somebody typed it by hand. That is why the bound which ended the motivating lane was never a number anyone chose.

  **Act 0 gains step 9, and it is the only place either is asked.** It skips entirely unless the run will reach Phase B, and skips any key the profile already carries — a persisted value is an answer, and `none` and `0` are answers like any other, so the ordinary run asks nothing and a repository is asked at most once ever. It is not a gate: it raises no question about the batch's work, so gate suppression does not touch it, and it sits at intake because that is the last point at which a human who typed `auto` is reliably still watching.

  The **Fix cycles** prompt describes the no-progress threshold it now is, not the flat cap it was — a higher answer buys tolerance for a repository whose reviews repeat themselves, not more cycles for one that is converging. Both prompts state the default that applies if declined, so a repository can decline and still run.

  The passive assertions that a value was "ask-then-persisted before this first runs" are replaced by references to the step that now does it, and the hard rule about one-time preconditions gains the general form: **every one of them belongs to a named step that performs it**, because an obligation carried only by a key's own description is one nothing does.

  This repository's own profile gains its **Fix cycles** answer.

- [#113](https://github.com/ieuanign/skills/pull/113) [`4f74466`](https://github.com/ieuanign/skills/commit/4f74466e09990d72d7c4424f54a48530549c32a7) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s unattended messages now have a stated format.

  The specification stated a content requirement — an ending says why in one line, so it can be triaged from a phone — and the skill stated the mechanism. Nothing stated the **shape**, so every message was composed freshly and drifted between runs.

  **Five state tokens partition across the three message events** already in the event table, so no message carries two axes at once. That partition is load-bearing rather than tidy: an ended sub-lane opens a _draft_ pull request, so a single enum spanning endings and pull-request states would force one token to say both.

  | Message    | Writer                       | Tokens           |
  | ---------- | ---------------------------- | ---------------- |
  | started    | host, at intake              | `start`          |
  | ending     | notifier, mid-lane           | `halt`, `failed` |
  | completion | host, after the phase script | `draft`, `ready` |

  The shape is the issue number, the state token, the reason where one exists, then the link — the pull request link where a pull request exists, the issue link otherwise:

  ```
  [#105](https://github.com/ieuanign/skills/issues/105) start: <issue link>
  [#105](https://github.com/ieuanign/skills/issues/105) halt: still CHANGES_REQUESTED after 2 fix cycles — 3 findings open
  <issue link>
  [#105](https://github.com/ieuanign/skills/issues/105) draft: 2 findings open, suite green
  <pr link>
  [#105](https://github.com/ieuanign/skills/issues/105) ready:
  <pr link>
  ```

  The reason is retained because triage from a phone is that line's whole purpose. A lane with one sub-lane — the common case — emits the single-line shape exactly; a lane with several emits one line per sub-lane under a shared header. No message carries the run handle, and the two ending tokens are the ending labels in lower case, so there is no second vocabulary to keep in step with `contracts.md`.

  The format is stated in `notifications.md` and nowhere else — the skill's mechanism section still states only the command for each event. The four closing tokens being exhaustive is what makes the existing one-closing-message-per-lane property readable by inspection: a `start` with none of them after it is a run that died.

- [#108](https://github.com/ieuanign/skills/pull/108) [`f209df8`](https://github.com/ieuanign/skills/commit/f209df8bc501d69b8cbefb658e29b347f972b800) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`'s execution state machine now has a test harness, tracked in the repository and run by `npm run check`. No behaviour changed: `contracts.md`, `notifications.md` and both phase scripts are untouched, and the harness passes against the implementation as it stands.

  **The seam already existed and was already used.** A phase script is not a module — the Workflow tool compiles it as the body of an async function over its own globals — so `node --check` is a silent no-op on one and only an `AsyncFunction` parses it. The check script has loaded them that way all along, construct-only, because running one dispatches agents. Handing that same constructor a **scripted fake `agent()`** runs the whole machine instead: every loop, every bound, every ending, for the price of a `node` process and no dispatches at all. It is the highest seam available, and no new one is introduced anywhere.

  **The shim is now one copy rather than two that were asked to match.** It moves to `scripts/lib/phase-script.mjs`, which the check script calls as a CLI and the harness imports as a function. Previously the check script carried it inline with a comment naming a gitignored harness it "must stay in step" with — an untracked file nothing could compare it against, and one a provisioned worktree never had.

  **Fifteen scenarios, two observables each**: the ordered labels the fake `agent()` was asked for, and the lane result — ending label, ending reason, terminal pull-request state, findings ledger. They cover the review loop reaching its bound with the findings open, the implement loop's two debug+fix attempts and its give-up clause landing on the final permitted one and no earlier, all four debugger routes, the suite gate's progress-sensitive rounds and its eight-round ceiling, the ending labels a bound and a reasoned refusal take against the ones a dead agent and an unusable return take, and terminal state computed per sub-lane so that one sub-lane's draft does not draft its sibling.

  Nothing asserts on an internal variable, a private helper, or prompt wording beyond an input a contract requires to be present — a test that breaks when a loop is refactored but its behaviour is unchanged is a bad test, and this file has to survive refactors of the file it tests.

- [#109](https://github.com/ieuanign/skills/pull/109) [`5e345a1`](https://github.com/ieuanign/skills/commit/5e345a15ce62f9d0c585ab7aa0c3e7a69cb9086a) Thanks [@ieuanign](https://github.com/ieuanign)! - A `/dev-loop` stage that returns nothing no longer produces an ending saying the agent "died".

  From where the pipeline sits that was an assertion it could not support. An agent skipped mid-run and an agent dead after the runner's own retries both resolve the call to nothing, and nothing is the whole of what the script sees — so a developer triaging from a phone read "died" and went looking for a crash that may never have happened. Every such ending now says the stage **returned nothing, and that it was skipped or died after the runner's retries**, which is the wording a lane whose result came back empty already carried. One condition, one voice.

  Seven sites: the writer on a plan commit, the debugger, the reviewer, a fix-cycle writer, the suite gate, the suite debugger, and a suite-fix writer — plus the architect's `DIED` summary in the planning phase, which said the same thing about the same observation.

  **The ending label is unchanged, and `contracts.md` now records why so it is not re-proposed.** A transient break keeps **FAILED**, because that label answers exactly one question — _is this worth retrying?_ — and a transport timeout is its clearest affirmative. No new label, no classification stage, and no agent dispatched to adjudicate a transport failure it could not reproduce. Calling it a halt would assert that something deliberately stopped, which is the one thing here known not to have happened.

  The contract was edited first and both execution modes in the same change. A harness scenario drives all seven stages and asserts, for each, that the ending carries the shared sentence and that nothing in it claims a death.

## 0.11.0

### Minor Changes

- [#95](https://github.com/ieuanign/skills/pull/95) [`06665cf`](https://github.com/ieuanign/skills/commit/06665cf34aa2681f05ea351f8d6f12b35b4ac6f3) Thanks [@ieuanign](https://github.com/ieuanign)! - `docs/agents/coding-standards.md` is retired. What replaces it is a rule for where a consuming repo's configuration lives at all, recorded as this repo's first ADR — and three consequences that follow from applying it.

  **The rule, in one question: would this still bind if the plugin were uninstalled?** Yes → `CLAUDE.md` and `.claude/rules/`. No, because it is meaningless without the plugin → `docs/agents/`. It is the same in every repo → the skill. It varies by machine → nowhere, and it gets probed at runtime. Two corollaries do the actual work: nothing under `docs/agents/` may restate a fact the repo states elsewhere, and no machine fact may enter a committed file. [ADR-0001](docs/adr/0001-config-boundary.md) carries the reasoning and the rejected alternatives.

  **The standards rubric was half a copy, and the copy is gone.** Its Hard rules section quoted `CLAUDE.md` verbatim with nothing to re-sync it, so the `reviewer` met the same rule twice at two bindingness levels — binding at priority 4 from `CLAUDE.md`, "always a judgement call" at priority 5 from the derived copy — and a drifted copy could silently contradict its own source. What survives is the half that exists nowhere else: which baseline smells this repo's patterns deliberately trip. That file is now `docs/agents/smell-overrides.md`, named for what it holds rather than what it was distilled from.

  **It is written from real rejections, never distilled in advance.** `/setup-ieuanign-skills` Part 1 no longer drafts anything at setup time; it records a finding the user brings back, and grills whether it has recurred and whether the deliberate thing is the pattern or the hunk. An override guessed from a `CLAUDE.md` is a suppression nobody justified — the old skill already told its own drafter to cut its guesses. **An absent file is now the correct state** of a repo where nothing has recurred, so `/code-review-mp`'s "run setup if this is missing" prompt is removed and the `reviewer` is told never to report it missing.

  **The stack convention became a binding rule rather than a profile key.** `gh stack rebase`, never `git rebase` plus a force-push: the stack exists on GitHub whether or not the plugin does, so by the uninstall test it belongs in `.claude/rules/`. The pipeline never needed a key for it either — `stack-link.sh` probes for the extension and `/dev-loop` never rebases anything.

  **`/setup-ieuanign-skills` gains Part 3**, which proposes the `.claude/rules/` set — PR separation, stacked-PR handling, comment and scratch conventions — and writes only what the user accepts. The rule bodies live in templates beside the skill, so nothing restates them. Where `gh-stack` is absent it prints one line and persists nothing, per the second corollary.

  **Overlapping changes are now the repository's call.** `.claude/rules/pr-separation.md` declares `additive` (the default, and today's behaviour), `strict`, or `parallel`, and Gate 1's classification defers to it — moving only the line between additive and same-region co-touch. A real dependency still stacks whatever the repo says, or the upper pull request does not build against its base. `contracts.md` is normative and was edited first; the classification stays single-version across both execution modes.

  **Two hooks, one file.** `pr-separation.md` also carries the order a change splits in and a changed-file limit, read through the architect's existing "per the repo's PR separation policy" deferral. The limit binds the plan and never the diff: by review time the only agent that could split a pull request no longer runs in that lane, so a diff-phrased limit would burn fix cycles and end a sub-lane over working, tested code.

  `README.md` gains [How to improve your `/dev-loop`](docs/improving-dev-loop.md), which is why each of these pays off rather than what each says — the text stays in the templates.

  **Out of scope, so it is not re-derived:** whether stacked-versus-flat is a developer choice. It is not. A real dependency and a multi-PR plan are facts about the work, and `/dev-loop` always stacks them.

## 0.10.0

### Minor Changes

- [#87](https://github.com/ieuanign/skills/pull/87) [`ea8bb41`](https://github.com/ieuanign/skills/commit/ea8bb414bf118861509ac6004b3866fee8d55a25) Thanks [@ieuanign](https://github.com/ieuanign)! - Roster: the architect, writer, debugger and reviewer returns now carry a budget that constrains their **form**, not their length. The notifier is untouched — its return is three fixed lines and one optional sentence, with no prose to budget.

  Each of those four ended its contract with an open-ended instruction — `code-writer` said "Then bullets:", `debugger` said "Then prose:", `reviewer` said "Then `NOTES:`". Only the architect gave a count. A model handed "then prose" with no budget writes to the length the task feels to deserve, which is always long. Unattended that prose is spent for nothing: the orchestrator routes on the machine-readable leading lines and the bullets, and no human is there to skim past the rest.

  **A word or bullet cap is the wrong instrument.** It forces the model to choose which facts to sacrifice, and it reliably keeps the narrative and drops the specifics, because narrative reads as "the answer" and specifics read as "detail". The instrument used instead is the one already proven in this repo — the reviewer's finding line, whose slots leave nowhere to put filler and which nobody ever had to cap. Bullets fill slots: `<what> — <where: file:line, path, or command> — <so what: the consequence, or the next action it enables>`. A bullet missing `where` is an unevidenced claim; one missing `so what` is something nobody can act on.

  **The compression direction is stated explicitly, and that clause is what keeps this from degrading into meaning loss.** Terse instructions cause models to compress by _summarising_ — abstracting specifics into smooth sentences. So the budget names which way to cut: delete sentences, never facts; keep paths, line numbers, shas, exact commands, error strings, counts and names verbatim; cut the prose around them. The filler ban names concrete patterns rather than saying "be concise" — preamble, restating the input, narrating the order you worked in, what went well, and any closing summary. The test is not length: if the orchestrator's next action is identical with and without a sentence, it is not information.

  Two agents take a variant. The **debugger**'s return ends in an evidence chain that is genuinely sequential and does not decompose into slots — it keeps prose and is governed by the cut test alone, with the steps that establish the mechanism named as payload so the filler ban never eats them. The **architect** keeps its existing 3–5 bullet summary and gains the compression direction and the filler ban; the count is framed as a shape rather than a limit, so it never reads as a licence to drop a fact, and open questions are exempt from compression entirely.

  No machine-readable leading line changes. `contracts.md` is untouched by design: the keys are the contract, and this governs only the prose after them.

- [#91](https://github.com/ieuanign/skills/pull/91) [`9c03116`](https://github.com/ieuanign/skills/commit/9c0311616826cefa8732ee0fce9e1c0ca9e3f03b) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`: Gate 2's worktree removal now names the gitignored artifacts it destroys before destroying them, and the architect no longer plans work that expects one to survive.

  Removing a lane's worktree takes its gitignored files with it. The dirty-work guard does not cover them — `git worktree remove` without `--force` refuses on tracked modifications and untracked non-ignored files, deletes ignored ones without a word, and `git status --porcelain`, the signal every refusal path reads, does not list them either. So a lane could be instructed to produce an artifact at a path the pipeline was about to delete, be graded on it, and report clean. Observed for real: a lane's plan named a gitignored scratch directory in its File touchpoints and required runnable checks there; the reviewer ran and passed them, Gate 2 pushed, opened the PR and removed the worktree, and the checks then existed on no machine.

  **The destruction stays, and it is the intended behaviour rather than an oversight.** A lane's gitignored output — scratch checks, generated fixtures, captured logs, coverage — is working material, and cleaning it up once the branch is pushed is a reason to remove the worktree rather than a cost of doing so. The alternatives were weighed and rejected in `contracts.md` so they are not re-derived: keeping the worktree strands one per lane that writes anything, and cleanup mode removes none of them; copying the files back writes a lane's throwaway output into the main checkout, where nothing ever reaps it.

  **What changes is that the loss is announced, in two places.** Before removing, the conclusion reports every File touchpoint the plan named that `git check-ignore` calls ignored and that exists in the worktree, as paths going with the removal — and the same list becomes a **Local-only artifacts** section in the pull request body. Both, because they reach different people: an unattended run has nobody reading the first, and the worktree it describes is gone moments later, so the pull request is the only copy that outlives the run. The list is targeted and never `--ignored=matching`, whose every line would be the dependencies and copied-in config that provisioning put there on purpose. Nothing is copied out and nothing is kept, so the durable-artifact rule follows from the report rather than from a mechanism: a path that must outlive its sub-lane is committed, which is what makes it survive and also what takes it off this list.

  **The architect applies the same rule in advance.** Its File touchpoints section now says that a gitignored path is working material that does not outlive the worktree it is written in — name it if the work touches it, since the conclusion reads that section to say what the removal destroys, but never write a plan that expects it to still be there. That closes the upstream cause: the pipeline can no longer require a file at a path it is about to delete. The architect checks with the same child-probe form [#46](https://github.com/ieuanign/skills/issues/46) fixed in Act 0, and for the same reason sharpened: a touchpoint marked **create** does not exist at plan time, so asking about the bare directory is guaranteed to answer "not ignored" exactly when it matters.

- [#91](https://github.com/ieuanign/skills/pull/91) [`27d4c5f`](https://github.com/ieuanign/skills/commit/27d4c5fb952a12aeeba0b8624ed3eb7df9d1ee5e) Thanks [@ieuanign](https://github.com/ieuanign)! - `/setup-ieuanign-skills` now seeds the workflow label vocabulary an unattended run needs, alongside the coding-standards rubric it already wrote.

  `/dev-loop auto` resolves three label **roles** — in-progress, awaiting-human, failed — through the consuming repository's `docs/agents/triage-labels.md`, and skips silently for any role that file gives no string for. In a freshly installed repository it gives none, so an unattended run wrote no labels at all. [#7](https://github.com/ieuanign/skills/issues/7) closed the discoverability half by documenting the manual steps in `README.md`; this closes the convenience half by making them one command.

  **It belongs here because this is the only setup skill this plugin owns**, and because the file dev-loop resolves its roles through is frequently absent entirely: `setup-matt-pocock-skills` writes it, and per that skill only when Matt's `triage` skill is installed. So this part assumes neither ran — it creates `docs/agents/triage-labels.md` when absent, with the `# Triage Labels` heading and preamble that skill establishes and no triage table of its own, leaving room for that skill to add one above later.

  **The Workflow roles section is appended, and an existing triage table is never touched.** The two families are different kinds of label and the separation is the point: a triage label is a human classifying an issue before anyone works it, a workflow label is a run reporting where it got to. Folding them into one table invites someone to hand-apply in-progress, which is a live claim marker a separate orchestration system reads. A `### Triage labels` entry is added to the `## Agent skills` block in the shape `setup-matt-pocock-skills` establishes — updated in place when present, never duplicated — and an absent block is left alone with a pointer at that skill, the same posture Part 1 already takes.

  **The roles are fixed and the strings are the user's**, agreed before anything is written; a role left with no string is a real answer and stays skipped silently. **Label creation is offered, never run unprompted** — the exact `gh label create` lines for the strings the tracker does not already have, run only on an explicit yes, because creating a label mutates the user's repository. A tracker that is not GitHub gets the role names and a note to create the equivalents itself, and no `gh` command at all.

  Nothing about _when_ a role is applied is restated: `notifications.md` is cited as the source, in the skill and in the file it writes. The skill folder gains `workflow-labels-template.md` as the section's skeleton, matching how `coding-standards-template.md` already works, and `SKILL.md` is reorganised into two independent parts so either can run alone. `README.md`'s manual steps now point at the skill as the shortcut and stay correct for anyone doing it by hand.

  **Out of scope, so it is not re-derived:** the messaging channel's two environment variables. They are per-machine, not per-repository, and this skill configures a repository; `README.md` documents them and that is the right home.

### Patch Changes

- [#91](https://github.com/ieuanign/skills/pull/91) [`e269ee3`](https://github.com/ieuanign/skills/commit/e269ee37cd1c3cd5f3208124554ff9d149b4a33a) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`: Act 0's two gitignore preconditions no longer report a correctly-configured repo as unconfigured, and no longer append a `.gitignore` line the file already carries.

  Both checks probed the directory itself — `git check-ignore -q .claude/worktrees`. A gitignore pattern with a trailing slash matches directories only, and `git check-ignore` cannot classify a bare path as a directory unless that directory exists on disk. `.claude/worktrees/` does not exist before the first lane is provisioned, which is exactly when Act 0 runs. So the check reported "not ignored" for a path that is ignored, and the remedy fired on a repo that needed nothing: every fresh clone that had not yet run a lane gained another `.claude/worktrees/` line, and the run reported a fix the user did not need. The `.scratch` check had the same shape and misfired in any repo whose entry is written `.scratch/` rather than `.scratch`.

  **Both now probe a path underneath the directory** — `git check-ignore -q .claude/worktrees/probe`. Everything under an ignored directory is ignored, so the child answers the same question without needing the classification that was failing, and the probe path need not exist. Verified against every form the entry can take: `.scratch`, `.scratch/` and `/.scratch/` all report ignored with the directory absent from disk, and a repo that ignores neither still reports "not ignored" for the child, so a genuinely unignored path is still detected and still remedied.

  **Neither remedy appends a line `.gitignore` already carries.** Appending is idempotent in effect and not on disk, so this is the guard against a check that misfires for some reason nobody has thought of yet growing the file by one line per run — belt and braces behind the probe rather than a second fix for the same bug.

- [#93](https://github.com/ieuanign/skills/pull/93) [`fdb35e8`](https://github.com/ieuanign/skills/commit/fdb35e85a7871328e885b5dad6413b014ddde93d) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop` Mode W now resolves its roster agents against the registry namespace the host discovers, instead of naming them with bare literals that only ever worked for a maintainer.

  The same agent definition is registered under two different names depending on how it arrived: bare — `code-writer` — when it is linked into a repository's own `.claude/agents/`, and namespaced `<plugin>:<name>` — `ieuanign-skills:code-writer` — when the plugin is installed. `/plugin install` is the supported install path, so the namespaced form is the ordinary one and the bare form is the maintainer's, which is exactly backwards from what the phase scripts assumed. Both carried bare literals — `phase-plan.js` for the architect, `phase-execute.js` for the writer, reviewer, debugger and notifier — so **every dispatch in an installed plugin died on an unresolvable agent type**: Phase A returned DIED for every lane and Phase B never got a lane past its first commit.

  **The namespace is discovered, never derived.** Act 0 reads it off the host's own agent roster — find `code-writer` among the available types, take the prefix or the empty string — at the one place the run mode and the execution mode are already settled, and carries that single value to both phase scripts in their args. The roster is the registry's own answer, so nothing infers it from a path, a package name or a manifest, and renaming the plugin or the marketplace needs no edit. A trailing colon is tolerated on the way in, because writing one is a plausible reading of "namespace" and the failure it would otherwise cause is total rather than partial.

  **Mode A needed no change and got none.** Its host dispatches by the name its own roster lists, which is already correct; only a workflow script is blind to the registry. This is the same class of fact as `skillDir`, which the host already passes for the same reason, and contracts.md's Roles section now states the rule normatively — the Agent column names each role's _definition_, not the string that dispatches it.

  **`npm run check` gained a structural guard**, because nothing in the suite could see this: the syntax check compiles a bare literal happily, and no check runs a phase script, since running one dispatches agents. An agent type in a phase script must now come from the script's `roleAgent()` resolver and never from a quoted string — verified red against the pre-fix files, where it catches all six sites.

## 0.9.0

### Minor Changes

- [`075772a`](https://github.com/ieuanign/skills/commit/075772ab346c98cd6d3606fe6ec5d97aeb44de73) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: a stacked batch now ends with a real stack on GitHub, not a sentence in a pull request body.

  The pipeline already sequenced dependent work — it chained the bases, it wrote "Stacked on #\<A\>'s PR" into the body — but GitHub was never told those pull requests form a chain. So a reviewer reconstructed the ordering from base branches, nothing kept the chain rebased, and the ordering was prose rather than data.

  Gate 2 gains a fifth step. Once the batch's last layer has pushed and opened its pull requests, the host walks the base relation, collects each maximal chain, and hands that chain's PR **numbers** — bottom to top — to a new bundled `stack-link.sh`. A reviewer gets a real stack in the GitHub UI, each pull request showing only its own layer's diff, plus the tool's own rebase, view and merge commands over the chain.

  The link is purely additive and fires after the pull requests already exist, so `Closes #<n>`, the plan's summary bullets, the findings ledger and every draft-versus-ready decision survive it untouched. Three refusals are what keep it that way, and each is enforced in the script rather than asserted in prose:

  - **numbers, never branch names** — given a branch the tool pushes it and opens a pull request of its own, overwriting what the run just authored, so a non-numeric argument is refused before any call is made;
  - **never the ready-for-review flag** — draft-versus-ready is the terminal-state table's, decided per sub-lane, and a batch-wide flag here would override every one of those from the wrong place;
  - **`link` and nothing else** — `init`, `add` and `submit` all keep tracking state under the common git directory every linked worktree shares, so concurrent lanes would race over the same files. `link` writes none, which is also what lets it run while lane worktrees still hold those branches checked out.

  **A machine without the extension behaves exactly as it does today.** The script probes for it, exits having called nothing, and the batch keeps its branch-name base chaining and its stacked note. No gate checks for the extension, no precondition asks about it, and no run fails or prompts for want of it — the skill stays copyable to any machine.

  A failed link is reported with the tool's own message and then left alone: every pull request is already open and untouched, and losing the stack never costs the run the work.

  Two correctness points the design needed and now states.

  **A batch is not necessarily one stack.** A layer holding two independent lanes with a third stacked on one of them is one chain of two and one chain of one, so the host links per chain rather than per batch — handing all three to one call would tell reviewers the independent lane is what the top layer builds on. A chain of one is not a stack, which is why an ordinary unstacked batch reaches the step and calls nothing.

  **A gap in a chain is shown, never closed up.** A sub-lane that ends with nothing ahead of its base opens no pull request, while the sub-lane above it is still based on its branch — so a naive walk would hand the link the two pull requests either side of the hole and stack the upper on the lower. The walk stops at a sub-lane with no pull request: the runs either side are separate chains, and the gap is reported naming the sub-lane that produced none. Whether such a layer should run at all is a separate, still-open question and nothing here decides it.

- [`8608647`](https://github.com/ieuanign/skills/commit/860864706166904815da7f5fb6a8bdd010eb25e2) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: two lanes editing the same lines are now sequenced, not declared dependent.

  Gate 1's touchpoint intersection sorted every overlap into two outcomes: an additive shared file, where both lanes append to a registry and stay parallel, and a real dependency, where B consumes what A creates and gets stacked on it. A third case exists in practice and had no home — two lanes editing the same _region_ of a file, which is not a dependency at all but still cannot run concurrently without a textual conflict. It lived in a footnote a human had to remember.

  It is now one of three outcomes the host applies:

  - **additive co-touch** → stay in the same layer, note it, accept the trivial rebase
  - **same-region co-touch** → the later lane drops to the next layer, based on the branch below, with **no dependency claimed**
  - **real dependency** → B is stacked on A, and the discovered-blocker comment is posted to B's issue

  The last two produce the same branch shape and differ only in what they assert. That is the whole point: only a real dependency posts the comment, and only a real dependency asks the human anything. Collapsing same-region into dependency would tell a reviewer that B builds on A when it does not, and leave a permanent, wrong comment on B's issue; collapsing it into additive would send two lanes at the same lines concurrently and hand someone an avoidable conflict.

  This matters more now that a stack is a real object on GitHub rather than a sentence in a body — the claim gets published.

  The classification stays the host's own work in plain reading, and the contract now says why no agent can take it: one architect runs per issue, in parallel, and none can see another lane's plan, so the intersection is inherently cross-lane. It is not a cost decision that a better agent could revisit.

  Sequencing is what _avoids_ the conflict rather than deferring it — the later lane branches from the earlier one, so its writer opens the file with the earlier edit already in it. A next layer based on the trunk instead would hit the same conflict one layer later.

- [#83](https://github.com/ieuanign/skills/pull/83) [`1ebab7a`](https://github.com/ieuanign/skills/commit/1ebab7a03a5eb638b725bda90cf7631087099c5b) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: an unattended run now stacks the way a supervised one does, with nobody there to be asked.

  This is smaller than it sounds, because the supervised path never asked a human to _classify_ an overlap. The host does the intersection and the classification itself, in plain reading, with no agent and no prompt; the human is handed only the **remedy**, and only in the dependency case, choosing between stacking B on A — already marked recommended — and deferring B out of the batch.

  So the unattended path needs no new judgement stage and no extra agent. It runs the identical intersection, applies the identical three outcomes, and takes the recommended remedy. Previously the suppression table answered that question with _defer it out of the batch_, deferred to a spec that did not exist yet; it now answers **stack B on A**.

  **Defer drops out, and the contract says why rather than leaving it implied.** It is a human's "not this batch" — a scheduling judgement made from context the pipeline does not hold, about work someone wants to review this afternoon. Unattended there is nobody whose afternoon it is, and taking it would silently return less work than was asked for.

  The discovered-blocker comment was already a machine action and carries over unchanged, so the reason a lane was stacked is still recorded on the issue. The same-region outcome still posts nothing, exactly as under supervision. At the end, the unattended conclusion links the batch's pull requests through the same bundled script with the same absent-extension fallback — that step asks nothing, so gate suppression never touches it and it has no row in the suppression table.

  **Two costs are accepted and recorded rather than engineered around**, each with the failure it produces named, so neither is later mistaken for an oversight:

  - A **misclassification is unattended**: a real dependency read as additive puts both lanes in the same layer, and B's worktree never contains A's code. That surfaces as a red suite gate or a failed writer in B's lane — an attributable, bounded failure the existing debugger path already handles, not a silent bad merge.
  - A **same-region co-touch read as additive still conflicts when someone merges**. The run's job ends at the pull request, so that conflict lands on the human doing the merge, exactly where it lands today.

### Patch Changes

- [#80](https://github.com/ieuanign/skills/pull/80) [`fb28265`](https://github.com/ieuanign/skills/commit/fb282657db5c2175a1f52c6f062d34020eed2d4d) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: the pipeline gains a word for the chain, and stops using one word for two shapes.

  It said **wave** for a set of lanes that run concurrently and had nothing at all for a chain of branches each based on the one below. Those are different shapes — a wave holding three independent lanes is not a chain of anything — so every sentence about ordering was ambiguous, and none of it lined up with the vocabulary a developer meets in `gh stack --help`.

  The horizontal thing is now a **layer** and the vertical thing a **stack**, with a **trunk** at the bottom and a **top**. The rename is exhaustive across the skill, the contract and the phase scripts, and `CONTEXT.md` gains both terms — it defined neither before, so these are additions rather than rewrites.

  Renaming wave → _stack_ was the original proposal and would have been wrong: it turns "wave 2 runs after wave 1" into "stack 2 runs after stack 1", which asserts the opposite of the truth. Those are two layers of one stack.

  Nothing behaves differently. The layer rule reads exactly as the wave rule did — anything based on the trunk runs in layer 1, anything based on a branch that receives its commits in layer N runs in layer N+1.

- [#86](https://github.com/ieuanign/skills/pull/86) [`6224482`](https://github.com/ieuanign/skills/commit/622448232798cfad44b48555e70418b463e7b882) Thanks [@ieuanign](https://github.com/ieuanign)! - `npm run check` now verifies the shell scripts, including the two the pipeline executes.

  The repo's whole verification surface checked the plugin manifest, the phase scripts, the cost-stage vocabulary and version sync — and no shell script at all, though there are six. Two of them the pipeline invokes **by path at runtime**: `notify.sh` for every message under an unattended run, and `stack-link.sh` for Gate 2's stack linking. A syntax error in either was discovered when a lane tried to run it, mid-run, with no shell available to diagnose it. The phase scripts have had exactly this protection all along.

  Two checks, in the shape the file already uses:

  - **Syntax** — `bash -n` over every tracked `*.sh`.
  - **Executable bit** — every `*.sh` under `skills/` must be recorded `100755` in git's index. The skill runs these by path, so one committed `644` is unrunnable while `bash -n` still passes. The index is the authority rather than the working tree, because that is what a consumer's install checks out and a local `chmod` that was never staged is precisely the case worth catching.

  `shellcheck` is deliberately **not** adopted. It is a hard dependency nobody here has, and its findings on the six existing scripts are unverified — adding a check whose result has never been seen could only turn this suite red for a contributor who happens to have the tool. This is the **Full-suite command** `/dev-loop`'s suite gate runs, and `contracts.md` is explicit that a red result meaning nothing is worse than no result. It is worth proposing separately, once the existing scripts are known clean.

## 0.8.0

### Minor Changes

- [#75](https://github.com/ieuanign/skills/pull/75) [`61eaa61`](https://github.com/ieuanign/skills/commit/61eaa6101d1361683232742893d7ee74d8086f74) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: a per-lane cost log, replacing the token ceiling that was dropped.

  The whole point of this pipeline is that it is cheap enough to run on every issue, and until now there was no way to tell whether any given run was. A baseline existed — 63 completed supervised lanes, a median lane cost and a per-stage split — but it came from a one-off analysis script rather than from anything the pipeline does, so every change was argued against a number nobody could reproduce from a run, and a regression would have stayed invisible until someone re-ran the analysis by hand.

  **Every agent both phase scripts dispatch now leads its prompt with `[dev-loop lane=<issue> stage=<stage>]`** ([#28](https://github.com/ieuanign/skills/issues/28)), so an agent's own transcript identifies it without anyone pattern-matching prose. The inferences it replaces read wording that exists to instruct an agent rather than to identify it, and any prompt edit silently broke them; planning had it worse still, running before a plan file exists and so carrying no plan path to infer a lane from — while being roughly three tenths of a lane's cost. The stage vocabulary is one named list per script, in the baseline's own words: plan, write, review, suite, notify. A recovery is charged to the stage that needed it, so a debugger on a red suite is suite cost. The marker is inert — nothing returns it and no parsing depends on it.

  **`cost-report.mjs` reads those transcripts and prints what a lane cost and which stage spent it** ([#30](https://github.com/ieuanign/skills/issues/30)):

  ```
  [#28](https://github.com/ieuanign/skills/issues/28)
  Cost: 641K excluding cache reads (target 608K, +5%)
    write 44% · plan 29% · review 27% · suite 0.4%
  ```

  The metric is input plus cache creation plus output, excluding cache reads — the baseline's metric, and the comparison is meaningless against any other. The split is the point rather than a garnish: a bare total says a lane was expensive, the split says which dial to turn. A lane with no records reports that it was **not measured**, never a total of zero, which would read as free. The target is a constant in the script; it prints a percentage and gates nothing.

  **An unattended run leaves one log per lane under `.scratch/dev-loop-cost/<issue>.txt`** ([#31](https://github.com/ieuanign/skills/issues/31)), written after the last wave from every transcript directory the run captured — the host is the only part of the pipeline holding a shell, a workflow script having no filesystem access. One file per lane so a parallel batch does not interleave; that directory is already gitignored, so nothing accumulates in version control. Written for **every** lane, whatever its ending, because improvement data collected only on the clean path hides exactly the lanes worth looking at. Nothing goes to the issue thread or the PR body, a supervised run writes none, and a failure to produce a log changes no lane's ending and no run's conclusion.

  **Nothing halts on tokens, and `contracts.md` now says so as a standing rule.** The ceiling this replaces could not work: the runner's budget total is unset unless a human typed a budget directive, so it silently never fired under exactly the unattended run it was meant to guard; its spend figure is turn-wide and shared across the host and every lane, while the measured baseline is per-lane; and it counts output tokens, which is not the baseline's metric. It was also unnecessary — a lane is already bounded in agent invocations from five directions, and the most expensive lane in the measured set was not stuck but thirteen commits of genuine work against a median of three. A token ceiling would not have caught a runaway; it would have refused a big issue.

## 0.7.0

### Minor Changes

- [#72](https://github.com/ieuanign/skills/pull/72) [`ca77c76`](https://github.com/ieuanign/skills/commit/ca77c76eb8a4dc3b170937910bdd41ff240e351e) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: a lane that throws comes back attributed instead of vanishing.

  A lane that died from a terminal API error left no trace at all. The workflow runner resolves a thrown thunk to nothing and both phase scripts filtered their results for truthiness, so the lane disappeared from the returned array entirely — no entry, no issue number, no reason, no record of which issue was lost. Supervised mode survives this because a human counts lanes at Gate 2; unattended there is nothing to count against.

  Each per-lane closure is now wrapped once. A throw is caught and converted into an ending of the shape the lane would have produced itself: the issue number, the **FAILED** category, and a reason built from the error message plus the stack trace where one exists. A genuinely dead agent frequently throws neither, so the wording says so rather than promising a trace that will be empty.

  The crashed lane's partial sub-results come back with it, **attempt log included** — the record most worth keeping from a lane that crashed mid-recovery. Each unfinished sub-lane takes the same ending and is run through the terminal-state table, so the host meets a complete row at Gate 2 rather than a record with no `terminal` it cannot dispose of. Per the terminal-category split the label decides nothing: a crashed lane with commits on its branch pushes and opens a draft pull request like any other ending.

  **Neither phase script can drop a requested issue any more.** Both final filters became maps that attribute a null, which — now that the thunks cannot throw — can only be the runner itself dropping a lane, and is exactly as unattributable as the throw used to be. A throw in the planning phase's per-issue thunk returns the same `DIED` entry a dead architect already produced.

  The attribution is **mode-neutral**: the catch, the category and the reason are identical under `gated` and `unattended`, because a lane vanishing is a bug in the gated path too — there it shows up as a lane silently missing from the Gate 2 report.

  The wrapper is also the single point later work hooks an ending-time dispatch into. The lane body has seventeen ending sites, and threading anything through each of them is how two writers drift apart.

- [#72](https://github.com/ieuanign/skills/pull/72) [`ca77c76`](https://github.com/ieuanign/skills/commit/ca77c76eb8a4dc3b170937910bdd41ff240e351e) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: an optional messaging channel, as a bundled script reading its payload on standard input.

  Notification messages interpolate agent-generated free text — halt reasons, diagnoses, stack traces — which carries backticks, dollar signs, quotes and newlines. Composing a shell string around that fails silently on exactly the message that matters most, because the worst failures produce the ugliest text. `notify.sh` ships with the skill in the shape that closes that at its root: the payload arrives on standard input and is handed straight to the HTTP client to URL-encode, so it never enters a shell string and there is deliberately no variable holding it anywhere in the script.

  **Silent unless configured.** With either of its two environment variables missing it says nothing and exits successfully, which is what makes the channel genuinely optional at zero cost — no profile key, no ask-then-persist question, no intake precondition, and no error on every lane for a developer who never set it up. It drains its input before exiting, so a caller piping into an unconfigured channel never takes a broken pipe. A send that fails still exits 0: messaging is best-effort by specification, and no notification failure may change a lane's outcome.

  Rejected, so it is not re-derived: a protocol server. Payload safety was the one real argument for a typed integration and standard input closes it several rungs lower, while a server costs a runtime process, a dependency absent from this package, and a registration living outside the skill — the machine-precondition coupling this pipeline has deliberately been removing.

- [#72](https://github.com/ieuanign/skills/pull/72) [`ca77c76`](https://github.com/ieuanign/skills/commit/ca77c76eb8a4dc3b170937910bdd41ff240e351e) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: an unattended run now says what it is doing, at its start and at its end.

  `/dev-loop auto`'s human touchpoints were its two gates, and unattended mode removes both by definition without putting anything in their place. A developer who started a batch and walked away learned that a lane halted only by opening GitHub, and a batch could finish partly halted and partly shipped at a time they did not choose. Both host boundaries are now written up.

  **Lane start.** Act 0's final step adds the in-progress label and sends a started message, per lane. Its position _is_ the guarantee rather than a comment about one — Act 1 is the first agent dispatch, so both writes land before a single token is spent and a session that dies during planning still leaves the marker on the issue. It fires only for lanes that survived intake, so an issue this run dropped or refused is never marked as being worked on. After planning, the architect's summary bullets and open questions are commented on the issue — never the plan file, which survives on disk at tens of kilobytes and which no agent ever reads the comment version of.

  **Lane conclusion.** Gate 2 gains a fourth step, per lane and at the lane's last wave. Every lane loses its in-progress label without exception; then one rule decides what replaces it, from flags the phase-script result already carries. A lane whose closure **threw** takes the failed role — the case that previously left no trace at all. A lane the **notifier already labelled** is left standing, because a second verdict over the first is how two writers come to disagree in public. A **draft** with neither takes awaiting-human. A **ready** pull request takes nothing.

  **Exactly one closing message per lane**, unconditional, carrying each pull request's link and its ready-or-draft state. Unconditional is the point: paired with the started message it is the run's dead-session signal, so a start with no close plus a stale in-progress label reads as a dead run by inspection.

  The mode guard is **one line**, next to gate suppression. Each boundary is marked `⟨notify⟩` and states only _what_ to run, never _whether_ — three sites each testing the mode is three places for the guard to drift. A shared mechanism section says how a host write is made and nothing about what it says: free text goes in on standard input at every boundary, and label **roles** resolve to strings through the consuming repository's own triage-label documentation, resolved once at Act 0. No label string appears anywhere in the skill, and a role that repository has no string for is skipped silently — seeding labels is its setup work.

  This also closes a gap in the specification. It assumed every draft came from an ending, but a clean sub-lane drafts on an unmet acceptance criterion **alone**, and no notifier ever runs for that one — so without the amendment that draft would reach a human wearing no label at all. `notifications.md` now names the two drafts with no ending behind them and gives both to the host.

  The session-stopped class — a rate limit, a closed terminal, a sleeping machine — is named as uncoverable rather than quietly ignored: no code runs, so only what already reached GitHub survives. A watchdog stays out of scope; the human typed the command and can see their own terminal.

  Nothing here fires under `gated`, whose human touchpoints are its two gates.

- [#72](https://github.com/ieuanign/skills/pull/72) [`ca77c76`](https://github.com/ieuanign/skills/commit/ca77c76eb8a4dc3b170937910bdd41ff240e351e) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: a **notifier** joins the roster, writing a lane's ending from inside the running phase script.

  The host is blind while a phase script runs — a workflow script has no shell — so a lane that ended mid-script had no writer able to tell anyone. A run of several lanes can have one end at minute three while the rest run for another forty, and the developer should learn about it at minute three rather than when the wave returns.

  The notifier is the fifth roster agent, at the cheapest model and the lowest effort: it exists to run two or three commands in a context the host cannot reach, not to reason. Per ending it swaps the issue's label, comments the ending with its stack trace where one exists, and sends the one-line message. Its definition points at `notifications.md` for every rule it implements and restates none of them; what it adds is _how_ to execute safely — free text goes in on standard input (`--body-file -`, a quoted heredoc, `printf | notify.sh`) and never into a composed shell string.

  It is dispatched **once per lane at the crash wrapper**, not once per ending site: the label is per issue, so a lane with two ended sub-lanes still writes once, and the dispatch fires as that lane returns rather than when the wave does. The role is chosen by the script rather than the agent — `notifications.md` states the question that selects a role and `contracts.md` records that its two ending labels answer that same question, so **HALT** maps to awaiting-human and **FAILED** to failed. That keeps the mapping mechanical instead of a judgement made at the cheapest tier.

  **Neither write can change what the lane returned.** A notifier that dies, throws, or finds no label string for its role leaves the ending, the sub-results and the terminal state exactly as they were, and a dispatch that failed does not claim the label was written — the host relabels that lane instead. A lane that _threw_ is the host's too: a throw unwinds past the dispatch point, which is the latency the specification already accepts.

  Nothing fires under `gated`, where both gates already put every one of these outcomes in front of a human.

### Patch Changes

- [#72](https://github.com/ieuanign/skills/pull/72) [`11b3bd3`](https://github.com/ieuanign/skills/commit/11b3bd342c992c769a13a36bdf692bf995d6d8d6) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: the README says what an unattended run needs before it can report anything.

  Both of the reporting channels an unattended run uses are optional and **silent when absent** — which is what makes them cost nothing to skip, and also what made them impossible to discover. A developer who installed the plugin and ran `/dev-loop auto` got no labels and no messages, with nothing anywhere naming what to set up: the three workflow labels were mapped only in this repo's own `docs/agents/triage-labels.md`, which never installs into a consumer, and the two environment variables were named only in a comment inside `notify.sh`, a file nobody has reason to open.

  The README now carries both, with the commands: `gh label create` lines for the three labels, where to map roles to strings and that the names are yours to choose, and the two variables with what happens when each is missing. It also says plainly that neither applies to a supervised run.

  `notifications.md` gains the durability clause the rest of the file implied but never stated: **no notification failure changes the lane it is reporting.** A failed `gh` command, a role with no label string, a label string naming a label the tracker does not have, an unreachable channel — each is reported and let go, and the lane's ending, push, pull request and worktree are what they would have been anyway. A run whose reporting is broken still does the work.

## 0.6.0

### Minor Changes

- [#69](https://github.com/ieuanign/skills/pull/69) [`5ef38c1`](https://github.com/ieuanign/skills/commit/5ef38c1a0f7a7def6643ac117e32e4af77b5903a) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: one push per sub-lane, and a worktree removed only once its work reached the remote.

  The push cadence recorded as the standing default — the host pushes after each plan commit — was never implementable. The whole commit loop runs inside a single workflow call and a workflow script has no shell, so the host's first control point is that call returning; reaching it otherwise would mean changing the writer's contract, which never pushes, or spending an agent invocation on one git command, which the skill's hard rules forbid in terms. Nothing in the pipeline consumed an intermediate push either — the reviewer diffs local refs — so the only thing one could feed is a repository's own push-triggered CI, which gains nothing from running against a branch the pipeline is still committing to. `contracts.md` now records **why** it is dead, so it is not re-proposed.

  What replaces it is one rule: **a sub-lane's branch reaches the remote exactly once**, at the end of its wave — a sub-lane that concluded clean pushes immediately before its pull request is created, and one that ended performs that same single push. The push is guarded on the branch being ahead of its base, read from git rather than inferred from the commit list the writers reported, so a sub-lane that ended before it committed anything attempts nothing. It is **never a force-push, in either mode**: every push the pipeline makes is a fast-forward by construction, so forcing is never the fix, and there is no ceiling, ending or absent human that unlocks it. A rejected push stops that sub-lane's conclusion where it stands — no pull request, worktree kept, git's own message reported verbatim.

  The accepted cost is recorded rather than solved: this version is always one wave, so a three-issue batch holds the first-finished sub-lane's pull request until the slowest one ends.

  Underneath it was a hazard worth naming. The old rule kept an ended lane's worktree for review while pushing only on the approved path, so an ended lane could hold the only copy of its work on a local branch that never reached the remote. **One invariant replaces the two-case treatment:** a sub-lane's worktree is removed when, and only when, its work has reached the remote _and_ no human is expected to resume in it. Two rules make it safe, and neither is negotiable. **Push succeeds first, remove second** — after removal the remote branch is the only copy, so a push that did not succeed keeps the worktree. **A dirty worktree keeps itself** — `git worktree remove` without `--force` already refuses on tracked modifications or untracked non-ignored files, and that refusal _is_ the guard, which is why the pipeline never passes `--force` and can never talk its way past one.

  The invariant's second condition is what splits the modes: under `gated` a human is present and is expected to pick the branch up in that checkout, so an ended sub-lane keeps its worktree; under `unattended` nobody is there to resume, the condition is vacuous, and removal proceeds. This **reverses** the previous rule under `unattended` only. A held sub-lane falls out of the first condition rather than needing a rule of its own: it has pushed nothing, so removing it would destroy work that exists nowhere else. The main worktree is never a candidate under any condition.

  The skill's closing guarantee is restated, because the old one is no longer true: an `unattended` run ends with only the main worktree remaining unless a removal was refused or a push failed, and a `gated` run additionally keeps every worktree its human was offered and did not take.

- [#69](https://github.com/ieuanign/skills/pull/69) [`5ef38c1`](https://github.com/ieuanign/skills/commit/5ef38c1a0f7a7def6643ac117e32e4af77b5903a) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: `cleanup` lists the worktrees it cannot prove are done, instead of deleting them.

  Cleanup mode scanned every worktree and removed the ones whose branch was merged. That predicate was never the right one: a branch merges the moment its pull request lands, which says nothing about whether the run holding that checkout has finished with it — so cleanup could delete an active worktree out from under a batch still in flight, and the failure looked exactly like the scan working correctly.

  Now that every normal path removes its own worktree the moment its work reaches the remote, the scan is also unnecessary. Cleanup **removes no worktree at all**. It lists every one still standing with what can actually be observed about it — uncommitted or untracked work, meaning a removal that was refused; nothing on the remote, meaning a lane held at a gate or a session that died mid-run; or pushed with its pull request still open — and hands the human the removal command rather than running it for them. None of those states has an exact done-signal, and none of them distinguishes a live run's worktree from an abandoned one.

  Merged lanes' local branches and plan files are still reaped: those have an exact signal, and reaping them is why cleanup exists. Which signal, though, now says what it actually does. A repository that merges by **squash** or by **rebase** replays the work under new shas, so the branch's own commits are never ancestors of the default branch: `git branch --merged origin/<DEFAULT>` never lists it, and that arm of the done-check silently never fires. The merged-PR check is the load-bearing one and the git arm is the fallback, which is the opposite of how it read.

  Branch deletion states git's real rule rather than assuming one. `git branch -d` succeeds whenever the branch is merged into the default branch **or** still matches its upstream, so a pushed branch reaps cleanly under either merge style. It refuses one combination, which squash and rebase both produce: a merge that rewrote the commits, whose remote branch was then deleted — GitHub's default on merge. Only when `-d` refuses _and_ the merged check passed does cleanup re-run it as `git branch -D`; that check is the proof git can no longer see for itself, and without the fallback cleanup would reap nothing at all in either of the two commonest GitHub configurations. A branch a surviving worktree still holds cannot be deleted at all, and is listed alongside it.

  The report keeps **reaped** and **needs attention** apart, so the difference between what was cleaned up and what a human has to look at is visible rather than merged into one table. An empty second table is the good outcome.

- [#69](https://github.com/ieuanign/skills/pull/69) [`5ef38c1`](https://github.com/ieuanign/skills/commit/5ef38c1a0f7a7def6643ac117e32e4af77b5903a) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: a sub-lane's ending decides whether its pull request opens ready, draft, or not at all.

  Under supervision a human at Gate 2 decides what a sub-lane's ending means: they read the commit list, the findings ledger and the criterion verdicts, and arbitrate anything contested. Remove that human and nothing decided it — a sub-lane with open findings, a red suite or an unmet acceptance criterion would open exactly the pull request a clean one opens. One table in `contracts.md`'s **Lane conclusion** decides it instead, read under `unattended` only: under `gated` every one of these outcomes still goes in front of the human.

  **The ready predicate is one expression**: the sub-lane concluded clean, and its findings are resolved, and the suite passed or did not run, and every acceptance criterion is met. Anything else drafts. It is written as that four-way conjunction and deliberately not reduced to the shortest expression equivalent to it today — an ending already implies the middle two, so the reduction would be correct now and silently wrong after any change that let a red suite through without ending the sub-lane, with no line to have got wrong.

  A **partial** criterion drafts alongside a **not-met** one. Nobody watched the run, so "not demonstrably done" defaults to draft, exactly as the findings ledger and the suite gate already behave; a half-implemented criterion presenting as a ready pull request would reduce the signal to one line of ledger prose the merger may skim. An **ended** sub-lane is never ready whatever its ledger says, because the pipeline stopped before it could finish judging it.

  Work that exists stays reviewable: open findings, a red suite, or an ending mid-pipeline all open a **draft** rather than stranding the branch, and the body carries a **Why this is a draft** line naming which of the four triggers fired. Work that does not exist opens nothing — a narrow case now that the give-up path commits abandoned work as a `wip:` commit, leaving only the sub-lane whose writer stopped before changing a file.

  Every row is decided **per sub-lane**, from that sub-lane's own inputs: each is its own branch and its own pull request, so one sub-lane's draft never drafts another's. Mode W's per-sub-lane result carries a `terminal` of `{pr, push, reasons}`, and Gate 2 opens what it names rather than deciding again. **Git is the authority on the push column** — the row is a proposal, and the host's ahead-of-base read settles it, which is what lets a resumed sub-lane whose commits were already in the log still be owed a real pull request. The pipeline sets draft state only on pull requests it created and never converts one a human opened, per the append-only invariant.

  Two collection bugs fell out of building it, both in `phase-execute.js`. A writer that committed and _then_ returned `BLOCKED` dropped its commits from the sub-lane record, which the table's last two rows would have read as "nothing landed"; the commits a fix cycle or a suite fix landed before stopping were lost the same way. Absorption now happens before the result is read, on every path.

### Patch Changes

- [#69](https://github.com/ieuanign/skills/pull/69) [`8617f2c`](https://github.com/ieuanign/skills/commit/8617f2c9bc8ac76d664467c9a9c4b6dd5d72844c) Thanks [@ieuanign](https://github.com/ieuanign)! - Repo tooling: pin `human-id` so the `changeset` CLI runs again.

  `human-id@4.2.0` shipped `"type": "module"` in a **minor** bump, so every CommonJS consumer broke on install. `@changesets/write@0.4.0` `require()`s it and floats into it through `^4.1.1`, which made every `changeset` command — `status`, `version`, and the `changeset` command this repo's own contribution checklist tells maintainers to run — die with `ERR_REQUIRE_ESM` before reading a single changeset file.

  An npm `overrides` entry pins it to `4.1.3`, the last CommonJS release, with the reason recorded beside it in `package.json` and a note on when to drop it. Nothing about the package's own contents changes.

## 0.5.0

### Minor Changes

- [#64](https://github.com/ieuanign/skills/pull/64) [`892e889`](https://github.com/ieuanign/skills/commit/892e889da7235f537072f1d3153ee582ecc5a26a) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: a terminal category decides nothing. Every ending carries a label, ends only its own sub-lane, and is disposed of by mode.

  `contracts.md` justified its two terminal categories two incompatible ways — _does reviewable code exist_ where it defined them, _who ended the lane_ everywhere it assigned them — and the category then decided whether a pull request existed. The same agent stalemate was `UNRESOLVED` in the review loop and `HALT` in the implement loop, and the suite gate needed a section arguing why every one of its endings was the exception. The distinction could not carry the weight: a dead reviewer and an exhausted fix-cycle bound leave exactly the same branch behind.

  The category is now a **label in the ending's explanation**, and one question selects it: did something deliberately stop, or did something break? `HALT` covers a bound reached, a debugger routing to `replan` or `user`, and a writer's reasoned `BLOCKED`; `FAILED` covers a dead agent and a return the loop cannot use. `UNRESOLVED` is deleted. Nothing branches on the label — no conditional in the contract, the phase script, the host skill or `notifications.md` reads it — and it is the distinction `notifications.md` already selects its own label roles by: a failure is always a break and never a verdict.

  What an ending _produces_ is decided by the conclusion mode alone, in a disposition table that lives in `contracts.md`'s **Lane conclusion** and nowhere else: push, pull request, worktree, and where the explanation is written. Under gated, an ended sub-lane is now _offered_ at Gate 2 on the same terms as a clean one — pushed on the human's approval, no PR by default with "open a draft PR anyway?" as the option, worktree kept. One exception, and only one: a sub-lane where nothing landed has no branch ahead of its base, so there is nothing to push and no PR to open. Whether it is ahead is read from git, never inferred from the commit list the writers reported.

  **An ending ends its sub-lane, not its lane.** Sub-lanes are separate branches, worktrees and pull requests, so one that already finished keeps its result and its disposition whatever a later one does, and a sub-lane runs no stage after the one that ended it: an incomplete commit list dispatches no reviewer and no suite gate, because the stages that certify work exist to certify complete work. The lane keeps a roll-up of its sub-lanes' labels for reporting only.

  Two things now survive an ending that used to be lost with it. Abandoned work is **committed as evidence**: the writer call of the final permitted debug+fix attempt — the only call after which the pipeline is certain to give up — instructs the writer to commit what exists as `wip(<scope>): #<n> - commit <k> FAILED - <reason>` and return `FAILED` anyway. It is evidence, not work: listed among the sub-lane's commits so the human sees it, excluded from the made count, which would otherwise read `1 planned, 2 made` for a sub-lane that made one. And every sub-lane carries an **attempt log** — a seventh findings-ledger category recording everything the pipeline did after things first went wrong, in order, with what triggered each attempt, what the debugger said and how it ended — reaching the human at Gate 2 and in the pull request body of a sub-lane that ended.

  `OWNER`'s four values are finally written down beside the key that carries them: `code-writer` and `retry` route, each naming the stage that runs next, while `replan` and `user` end the sub-lane identically and differ only in where they send the reader — which is why both are kept.

- [#63](https://github.com/ieuanign/skills/pull/63) [`360171d`](https://github.com/ieuanign/skills/commit/360171d5e238599056b8e2381c7f65ddf88cc171) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: `/dev-loop auto <issues>` — an unattended run, guarded to the workflow runner, over a stated rule for where configuration lives.

  Both human gates fired on every run, and a developer who wanted an issue taken from filed to pushed PR without supervising the middle had no way to ask for it. One argument token now buys it. Modes lead and dials trail — the shape `cleanup` already had — so the word deciding whether the developer will ever be asked for approval is the second one they type. Act 0 parses it once and carries it as a single value; no later stage re-derives it.

  Gate suppression is one constant in one place, with a table giving every gate question its unattended answer. **Suppression removes the questions, not the work**: Gate 1 still intersects touchpoints, splits sub-lanes and applies the profile's constraints, and Gate 2 still pushes and opens the PR. The profile's one-time ask-then-persist questions are not gates and fire under both modes. `contracts.md`'s Lane conclusion branch — still the only branch point in that file — now names the token a developer actually types, and Mode A still implements the gated half only.

  **Unattended mode runs only under the workflow runner**, and intake refuses it rather than degrading into direct orchestration, which would cost what the supervised run it replaces costs. `contracts.md` records all three reasons, each independently sufficient: per-stage effort is impossible without the runner and the effort dials are the cost thesis; the notifier fires from inside the phase script because the host is blind while one runs; and bound enforcement is mechanical in a script but merely remembered by a model otherwise. The refusal names the settings key, says a restart is required — tool availability is fixed at session start — and asks once, with the per-machine settings file as its own persistence, so a declined answer is a real answer that never returns as a question.

  Where configuration lives is now a rule rather than a list that rots: **varies per run → argument, varies per repository → profile, does not vary → constant**, with the homes table it produces and the refusals that keep it honest — no per-repository effort tiers, no per-run overrides of gates, stages or cost behaviour. One value moves under it. The fix-cycle count was an argument with a single hardcoded call site, a dial nobody had turned; a repository with a flaky suite genuinely wants more cycles, so it becomes a repository-profile key with a default of 2. `0` is now a real answer that spends no fix cycle, where the old falsy fallback silently turned it back into two.

- [#64](https://github.com/ieuanign/skills/pull/64) [`892e889`](https://github.com/ieuanign/skills/commit/892e889da7235f537072f1d3153ee582ecc5a26a) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: a suite gate runs the repository's own full test suite once per sub-lane, in both modes.

  Nothing in the pipeline ran it. The writer runs lint and tests **scoped to the module it touched**, before each commit, and that was the entire test surface — a commit that reddened a sibling module's suite was invisible to every stage, the reviewer being explicitly told not to run suites. A developer could get a green-looking PR on a red tree with nobody having looked.

  A sixth stage now sits between the review loop and the lane's conclusion, in gated and unattended modes alike, so the human at the approval point sees a green suite rather than assuming one. It runs **once per sub-lane** — sub-lanes are separate branches, worktrees and pull requests and can span waves, so every PR carries its own result — and the result reaches the human in both places it is due: the lane's conclusion and the PR body.

  The gate is a plain subagent with no persona and deliberately no agent type, at the cheapest model and lowest effort: loading a role definition — merge-base rules, blocking bars, dispute handling — to run one command is waste. It reads nothing, fixes nothing, commits nothing, is named in the progress display, and returns `passed` / `failed` / `not-run` with the failing identifiers and the command's output.

  **The command is configuration, never discovery.** A new repo-profile key, read under the profile's existing ask-then-persist rule, where a persisted `none` is a real answer: a repository whose suite needs infrastructure this pipeline does not stand up would otherwise get a red result that means nothing. With no command the gate reports **not run** and dispatches nothing to say so — never shown as passed, per the convention that a check which never ran must say so rather than show an empty result.

  **A red suite is diagnosed, not handed straight to the writer.** The gate observed only that the suite is red and the breakage is usually outside the writer's commit scope, so a blind fix would flail. It routes to the debugger and the debugger's own routing decides — a retry, a writer fix against the diagnosis, or an ending — reusing the per-commit failure path verbatim. Ordinary review findings still go straight to the writer: they already carry a failure scenario and a suggested fix.

  The round bound is **progress-sensitive rather than a flat cap**: it advances by one unless a previously unseen failing identifier appears, and a new identifier resets it, because a shrinking set of the same failures is not progress. At 2 the loop stops. A hard ceiling of 8 rounds applies regardless, since a mis-parsed identifier list would look like new failures every round and reset forever.

  Every ending the gate can produce leaves the plan's commits and the review's fixes on the branch — it runs only after both exist — so the sub-lane finishes with the suite red and says so, carrying its failing identifiers and any diagnosis. What each ending is _called_ explains it and decides nothing: `HALT` for a bound reached or a routing decision, `FAILED` for a break, and the conclusion mode decides what any of them produces.

## 0.4.0

### Minor Changes

- [#44](https://github.com/ieuanign/skills/pull/44) [`7e6e8d7`](https://github.com/ieuanign/skills/commit/7e6e8d72338aa579e9708393846fb657b6575968) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: `notifications.md` — one normative specification for everything an unattended run writes to the outside world, implemented by both writers that emit it.

  An unattended run has two of them: the host, at its own boundaries, and a notifier subagent, from inside a running phase script — and nothing kept the two in step. `contracts.md` had left the space open ("Both are specified separately; this is the section they fill"). It is now filled by a document rather than a copy: the event table with the writer owning each event, the label roles and the one question that selects one, the message and comment formats, the channel contract, the ordering guarantees, and the hazards recorded rather than solved. Nothing in it fires in gated mode, stated once and nowhere repeated.

  The scoping rule behind the writer column is recorded so nobody re-derives it — the notifier owns only what the host cannot see. A workflow script has no shell, so the host is blind while one runs and a mid-lane event has no other writer; everything at a host boundary is a host command. Routing every event through the notifier was rejected: it spends an agent to run one command.

  Label roles only, never label strings — each resolves through the consuming repository's triage-label documentation, so a repository keeps its own vocabulary. Two properties fall out of the selecting question rather than being designed in: failed is always a crash and never a verdict, which is what makes it answer _is this worth retrying?_, and every draft-PR case is host-applied while every halt case is notifier-applied.

  `contracts.md`'s unattended paragraph now points at the new file and states which of the two documents governs what, and its append-only invariant records why writing labels to an issue a human filed is inside it: a label add or remove is additive and reversible, and human intent is what the invariant guards. No behaviour ships — every event in the table is implemented by a later change.

- [#44](https://github.com/ieuanign/skills/pull/44) [`7e6e8d7`](https://github.com/ieuanign/skills/commit/7e6e8d72338aa579e9708393846fb657b6575968) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: the reviewer now checks the work against the issue, not just against the plan.

  Nothing in the pipeline had ever compared the diff to the request. The reviewer saw only the plan — a faithful distillation is still a proxy — and its own text justified skipping a spec check on the grounds that a later conformance sign-off covered it. That sign-off never read the issue either, and it no longer runs.

  The reviewer now receives the originating issue's body in its arguments, fenced, and returns a `met` / `partial` / `not-met` verdict per acceptance criterion with the evidence for each. It is passed the body rather than an issue number, so its Bash stays read-only and git-only. The spec report brief is inlined in the agent definition, the same way the standards one is.

  A review's range is one sub-lane while the criteria belong to the whole issue, so the reviewer is told which sub-lane it is judging: a criterion the plan delivers in a different sub-lane is `partial`, naming that sub-lane, never `not-met`. Otherwise every early PR of a multi-PR plan would read as failing work that was not yet due.

  **Spec verdicts never block, by construction.** They stay out of `FINDINGS`, never change the `VERDICT`, never trigger a fix cycle and never end a lane — a review with zero blocking findings and a not-met criterion is `APPROVED`. The writer is plan-bound and returns BLOCKED rather than improvise, and the architect, the only agent that could re-decide a plan, does not run again in the lane; a blocking spec finding would demand a fix nobody available could make. The verdicts route to the findings ledger, then to the per-lane report at Gate 2 and an **Acceptance criteria** section in the PR body, in front of the human who merges.

  `contracts.md` gains the per-stage context contract — what each stage receives, what it is permitted to read, and what it returns — with the reviewer's row stating the issue body in and the criterion verdicts out.

### Patch Changes

- [#44](https://github.com/ieuanign/skills/pull/44) [`7e6e8d7`](https://github.com/ieuanign/skills/commit/7e6e8d72338aa579e9708393846fb657b6575968) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: the plan's summary bullets reach the PR body's Context section, and the run is explicitly append-only.

  The architect's summary bullets had exactly one consumer — the plan-approval gate. Suppress that gate and the orientation it produced was thrown away. Phase A is now told to keep them for the rest of the run, and Gate 2 places them in the PR body's **Context** section beside the planned-versus-made commit counts already there.

  The second half fixes what the run is allowed to write, now that per-criterion verdicts exist to tempt it. Stated in `SKILL.md` and in `contracts.md` where it governs both execution modes: the run appends to issues and pull requests, adds and removes only its own workflow labels, and sets state only on artifacts it created. It never edits an issue body, never ticks an acceptance-criteria checkbox, and never converts a pull request a human opened. Verdicts are reported — at the lane's conclusion and in the PR body — and never written back to the issue's checklist: the closing keyword closes the issue on merge regardless, and the aggregate verdict belongs to the pull request's own state.

- [#44](https://github.com/ieuanign/skills/pull/44) [`7e6e8d7`](https://github.com/ieuanign/skills/commit/7e6e8d72338aa579e9708393846fb657b6575968) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop` roster: the `code-writer` no longer looks for stack gotchas or lint/test commands in `docs/agents/*`, and the architect is told its Hard constraints section is the writer's only channel to project rules.

  `docs/agents/` holds the issue-tracker workflow, triage labels, domain docs, the dev-loop repo profile, and the coding-standards rubric — none of which is a stack gotcha or a module's test command. The writer was told otherwise in three places: its repo-facts rule, its verification-command resolution order, and its Stack notes section. All three now name the real sources — the repo's CLAUDE.md layer, the plan's Test expectations and Hard constraints, and the touched module's own manifests.

  That leaves the plan as the writer's only channel to project rules, with no fallback: context documents and decision records are swept by the architect alone, and neither the writer nor the reviewer ever opens them. The plan template's Hard constraints section now says so, so the architect states a rule rather than citing a document the writer cannot read.

## 0.3.0

### Minor Changes

- [#40](https://github.com/ieuanign/skills/pull/40) [`37fa2e0`](https://github.com/ieuanign/skills/commit/37fa2e0e095ed243c820f27b40b73e35d7a44392) Thanks [@ieuanign](https://github.com/ieuanign)! - The `dev-loop` roster ships as plugin agents, and its skill preloads now resolve.

  `skills:` in a subagent's frontmatter is a **preload** — it injects the skill body at agent startup, and a name that doesn't resolve is skipped with only a debug-log warning. All three roster preloads were silently dead: `code-writer`'s `tdd` and `debugger`'s `diagnosing-bugs` exist bare only on the npx path, and `reviewer`'s `code-review` pointed at the bundled skill, which sets `disable-model-invocation` and is unpreloadable by rule. None of the three has the `Skill` tool, so preload was their only channel.

  What changed:

  - The roster moved from `skills/dev-loop/agents/` to `agents/` at the plugin root, where it installs with the plugin. `/dev-loop`'s Act 0 no longer checks for or copies roster members into your repo.
  - `code-writer` and `debugger` preload `mattpocock-skills:tdd` and `mattpocock-skills:diagnosing-bugs` — namespaced, so they resolve on the plugin path.
  - `reviewer` carries no preload at all. Its Standards axis is now self-contained (standards-source discovery plus the twelve-smell baseline), and it runs on a more capable model at high reasoning effort.
  - The marketplace declares `mattpocock-skills` as a cross-marketplace dependency, so installing this plugin pulls Matt's in automatically. The prerequisite is enforced rather than documented.
  - `npx skills add` is now best-effort: it installs the skills but not the roster agents, and the namespaced preloads don't resolve on that path. Use the plugin install.

  **Migration.** If you ran `/dev-loop` before this release, it copied the roster into your repo. Those copies are now stale and shadow nothing useful — delete them:

  ```bash
  rm .claude/agents/{architecture-engineer,code-writer,debugger,reviewer}.md
  ```

### Patch Changes

- [#40](https://github.com/ieuanign/skills/pull/40) [`37fa2e0`](https://github.com/ieuanign/skills/commit/37fa2e0e095ed243c820f27b40b73e35d7a44392) Thanks [@ieuanign](https://github.com/ieuanign)! - `dev-loop`: Act 2's `.worktreeinclude` copy step now says to strip the trailing slash off directory entries before copying.

  `git ls-files --directory` collapses a fully-ignored directory to a single entry ending in `/`, and `cp -R dir/ dest/` copies that directory's _contents_ rather than the directory itself — so anything provisioned this way landed one level too high, scattered directly into the worktree's `.claude/` instead of `.claude/agents/` and `.claude/skills/`. Silent: the copy reports success and the files exist, just at the wrong path.

## 0.2.2

### Patch Changes

- [#37](https://github.com/ieuanign/skills/pull/37) [`413a820`](https://github.com/ieuanign/skills/commit/413a820aa08ff482b02112d87e2815a62a302b8e) Thanks [@ieuanign](https://github.com/ieuanign)! - `/dev-loop`: worktrees move to `.claude/worktrees/`, and provisioning stops copying `.claude` into them.

  Act 2 copied `<MAIN>/.claude` into every lane worktree, justified as "the CLAUDE.md layer must exist in the worktree". That justification was wrong twice over: `CLAUDE.md` is a tracked root file the checkout already delivers, and `.claude/` is a different thing entirely. Nothing needed the copy — the agents are Agent-tool subagents of a session rooted in MAIN, so their definitions, skills, settings, and permissions resolve from MAIN's config regardless of which directory they `cd` into, and no bundled agent or phase script references `.claude/` at all.

  What the copy did do was inject files that are untracked in the worktree. In a repo that neither tracks nor gitignores `.claude/` — the default state after a first run, since Act 0 creates the roster there — Gate 2's `git worktree remove`, forbidden from using `--force`, then refused on every lane. Worktrees accumulated and the closing guarantee that a fully approved run leaves only the main worktree was false. Deleting the copy removes the cause: a worktree now holds the checkout plus declared `.worktreeinclude` files, nothing else.

  Worktrees also move from `.scratch/worktrees/` to `.claude/worktrees/`, matching where Claude Code's own worktrees live, with a precondition that the path is gitignored so a live worktree never pollutes MAIN's `git status`. `.scratch/` stays for plans. The `.worktreeinclude` guard line follows to `!.claude/worktrees/**`.

  `.worktreeinclude` guidance tightens to match what it is for: env files and local config a cold checkout cannot run without. Dependencies leave it — a copied `node_modules/` carries platform-specific native builds and drifts from the lockfile — and become a new **Setup command** profile key that Act 2 runs once per worktree. That keeps worktree lifecycle whole inside the orchestrator's acts, per the skill's own rule that provisioning is never agent work; the bundled agents are untouched.

  Verified across all three repo classes (gitignores `.claude/`, tracks `.claude/agents/`, neither): removal succeeds without `--force`, `.env` reaches the worktree, `node_modules` does not, and MAIN's `git status` stays clean with a live worktree.

## 0.2.1

### Patch Changes

- [#34](https://github.com/ieuanign/skills/pull/34) [`bac71bc`](https://github.com/ieuanign/skills/commit/bac71bc6b20c42ca95ec432dc87953b1fe20229a) Thanks [@ieuanign](https://github.com/ieuanign)! - Maintainer tooling: `.claude-plugin/plugin.json` now tracks `package.json`'s version automatically. `changeset version` bumps only `package.json` and has no knowledge of the plugin manifest, so every release PR arrived with the two out of sync and had to be corrected by hand — and `claude plugin validate --strict` passes that state, so nothing caught it but a human remembering. The `version` script now chains `scripts/sync-plugin-version.sh`, which rewrites the version string in place (leaving the rest of the file byte-identical) and is a no-op when the two already agree. The release workflow calls `npm run version` so CI and a local run take the same path. The README's maintainer list gains it, plus `npm run check`, which was added without being documented there.

## 0.2.0

### Minor Changes

- [#20](https://github.com/ieuanign/skills/pull/20) [`cdc80d6`](https://github.com/ieuanign/skills/commit/cdc80d61f078458bbfab90a264323dc32e06bc37) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: the conformance sign-off stage is cut from both execution modes — a lane now runs plan → implement → review and ends there, three agent stages per sub-lane instead of four. All four of the stage's checks already happen elsewhere: approach-followed and hard constraints in the reviewer's own priorities, scope in its scope priority, and the commit breakdown in the host's plain-code comparison. What the stage uniquely added was the reviewer's deference to it, which was deference to a check that had already run, so the reviewer no longer defers to a later verdict and the writer no longer tells itself an architect reads its deviation lines.

  Gate 2 and the PR body lose only the sign-off verdict line: the commit list, deviation counts, and all four findings-ledger categories survive. Resume loses its sign-off marker — a lane whose commits are all present now resumes by re-running the review, which is safe and idempotent. The architect's Mode 2 conformance section stays in its agent definition for the separate orchestration system that still dispatches it; `/dev-loop` simply never calls it.

- [#20](https://github.com/ieuanign/skills/pull/20) [`cdc80d6`](https://github.com/ieuanign/skills/commit/cdc80d61f078458bbfab90a264323dc32e06bc37) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: the `architecture-engineer-lite` and `code-writer-lite` agent definitions are deleted, and the `lite` flag goes with them — out of the invocation grammar, the flag documentation, the hard rule forbidding its inference, the roster check, and both phase scripts' arguments. Each phase script now selects its agent type as a plain constant. The two files were byte-identical to their full counterparts below the frontmatter, differing only in a single effort value, and the flag fired zero times across three weeks of transcripts and every measured lane.

  Recorded as a consequence rather than left to be discovered: the direct-orchestration mode is now permanently tier-locked. Effort is settable only in agent frontmatter or in the workflow runner's per-call options, and the direct Agent tool has no effort parameter — so any future cost dial is workflow-mode-only by construction.

  A repo that already ran `/dev-loop` has inert copies of the two deleted files in its own `.claude/agents/`. Nothing dispatches them once this lands, and the roster check no longer requires or recreates them; delete them at your leisure.

- [#20](https://github.com/ieuanign/skills/pull/20) [`cdc80d6`](https://github.com/ieuanign/skills/commit/cdc80d61f078458bbfab90a264323dc32e06bc37) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: the single overloaded `HALT` splits into two terminal categories, named for what each does to the lane. **HALT** means the lane is dead — nothing reviewable exists, so no PR is created — and covers six endings: the debugger routing to `replan` or `user`, the per-commit debug+fix bound exhausted, the writer returning `BLOCKED`, any writer return other than `COMMITTED` after debug routing, the reviewer returning `ERROR` or dying, and a fix-cycle writer returning anything other than `COMMITTED`. **UNRESOLVED** means the code exists and is simply not clean, and covers the two endings where it does: contested findings the reviewer still confirms after re-verifying the writer's evidence, and the fix-cycle bound exhausted while the reviewer still requests changes. The distinction is whether reviewable code exists at the end, not severity.

  The reasons the pipeline reports now use the same two words, so a reported reason maps to a contract line without translation, and the orchestrator surfaces "the lane died" and "the lane finished with unresolved findings" as visibly different outcomes. Phase B's per-lane return carries `ending: {category, reason}` in place of the old `halted` string. No behaviour change — the same conditions end a lane, and both `UNRESOLVED` endings still land at Gate 2 exactly as they did.

- [#20](https://github.com/ieuanign/skills/pull/20) [`cdc80d6`](https://github.com/ieuanign/skills/commit/cdc80d61f078458bbfab90a264323dc32e06bc37) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: the host now compares the plan's commit ordinals against the commits the writers actually made, and reports the result as `<n> planned, <m> made`. It is a list diff in plain code over two lists the host already holds — the ordinals it passed in as arguments and the shas every writer return carried back — so no agent is dispatched to notice a plan that said three commits and produced seven. The counts surface at Gate 2 alongside the commit list and the findings ledger, and in the PR body's Context section. A mismatch never blocks: it does not halt the lane, does not trigger a fix cycle, and does not change the terminal state, because fix cycles legitimately append commits and a writer may legitimately split one.

- [#20](https://github.com/ieuanign/skills/pull/20) [`cdc80d6`](https://github.com/ieuanign/skills/commit/cdc80d61f078458bbfab90a264323dc32e06bc37) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: `contracts.md` is restructured so the two execution modes diverge in exactly one place. The review loop becomes mode-neutral — it now states only that contested findings and an exhausted fix-cycle bound each yield `UNRESOLVED`, and no longer names Gate 2, human arbitration, or what happens afterwards. A new **Lane conclusion** section takes over that ground as the file's single branch point: the gated half describes human arbitration of contested findings and push/PR approval, and the unattended half names the terminal-state table and notifications as its governing rules, so the work that fills it adds to one section instead of restructuring around it.

  Everything else stays single-version — roles, return contracts, the per-commit loop and its bound, the review loop and its bound, terminal categories, the findings ledger, sequencing, and the mode implementations. The ledger keeps its four categories, with **arbitrated** documented as always empty under unattended mode rather than made conditional. The direct-orchestration mode implements the gated half only and never the unattended half, so that block has exactly one implementation and the "edit the contract first, then both implementations in the same change" rule stays cheap to honour. No behaviour change — the gated mode behaves exactly as before.

- [#20](https://github.com/ieuanign/skills/pull/20) [`cdc80d6`](https://github.com/ieuanign/skills/commit/cdc80d61f078458bbfab90a264323dc32e06bc37) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: the `reviewer` now reads the plan's Approach and File touchpoints alongside the Hard constraints and Test expectations it already read, and reports approach drift as a named review priority — an implementation that reached the plan's outcome by a different design is visible instead of passing silently. Drift always routes to NOTES and never blocks: the architect is the only agent that could re-decide an approach and it does not run again in a lane, so a blocking drift finding would burn fix cycles on working, in-scope, tested code. Behaviour with no plan is unchanged, and the reviewer stays read-only.

- [`be38841`](https://github.com/ieuanign/skills/commit/be38841fda3cfddef43f54d4d58911bdd2f1bcb9) Thanks [@ieuanign](https://github.com/ieuanign)! - dev-loop: worktrees now live in `<MAIN>/.scratch/worktrees/`, and provisioning copy rules move from the repo profile into a root `.worktreeinclude` file (gitignore syntax — the same file Claude Code's native worktrees read). Act 0 creates it ask-then-persist, guards `.scratch/` in `.gitignore`, and keeps `!.scratch/**` as its last line so no copy mechanism — dev-loop's or Claude Code's native worktrees — clones `.scratch` contents into new worktrees; Act 2 fast-copies every match, retiring the node_modules special case and the disk warning. Migration is manual and one-time: finish or `git worktree remove` any trees under the old path, and fold any profile "Provisioning copy rules" into `.worktreeinclude`.

### Patch Changes

- [#29](https://github.com/ieuanign/skills/pull/29) [`8e48c52`](https://github.com/ieuanign/skills/commit/8e48c52ad735ef81d391fe441c722c79cc272687) Thanks [@ieuanign](https://github.com/ieuanign)! - Maintainer tooling: `npm run check` (`scripts/check.sh`) is now the repo's verification entry point, so the checks that catch breakage here no longer have to be remembered and typed by hand. Three checks, one readable line each, all of them run even when an earlier one fails: `claude plugin validate . --strict` (skipped with a notice, not a failure, when `claude` is not on PATH); a syntax check over every discovered `skills/**/phase-*.js`; and a `package.json` / `.claude-plugin/plugin.json` version-sync check. The phase-script check compiles each file as an async function over the Workflow globals rather than using `node --check` — the phase scripts are valid as neither CommonJS nor ESM, and `node --check` passes them even when they are broken.

## 0.1.0

### Minor Changes

- Initial release. Three add-on skills for [mattpocock/skills](https://github.com/mattpocock/skills):
  - **`dev-loop`** — an issue-to-PR pipeline that plans, implements, reviews, and signs off GitHub issues over a bundled custom agent roster (architecture-engineer, code-writer, reviewer, debugger + lite variants), each issue in its own git worktree.
  - **`code-review-mp`** — a two-axis (Standards + Spec) diff review in parallel sub-agents; the Standards-aware variant of Matt's `/code-review` that reads `docs/agents/coding-standards.md`. Coexists with Matt's `/code-review`.
  - **`setup-ieuanign-skills`** — scaffolds `docs/agents/coding-standards.md`, the repo-tailored review rubric the reviewer agent and code-review Standards axis read.
