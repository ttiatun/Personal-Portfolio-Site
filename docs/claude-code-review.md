# Claude code review

Every pull request to `main` is reviewed by Claude before it can merge. The workflow is
[`.github/workflows/claude-review.yml`](../.github/workflows/claude-review.yml). It runs Claude Code
(`anthropics/claude-code-action`, pinned to a commit) on a [Blacksmith](https://blacksmith.sh) runner.

| | |
|---|---|
| When | a pull request is opened ready for review, leaves draft, is reopened, or gets a new push; or someone with write access comments `@claude review` |
| What it does | reads the diff and the code around it, posts each confirmed problem as a comment on its line, and posts a summary |
| Merge gate | the `Review` check is required on `main`. It fails on any serious problem, if the review cannot finish, or if the pull request cannot be reviewed (no token, a fork, a bot, someone without write access) |
| Cost | the Claude subscription's limits, plus Blacksmith time: at most 20 minutes at $0.004, so $0.08 a review |

## Why it is built this way

- **Claude has no shell.** The subscription token is in its environment, so a command could leak it if text in a pull
  request talked Claude into running one. Earlier steps save the description, the diff and the comments as files; Claude
  can only read those and the checkout, and can only post comments on code lines.
- **Nothing from the pull request runs.** No install, no build, no scripts. Symlinks are deleted before Claude reads the
  checkout, so a link cannot point it at `/proc` or the runner's secrets.
- **A pull request cannot change its own reviewer.** The action takes Claude's settings from the base branch, and skips a
  pull request that changes this workflow.
- **Least privilege.** Workflow permissions start at none; the job gets read access to code and write access only to
  post the summary. The Claude GitHub app posts line comments with its own short-lived token.
- **Who can trigger it.** The first step asks GitHub whether the person has write access and whether the branch is in
  this repository, before the code is checked out or the token is used.
- **A required check, from the right app.** Branch protection on `main` requires the `Review` check from GitHub Actions
  only, so another app cannot post a passing check with the same name.

## Set up (once)

1. **Blacksmith:** install the Blacksmith GitHub app on the account that owns this repository
   (<https://app.blacksmith.sh>), with access to this repository. Without it, the job waits for a runner and never starts.
2. **Claude app:** install <https://github.com/apps/claude> on this repository. It posts the line comments.
3. **Token:** on your computer run `claude setup-token`, sign in with the Claude subscription, and copy the token it
   shows (valid for one year).
4. In this repository on GitHub: Settings, Secrets and variables, Actions, New repository secret. Name it
   `CLAUDE_CODE_OAUTH_TOKEN` and paste the token. Never paste it anywhere else.
5. Add a calendar reminder for 11 months from now to repeat steps 3 and 4. Reviews fail once the token expires.

Never use an Anthropic API key here: it is billed per review. Turn usage credits off in claude.ai, Settings, Usage, so a
busy week stops at the plan's limit instead of billing at API prices.

## When the check fails

- **Serious problems:** read the comments, fix, push. The new commit is reviewed again.
- **A wrong finding:** reply on the comment saying why, then merge as an admin. (A `@claude review` comment gets a fresh
  review, but its result is not attached to the pull request's commit, so it cannot turn the check green. A push or
  "Re-run jobs" in the Actions tab can.)
- **No token or token expired:** follow the setup above, then re-run the failed job in the Actions tab.
