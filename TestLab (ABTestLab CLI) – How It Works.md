# TestLab (ABTestLab CLI) – How It Works

A local-first CLI for building, previewing and packaging A/B tests. You write code in your own editor; the CLI compiles it, serves it to the browser, and refreshes the page on every save. When the test is ready, it produces plain JS/CSS files you can paste into any testing tool (AB Tasty, VWO, Dynamic Yield, Kameleoon, and others).

## 1. The problem it solves

Testing tools give you a small code editor and a script field. That is fine for a ten-line patch, and painful for anything larger:

- No version control, no linting, no autocomplete, no multi-file structure.
- Every change means saving in the tool and reloading the page.
- Large tests become one giant file that nobody can maintain.
- Targeting, QA and variations are scattered across the tool's UI.

TestLab moves all authoring to your machine, then exports a clean result back into the tool.

## 2. Quick start

```bash
npm install               # install dependencies
npm run cli init          # one-time: creates settings.json, skeleton/ and local assets
npm run cli create        # create a website, test and variation
npm run cli start         # start the local server and preview a test
```

Then add a snippet to a browser extension that injects user scripts (for example "User JavaScript and CSS"). It loads two scripts from the local server (`http://localhost:3000/ab-pilot-script.js` and `ab-test-script.js`) into any page you visit, so your local code runs on the live site. The full snippet is in the project README.

Running `npm run cli` with no arguments opens an interactive menu with search. Shortcuts also work: `s` (start), `b` (build), `c` (create), `i` (init), `set` (settings), `e` (exit).

## 3. Project layout

Everything you author lives under `websites/`:

```
websites/
└── <website>/
    └── <test>/                 e.g. CRO-47
        ├── info.json           test id, type, website, variation list, timestamps
        ├── targeting/          when the test should activate
        ├── control/            variation folder
        └── vA/                 variation folder
            ├── index.js        entry file
            ├── style.scss      entry stylesheet
            ├── info.json
            ├── src/            modules (see section 5)
            ├── styles/         SCSS partials
            └── compiled/       generated output – never edit by hand
```

The CLI itself lives in `core/` (commands, server, bundler, templates). Two other files sit at the project root: `settings.json` (behaviour switches) and `history.json` (recently run tests, used by "Latest Test").

## 4. Commands

| Command | What it does |
| --- | --- |
| `init` | One-time setup. Creates `settings.json`, copies templates into `skeleton/`, downloads the socket.io client. Re-run it after changing the templates. |
| `create` | Guided creation of a website, a test, or a variation. |
| `start` | Starts the local server and a test. Options: latest test, history, single test, group tests. |
| `build` | Produces upload-ready files for a variation. |
| `settings` | Toggles reload behaviour, UI, history size and which build files to generate. |

From the variation menu you can also start a variation, view test details, build, copy a variation to another test, rename it, or remove it.

### Test types

| Type | Use |
| --- | --- |
| A/B | Compare a control with one or more variations |
| AA | Identical variations, to validate the setup |
| Multi-touch | Several touchpoints, each with its own variations and targeting |
| Patch | Small change deployment |

## 5. Writing a test the modular way

Each new variation is scaffolded like this:

```
vA/
├── index.js                  imports + boot order only
├── style.scss                one @use line per partial
├── src/
│   ├── config.js             selectors and constants
│   ├── utils/waitForElem.js  shared helpers
│   └── features/             one file per feature
└── styles/                   _feature.scss partials
```

The entry file wires features together:

```js
import testInfo from "./info.json";
import {waitForElem} from "./src/utils/waitForElem.js";
import {SELECTORS} from "./src/config.js";
import {initDimensionsLink} from "./src/features/dimensions-link.js";
import {initTabGoals} from "./src/features/tab-goals.js";

(() => {
    waitForElem(SELECTORS.body, () => {
        initTabGoals();
        initDimensionsLink();
    });
})();
```

Guidelines that keep large tests maintainable:

- One feature, one file, one exported `init…()` function.
- Selectors and constants in `config.js`, never scattered through features.
- Shared helpers in `src/utils/` so they are written once.
- Never `export` from the entry `index.js`. The build reports an error if you do.
- Use unique top-level names across modules. If two modules declare the same name, the bundler renames one (`init$1`), which works but reads worse.

## 6. What happens when you save a file

