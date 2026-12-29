---
trigger: always_on
description: Git commit message, pull request title, and pull request description conventions.
---

# Git Commit & Pull Request Conventions

Follow these rules whenever committing changes or opening pull requests. Commit messages and PR titles intentionally use different formats—do not mix them.

## Workflow & Consent

- **Never commit without explicit user consent.** Always wait for the user to approve before running `git commit`.
- **Commit each file separately.** Stage and commit one file per commit with a focused message describing that file's change (never bundle multiple files into one commit unless the user explicitly asks to).
- **Before opening a pull request, always present 3 PR title options** (following the Pull Request Titles format below) and wait for the user to pick one before creating the PR.

## Commit Messages

- **Do NOT use Angular / Conventional Commit format.** Never add prefixes or scopes like `feat:`, `fix:`, `chore:`, `refactor:`, or `feat(auth):`.
- Write a **short description of the change** (aim for under ~50-72 characters, single line).
- Use **all lowercase**, including acronyms and proper nouns (for example, `api`, `oauth`, `readme`).
- Omit trailing periods and emojis.

Good examples:
- `add google oauth login flow`
- `fix null pointer in cart checkout`
- `update readme setup steps`
- `remove unused date formatting helper`

Bad examples:
- `feat(auth): add google oauth login flow` (uses Angular prefix/scope)
- `Fix null pointer in cart checkout.` (capital letter and trailing period)
- `✨ add google oauth login flow` (adds an emoji to the commit message)

## Pull Request Titles

- **MUST follow Angular commit rules:** `type(scope): subject` (or `type: subject` when no scope applies).
  - Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Include emojis throughout the title**—not just a single emoji at the start. Weave relevant emojis across the key actions/concepts in the title.
- By default, start the title cleanly with `type(scope):` and place the emojis in the subject (starting right after the colon) so automated PR-title linters and Angular changelog parsers keep working. If this repo has no strict leading-prefix linter, a leading emoji is also fine.

Good examples:
- `feat(auth): 🔐 add google oauth login 🚀 with automatic token refresh 🔄`
- `fix(cart): 🩹 resolve null pointer 💥 during checkout totals 🧮`
- `refactor(api): ♻️ simplify error handling ⚠️ and standardize responses 📦`
- `docs(readme): 📝 clarify local setup ⚙️ and env variables 🔑`

Bad examples:
- `add google oauth login 🚀` (missing Angular type)
- `feat(auth): ✨ add google oauth login` (only one emoji instead of throughout)
- `feat(auth): add google oauth login` (no emojis)

## Pull Request Descriptions

- Include relevant emojis throughout the description (section headings, key highlights, and verification status) while keeping it concise and readable.
- Follow this template unless the repository already provides a PR template (if it does, keep that template's sections and add emojis naturally):

```markdown
## 📝 Summary

Brief explanation of what changed and why.

## 🔄 Changes

- ✨ Main change or addition
- 🛠️ Supporting refactor or update
- 🧹 Cleanup or config update (remove if not applicable)

## ✅ Testing

- 🧪 Describe tests run or manual steps verified
- ⚠️ Note anything not tested or requiring follow-up

## 📌 Notes

- Optional caveats, migration steps, or reviewer callouts (omit if empty)
```
