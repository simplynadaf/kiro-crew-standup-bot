---
name: standup-format
description: How to format daily standup updates from git activity
triggers: [standup, daily, summary, morning, standup-bot]
always: false
---

# Daily Standup Format

When generating standup notes from git activity:

## Process

1. Run `git log --since="24 hours ago" --oneline --no-merges` in each project directory
2. Group commits by type: features, fixes, refactors, docs
3. Check for open branches with no recent activity (stale/blocked)
4. Infer "what's next" from branch names and commit messages

## Output Format

Always structure the output as:

### What I Did
- Completed [feature/fix] - [brief description from commit message]
- Merged PR #X: [title]

### What's Blocked
- PR #X waiting for review since [date]
- CI failing on [branch] - [error summary]
- (or "Nothing blocking" if clean)

### What's Next
- Continue work on [branch name → inferred feature]
- Address [open issue] flagged in yesterday's standup

## Rules

- One bullet = one logical unit of work (group related commits)
- Past tense for "did", present for "blocked", future for "next"
- Skip: merge commits, version bumps, lockfile updates, formatting-only changes
- Include: file/function names when they clarify what changed
- Max 5 bullets per section (summarize if more)
- If a commit message is unclear, look at the diff summary (files changed)
- Always mention the repo name if scanning multiple repos
