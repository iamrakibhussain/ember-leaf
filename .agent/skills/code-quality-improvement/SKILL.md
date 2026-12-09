---
name: code-quality-improvement
description: Inspect and safely refactor user-specified project code for readability, maintainability, reuse, type safety, and reliability without changing intended functionality.
metadata:
  short-description: Improve code quality with safe focused refactoring
---

# Code Quality Improvement

Use this skill only when the user asks to inspect, review, clean up, or safely refactor existing code. The user must identify the files, components, directory, or project area in scope. Do not use it to build features, redesign UI, change product behavior, or perform unrelated optimization.

## Operating principles

- Inspect before editing; never infer project conventions without checking the repository.
- Reuse before creating. Prefer established utilities, components, hooks, services, types, and patterns.
- Make the smallest focused change that resolves a confirmed quality issue.
- Preserve intended behavior, public interfaces, business logic, API contracts, schemas, and user changes.
- Prefer clear names, simple control flow, cohesive responsibilities, strong typing, and maintainable boundaries over clever abstractions.
- Do not add dependencies, architectural rewrites, broad formatting changes, or new functionality unless explicitly requested.

## Required workflow

1. **Establish project context**
   - Inspect `git status` before modifying anything.
   - Read repository instructions, package manifests, scripts, configuration, relevant tests, and the target files.
   - Identify the framework, language, module boundaries, build and verification commands, and established coding conventions.

2. **Find reliable local references**
   - Locate well-maintained examples of similar components, utilities, error handling, types, and data flow.
   - Check whether an existing helper or shared abstraction already solves the identified problem.
   - Treat existing project patterns as the default over introducing a personal preference.

3. **Inspect the requested scope**
   - Understand each target file's responsibility, dependencies, callers, exports, side effects, and tests.
   - Identify only confirmed issues: duplication, unused code, unclear naming, unnecessary complexity, weak typing, fragile error handling, unsafe input handling, or inconsistent conventions.
   - Check references before changing or removing code. Never delete a file or exported symbol without verifying usage.

4. **Plan before mutation**
   - Summarize the actual problems, proposed minimal changes, affected dependencies, and risks.
   - Keep unrelated findings as recommendations unless the user expands scope.
   - Stop and request approval before destructive, high-risk, or behavior-changing work.

5. **Refactor safely**
   - Consolidate genuinely duplicated logic into an appropriately scoped reusable abstraction.
   - Simplify conditions and nesting only when behavior remains equivalent and readability improves.
   - Improve types, naming, module boundaries, validation, and error handling where supported by the existing architecture.
   - Preserve user edits and avoid replacing working code solely for stylistic preference.

6. **Verify the result**
   - Recheck imports, exports, references, and generated types where relevant.
   - Run the project's existing lint, typecheck, test, and build commands that apply to the changed scope.
   - Distinguish pre-existing failures from regressions introduced by the refactor whenever possible.
   - Review the diff for duplicate code, accidental behavior changes, scope creep, and unrelated edits.

## Safety boundaries

- Never modify secrets, environment variables, production configuration, database migrations, or deployment settings without explicit approval.
- Never commit, push, merge, deploy, or reset user work.
- Never overwrite unrelated uncommitted changes.
- Never remove files, APIs, exports, or functionality without usage checks and explicit scope.
- Do not change business rules or public contracts unless the user requests it or a confirmed defect requires it; explain the risk first.
- If verification cannot be completed, report exactly what was skipped and why.

## Final report

Report:

- Files and project patterns inspected.
- Confirmed quality issues.
- Improvements implemented and any duplication consolidated.
- Existing utilities, components, or conventions reused.
- Security or reliability concerns found.
- Verification commands and their results.
- Remaining issues, limitations, or intentionally avoided changes.
