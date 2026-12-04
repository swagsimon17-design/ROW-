# Check proof

Command:

```sh
npm run check
```

Prerequisite once: `npm install`

Broken Reset was applied only in the working tree for run 2, then restored with `git checkout -- index.html`. It was never committed.

## Run 1. Pass (working Reset)

Exit code: 0

```
> check
> node check.mjs

PASS step 1, page loads: #count shows "0"
PASS step 2, click Add 1 three times: #count shows "3"
Saved screenshot at count 3 to /agent/repos/ROW-/proof/count-3.png
PASS step 3, click Reset: #count shows "0"
PASS step 4, click Add 1 once more: #count shows "1"
All 4 steps passed.
```

Screenshot at count 3: [count-3.png](count-3.png)

## Run 2. Fail (Reset broken on purpose)

Change for this run only: the Reset handler called `render()` and did not set `count = 0`.

Exit code: 1

```
> check
> node check.mjs

PASS step 1, page loads: #count shows "0"
PASS step 2, click Add 1 three times: #count shows "3"
Saved screenshot at count 3 to /agent/repos/ROW-/proof/count-3.png
FAIL step 3, click Reset: expected #count to show "0", but it shows "3"
```

## Run 3. Pass (Reset restored)

Exit code: 0

```
> check
> node check.mjs

PASS step 1, page loads: #count shows "0"
PASS step 2, click Add 1 three times: #count shows "3"
Saved screenshot at count 3 to /agent/repos/ROW-/proof/count-3.png
PASS step 3, click Reset: #count shows "0"
PASS step 4, click Add 1 once more: #count shows "1"
All 4 steps passed.
```
