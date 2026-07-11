# AA Academy Project Rules

## Project Purpose

AA Academy is a static, single-page amino-acid recall trainer for medical students. Preserve the hard-edged Mondrian visual language while keeping the training workflow compact and usable on desktop and portrait phones.

## Architecture

- `index.html` contains the application markup, styles, amino-acid data, state, and interaction logic.
- `assets/structures/svg/` is the primary online structure-image source; PNG files are fallbacks.
- Progress, wrong items, onboarding state, question queues, and seen-version state use browser `localStorage`.
- GitHub Pages is static hosting only. Data is local to each browser/device and is not shared between classmates.

## Classification Contract

- Classification questions use one explicit dimension: side-chain polarity/charge.
- Allowed answers are `非极性疏水`, `极性不带电`, `酸性（通常带负电）`, and `碱性（通常带正电）`.
- Structural properties such as `芳香族`, `含硫`, `酰胺`, and `咪唑环` are separate tags, not peer answers in the polarity question.
- Tyrosine is represented as `极性不带电` with the structural tag `芳香族`.
- When changing medical content, state the teaching convention and verify edge cases against authoritative biochemistry sources.

## Behavioral Contracts

- Fixed modes use a without-replacement queue; an amino acid must not repeat before the active pool is exhausted.
- Mixed mode must cover the active amino-acid pool once before repeating an amino acid, while avoiding duplicate amino-acid/question-type combinations until the queue is exhausted.
- Changing mode, filter, wrong-only mode, or resetting the round invalidates and rebuilds the queue.
- A release notice appears once per `APP_VERSION`; onboarding appears once but remains replayable from Settings.
- Phone drawers cover the full viewport and must not leave black empty blocks beneath content.

## Verification

Run:

```powershell
& 'D:\AI space\tools\bin\playwright-node.cmd' 'tests\aa-academy.spec.cjs'
& 'D:\AI space\tools\bin\playwright-node.cmd' 'tests\right-drawer-layout.spec.cjs'
```

Expected output contains `PASS` from both scripts. The main regression test writes screenshots under `tests/artifacts/`.

## Safety And Publishing

- Do not remove structure assets without checking all 20 SVG/PNG pairs.
- Do not change the `localStorage` schema without a backward-compatible loader.
- Do not commit generated screenshots unless they are intentionally needed for review.
- `git push`, GitHub Pages changes, and public publishing require explicit user confirmation.

