---
name: commit
description: Review current Git changes, propose an English bullet point commit message for approval, create a topic branch from protected branches, and commit the approved changes.
---

# Commit changes

Use this skill when the user asks to commit the current work or prepare a commit.

All user-facing messages, prompts, branch names, and commit messages produced by this workflow must be in English.

## Workflow

1. Inspect the current branch and working tree with Git. Include staged, unstaged, and untracked files. If there are no uncommitted changes, say so and stop. If the branch is detached, stop and explain that a named branch is needed.
2. Review the actual changes, including relevant diffs and untracked file contents. Do not include secrets or unrelated user changes. If changes are mixed or their intent is unclear, identify that before proceeding and ask the user how to handle them.
3. Draft a concise commit message as short bullet point lines, each beginning with `- `. Describe the changes that are actually present. Keep the message in English.
4. Show the complete proposed message and ask the user interactively whether they accept it. Offer acceptance and rejection, and allow a free-text response for an alternative message or guidance. Do not stage, create a branch, or commit before acceptance. If the user rejects without supplying a usable alternative, ask for the desired message and wait.
5. After approval, inspect the branch name again. If it is exactly `main`, `master`, or `staging`, create and switch to a new branch named `<type>/<short-reference>` based on the reviewed changes. Choose `feat/` for new functionality, `fix/` for a correction, or `hotfix/` for an urgent production fix. Make the reference a concise, lowercase kebab-case summary, for example `feat/created-new-button`. If the existing branch is any other named branch, keep using it.
6. Stage only the reviewed changes intended for this commit. Preserve unrelated staged or working tree changes; if that cannot be done safely, stop and ask how to proceed. Commit with the approved message, retaining its bullet point format.
7. Report the resulting branch and commit hash. Do not push or open a pull request unless the user asks.

## Tool use

Use Git for local branch, staging, and commit operations. Prefer `gh` for GitHub-related inspection or follow-up when such operations are requested and `gh` is available. Do not use `gh` as a reason to push, publish, or create a pull request without the user's request.