1. **Watch.** The server watches every variation folder. A change to any `.js`, `.json` or `.scss` file inside it (including `src/` and `styles/`) triggers a rebuild of that variation. Files in `compiled/` are ignored as inputs.
2. **Compile.** Rollup follows the `import`s from `index.js` and merges the modules in dependency order. Sass compiles `style.scss` and its `@use` partials. The result is written to `compiled/index.js` and `compiled/style.css`.
3. **Push.** The server emits a socket.io event with the new JS or CSS to every connected page.
4. **Apply.** The injected browser script applies the update. With `cssReload` / `jsReload` set to false, the update is applied in place; with true, the page reloads.

If compilation fails (syntax error, bad import, `export` in the entry), the error is printed in the terminal and the last good `compiled/` files stay in place.

### Why the output is a single plain script

Testing tools cannot run ES modules, so the bundler emits one self-contained IIFE:

```js
(function () {
    var testInfo = {...};            // info.json
    function waitForElem(...) {...}  // src/utils
    const SELECTORS = {...};         // src/config.js
    function initTabGoals() {...}    // src/features
    (() => { ... })();               // index.js boot code
})();
```

There is no `import` or `export`, no minification in the working copy, comments are kept, and nothing leaks onto `window` (for example, a JSON `name` field can no longer overwrite `window.name`). You can paste it straight into a tool's editor.

## 7. Targeting

Each test has a `targeting/` folder that decides when the variation should run. Three kinds are supported:

- **URL checker** – match the page URL.
- **Element checker** – activate when specific elements exist.
- **Custom JS** – an `activator(active)` function that returns `true`, or calls `active(true)` later (for example on a click). By default it waits up to one hour.

The local server evaluates these rules, so you can reproduce the tool's activation behaviour before uploading.

## 8. Building for upload

`build` writes to the variation's `build/` folder. Which files are produced is controlled by `settings.json`:

| Setting | Output |
| --- | --- |
| `generatePureJS` | `index.js` (formatted) |
| `generateMinifiedJS` | `index.min.js` |
| `generatePureCSS` / `generateMinifiedCSS` | `styles.css` / `styles.min.css` |
| `generateJSWithCSS` | `index.with-css.js` (JS that injects the CSS) |
| `generateMinifiedJSWithCSS` | `index.with-css.min.js` |

Use the with-css files when your tool only has a JS field.

## 9. Settings

| Setting | Meaning |
| --- | --- |
| `cssReload` | Reload the page on CSS change (false = hot-apply) |
| `jsReload` | Reload the page on JS change (false = hot-apply) |
| `displayUI` | Show the helper UI overlay in the browser |
| `maxHistoryRecords` | How many recent tests to remember |
| `bundler.*` | Which build files to generate (section 8) |

## 10. Advantages

**Authoring quality**

- Real multi-file structure: features, helpers and styles each have a home, so a 2,000-line test stays navigable.
- Your own editor: linting, formatting, autocomplete, search across files, Git history and code review.
- SCSS with partials instead of one long stylesheet.

**Speed**

- Save in the editor and see the change in the browser, with no copy-paste into a tool and no manual reload.
- One-click switching between tests, variations and history.

**Reliability**

- The same bundle you preview is the bundle you build, so there is no "worked locally, broke in the tool" translation step.
- Isolated IIFE output avoids collisions with the site's own globals.
- Build errors are reported immediately, and the last working output is preserved.

**Consistency across the team**

- Every test starts from the same template, with the same naming, folder layout and helper functions.
- Tests are plain files, so they can be versioned, copied between tests (`Copy Variation`), and reviewed like any other code.

**Tool independence**

- Output is plain JS and CSS, so the same test can be moved between testing platforms.
- Targeting can be rehearsed locally before it is configured in the tool.

## 11. Known limits

- Variations created before the modular template stay single-file; they keep working and can be migrated by hand.
- A new module file only takes effect once something imports it. Adding the import to `index.js` is the save that triggers the rebuild.
- The live preview needs the browser extension snippet and the CLI server running on the same machine.
- Run `npm run cli init` again after changing anything in `core/templates/`, because new variations are copied from `skeleton/`.

## 12. A typical session

1. `npm run cli create` → pick the website → create the test → create variation `vA`.
2. `npm run cli start` → run the single test.
3. Open the site in the browser; the extension loads your local code.
4. Add features under `src/features/`, import them in `index.js`, save, and watch the page update.
5. `npm run cli build` → copy `index.js` (or `index.with-css.js`) into the testing tool.
