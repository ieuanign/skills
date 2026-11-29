# environment without the plan's features — repository secrets in place of a GitHub environment

Applies to `acts/environment.md` while **the plan's features** are unavailable. It replaces what that
act, and the runtime and opt-ins acts read with it, say of a GitHub environment; everything else there
stands. **Staging**, **production**, **the entry** and **runtime** mean what they mean there.

- **Infrastructure code** holds no GitHub environment, ruleset or variable, with `<GITHUB_CREDENTIAL>`
  or without.
- **Deployment workflow** — every deployment job is bound to no GitHub environment. Its triggers are
  its only branch guard (for staging, the push to `<TRUNK>`); no ref condition is added. The GitHub
  Deployment per run is still created, environment `<environment>`: the tool scripts and `apply` read
  Deployments by that name.
- **Secrets and variables** — each one an act gives GitHub environment `<environment>` is the
  repository's, named `<ENVIRONMENT>_<name>`, every character outside `A-Z0-9` written `_`. The job
  reads it under that name and hands it to its steps as `<name>`.
- **The person's part** counts missing each such secret `gh secret list` lacks and each such variable
  `gh variable list` lacks, neither with `--env`. It does not count `<GITHUB_CREDENTIAL>`, whose only
  use here is building the GitHub environment as code. The Repository part sets each such secret and
  variable as the repository's, and creates no GitHub environment and no ruleset.
- **Push and open**'s body, and the **Nothing differs** and **Return** returns, name as unavailable
  GitHub environment `<environment>`, its deployment branches, and its secrets and variables, which are
  the repository's instead: readable by every workflow in the repository, with no deployment branch.
