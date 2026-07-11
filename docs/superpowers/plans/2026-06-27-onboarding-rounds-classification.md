# AA Academy Onboarding, Rounds, and Classification Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve classification accuracy, prevent duplicate questions within a round, clarify navigation, and add onboarding plus versioned update notices.

**Architecture:** Keep the existing self-contained `index.html` application and extend its state with explicit classification fields, a serializable question queue, and version/onboarding flags. Reuse one modal shell for help and release notes, while the tour uses a lightweight spotlight overlay targeting existing controls.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, `localStorage`, Playwright.

**Status:** Completed and regression-tested on 2026-06-27.

---

### Task 1: Classification model and assertions

**Files:**
- Modify: `index.html`
- Create: `tests/aa-academy.spec.cjs`

- [x] Add a Playwright test that opens the app, selects desktop layout, enters classification mode, and asserts the four answer labels are `非极性疏水`, `极性不带电`, `酸性（通常带负电）`, and `碱性（通常带正电）`.
- [x] Add a test-side data assertion that Tyrosine has polarity class `极性不带电` and structure class `芳香族`.
- [x] Run `D:\AI space\tools\bin\playwright-node.cmd tests\aa-academy.spec.cjs`; confirm the new assertions fail.
- [x] Add `polarityClass` and `structureClass` to each amino acid, update classification builders/options, and expose both fields in the profile explanation.
- [x] Run the test and confirm classification assertions pass.

### Task 2: No-repeat round queue

**Files:**
- Modify: `index.html`
- Modify: `tests/aa-academy.spec.cjs`

- [x] Add a browser test that records 20 classification prompts and asserts 20 unique amino-acid names.
- [x] Run the test and confirm it fails under replacement sampling.
- [x] Implement Fisher-Yates shuffle, queue signatures, queue generation, sequential consumption, and queue reset on mode/filter/wrong-only changes.
- [x] Persist queue identities and cursor in `aa_academy_v2`; validate restored entries against current data before use.
- [x] Run the test and confirm all 20 fixed-mode prompts are unique.

### Task 3: Navigation labels and onboarding

**Files:**
- Modify: `index.html`
- Modify: `tests/aa-academy.spec.cjs`

- [x] Add tests for the visible labels `设置与帮助`, `学习资料`, and the presence of a replay-guide control.
- [x] Add semantic two-line desktop labels and concise phone labels without changing drawer behavior.
- [x] Add a three-step spotlight tour with Next, Skip, Finish, responsive target positioning, and Escape handling.
- [x] Persist `onboardingCompleted`; trigger the tour after the first layout selection and expose replay from settings.
- [x] Verify desktop and phone screenshots contain no overlap or horizontal overflow.

### Task 4: Release notes and version notice

**Files:**
- Modify: `index.html`
- Modify: `CHANGELOG.md`
- Modify: `tests/aa-academy.spec.cjs`

- [x] Add tests that clear storage, seed an old `lastSeenVersion`, reload, and assert the update card appears once.
- [x] Add `APP_VERSION`, structured release notes, a reusable information modal, and an update-log button in settings.
- [x] Store `lastSeenVersion` when the user dismisses the card; suppress a second automatic display for the same version.
- [x] Merge latest release highlights into the first-user welcome flow so update and onboarding modals never stack.
- [x] Update `CHANGELOG.md` with the user-visible release.

### Task 5: Regression and visual verification

**Files:**
- Modify: `tests/aa-academy.spec.cjs`

- [x] Run the complete Playwright test at desktop 1440×900.
- [x] Run the complete Playwright test at phone 390×844.
- [x] Verify SVG structure images return natural dimensions and no fallback error text appears.
- [x] Check browser console errors, horizontal overflow, drawer clickability, answer submission, reset, and wrong-item mode.
- [x] Review `git diff --check` and `git status --short`; do not push without explicit user confirmation.
