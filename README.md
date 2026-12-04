# Click counter

[index.html](index.html) is a one-page click counter. The count starts at 0. **Add 1** adds one to the count, and **Reset** sets the count back to 0.

## Use the counter

Open `index.html` in a browser. The page needs no build step and no install.

## Check the counter in Chrome

The check needs Node.js 20 or later and Google Chrome. It drives the Chrome that is already installed, so it downloads no browser.

Install the dependencies once:

```sh
npm install
```

Run the check:

```sh
npm run check
```

The check opens `index.html` in headless Chrome, clicks the buttons, and reads the text of `#count` after each step:

1. The page loads and shows 0.
2. **Add 1**, clicked three times, shows 3.
3. **Reset** shows 0.
4. **Add 1**, clicked once more, shows 1.

The command exits 0 when all four steps pass. When a step fails, the command prints that step and what `#count` showed, then exits 1. Each run saves a screenshot of the page at count 3 to `proof/count-3.png`.

Recorded pass, intentional Reset failure, and restored pass outputs live in [proof/RUNS.md](proof/RUNS.md).

The other `.html` files, `topbar.js`, and `BUILD_DASHBOARD.md` are left over from an earlier dashboard. The counter does not use them.
