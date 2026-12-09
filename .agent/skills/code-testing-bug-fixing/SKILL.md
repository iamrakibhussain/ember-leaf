---
name: code-testing-bug-fixing
description: Test user-specified project code, diagnose confirmed failures, apply minimal bug fixes, and verify regressions without adding unrelated features or refactors.
metadata:
  short-description: Test code, fix confirmed bugs, verify regressions
---

# Code Testing & Bug Fixing

Use this skill only when the user asks to test existing code, investigate a failure, fix a confirmed bug, or verify behavior. The user must identify the file, component, function, module, directory, or project area in scope. Do not use it to build features, redesign UI, perform general code cleanup, or change requirements.

## Core principles

- Understand the target and expected behavior before writing or changing tests.
- Test actual behavior and externally meaningful contracts rather than implementation details unnecessarily.
- Run existing tests before changing application code whenever the environment allows it.
- Diagnose the root cause before choosing a fix; distinguish application defects from incorrect tests, configuration failures, and environment limitations.
- Make the smallest behavior-preserving fix for a confirmed bug.
- Reuse the project's existing test framework, fixtures, helpers, scripts, and conventions.
- Never weaken assertions, skip failures, or change expected results only to make a test pass.

## Required workflow

1. **Discover the test environment**
   - Inspect `git status` before modifying anything.
   - Read repository instructions, `package.json` or equivalent manifests, test scripts, test configuration, and relevant documentation.
   - Identify available unit, integration, end-to-end, typecheck, lint, build, fixture, and mock conventions.
   - Do not install dependencies without explicit approval.

2. **Understand the target**
   - Inspect the specified files and their relevant callers, dependencies, inputs, outputs, side effects, and public contracts.
   - Use existing tests, types, validation rules, UI contracts, API behavior, or documented requirements as evidence of expected behavior.
   - If expected behavior is ambiguous and cannot be established from the repository, ask before changing application behavior.

3. **Plan meaningful scenarios**
   Cover only scenarios relevant to the target, including as applicable:
   - Normal and representative inputs.
   - Invalid, empty, null, missing, or unexpected inputs.
   - Boundary values and state transitions.
   - Error handling and recovery paths.
   - Integration behavior and important user-visible interactions.
   - Regression coverage for the suspected failure.
   Avoid duplicating existing coverage without a clear gap.

4. **Test before fixing**
   - Run the narrowest relevant existing test command first, then broaden coverage when useful.
   - Capture the actual failing test, error message, stack, affected code, and reproducibility.
   - Do not attribute a failure to application code until configuration, fixtures, test assumptions, and environment issues have been considered.

5. **Fix confirmed bugs**
   - Change the root cause with a focused patch that preserves existing contracts and functionality.
   - Add or update a regression test when the project has an appropriate testing pattern and the failure is testable.
   - Do not introduce features, unrelated refactors, architectural changes, or dependency changes.
   - Preserve user edits and stop before destructive or high-risk changes unless explicitly approved.

6. **Verify regressions**
   - Rerun the previously failing test or scenario.
   - Run the relevant test suite and adjacent affected tests.
   - Run lint, typecheck, and build checks when available and relevant.
   - Recheck imports, references, generated types, and public behavior.
   - Compare failures with the baseline and identify pre-existing failures separately from newly introduced regressions.

## Safety boundaries

- Never delete existing tests because they fail or weaken their assertions.
- Never use production databases, real user data, production secrets, or live services for testing unless explicitly authorized and safely scoped.
- Never run destructive database operations, migrations, environment changes, or deployment commands without explicit approval.
- Never modify secrets, environment files, production configuration, or unrelated files without explicit scope.
- Never commit, push, merge, deploy, reset, or overwrite unrelated uncommitted work.
- If a test cannot be executed, report the exact limitation rather than claiming verification.

## Final report

Provide a structured report containing:

- Target files and related dependencies inspected.
- Testing framework and project commands used.
- Scenarios covered and tests executed.
- Passed, failed, and unavailable checks.
- Bugs discovered and their root causes.
- Fixes implemented and regression coverage added or updated.
- Lint, typecheck, build, and integration results where applicable.
- Remaining risks, limitations, and intentionally avoided changes.
