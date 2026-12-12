---
"ieuanign-skills": patch
---

dev-loop: every architect prompt names the trunk commit its lane will branch from, `origin/<DEFAULT>` and its sha, and the architect draws the plan against that commit — read through `git show` where the main checkout holds something else — so a main checkout parked on a stale branch no longer feeds the plan stale files. An unattended intake reports a main checkout that is not at the trunk, naming the branch and whether its pull request merged, without refusing the run. `/dev-loop-cleanup` shows a `main-checkout` row for a main checkout on a merged branch, recommending `git switch <DEFAULT> && git pull --ff-only`, and never runs it ([#421](https://github.com/ieuanign/skills/issues/421)).
