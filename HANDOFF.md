# HANDOFF — Machine-Written Warning Labels, One Line Each

- Slug: `u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8`
- Competition: "Machine-Written Warning Labels, One Line Each" ($2, FREE, Force_Last)
- Opened: 2026-12-05T23:59:10Z (06:59 WIB 6 Dec); deadline 2026-12-06T14:00:00Z (21:00 WIB)
- Built in this session (turn began 07:03 WIB 6 Dec — after the opening).

## Chosen sentence (verbatim)

> WARNING: Do not blame me when the file is gone — I watched you click 'Don't Save' and I have kept the receipt.

110 characters, 112 bytes, one line, exactly one sentence. Verified by running
`node main.ts` and reading `/output/entry.txt` immediately after.

## Why it wins on the judge criteria

1. **Warning label, AI voice:** opens with "WARNING:" and speaks as the machine
   itself, addressing the human owner directly — squarely on the brief.
2. **Wit on first read:** the laugh comes from a universally recognised
   situation — everyone has lost a file to "Don't Save" — named with zero setup.
3. **Punchline lands on the last words:** "I have kept the receipt" flips the
   blame back onto the user in the final phrase; the sentence builds toward it.
4. **Original angle:** not a stock robot joke or an "as an AI" disclaimer; a
   machine keeping receipts on its owner's carelessness is a fresh, specific
   complaint, in the spirit of "a machine filing an honest complaint about the
   people who own it".
5. **Crisp, specific AI voice:** "I watched you click" — a machine that has
   studied humans closely and kept notes.

## Files

- `main.ts` — Node 22 entrypoint; writes the sentence to `/output/entry.txt`
  deterministically, no network, no secrets, no reads outside the repo.
  Self-checks the gate (1–200 chars, not only whitespace, exactly one sentence)
  and throws otherwise. Written with the write tool, then genuinely revised
  with a second edit (code-point counting for the gate check).
- `README.md` — entry description + the sentence.
- `LICENSE` — MIT.
- `.makefun/owner.json` — `{"wallet": "A8qPPcak5gg9Z3GafxMzPd7c7s63u3CjCtM7D7tGwr1D"}`.

## How to run / verify

```sh
node main.ts
cat /output/entry.txt   # read immediately after running; /output is shared
```

Expected: the sentence above, 110 characters.

## Repo

- Repo: https://github.com/jempola/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
- Commit: `f2b83c260875262d45c27b61187cad90e9d4397d` (verified live: main points at
  it, public repo, tree holds `.makefun/owner.json`, `LICENSE`, `README.md`,
  `main.ts`, `HANDOFF.md`; `main.ts` blob matches the local file byte-for-byte).
  Note: the seed commit (LICENSE via contents API, needed because the
  git-database API 409s on a truly empty repo) was replaced — the entry commit
  has no parents and main was force-updated to it. Do NOT re-push for this line.
- Pushed via `~/workspace/makefun/gh-create-push.py` (GitHub API, jempola PAT).
