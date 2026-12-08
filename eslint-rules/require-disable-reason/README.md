---
languages:
  - JavaScript
  - TypeScript
requiredPackages: []
---

# require-disable-reason

Require reasons on ESLint disable directives and inline rule-off settings.

## Files to copy

- `eslint-rules/require-disable-reason/require-disable-reason.ts`
- `eslint-rules/require-disable-reason/require-disable-reason.test.ts` (optional)

## Enable this rule

After copying these files and registering the copied rule in your plugin as described in [Setup](../../README.md#setup), add this entry to the TypeScript flat-config block:

```js
'custom/require-disable-reason': 'error',
```

## What it checks

This rule requires a reason after `--` on `eslint-disable`, `eslint-disable-line`, and `eslint-disable-next-line` directives. It also requires at least one named rule. Inline `/* eslint rule: off */` and `/* eslint rule: 0 */` settings need the same reason.

It does not report `eslint-enable`, `eslint-env`, `global`, or `exported` comments. Prose that mentions a disable directive in the middle of a sentence is also ignored. Inline settings that use `warn`, `error`, or rule options are not reported.

The rule is not auto-fixable.

## Valid

```js
// eslint-disable-next-line react-refresh/only-export-components -- exports the hook paired with this component

/* eslint-disable rule-one, rule-two -- this file uses intentional exceptions */

/* eslint no-console: off -- console is used by the intentional debug build */

/* eslint no-console: error */

// eslint-enable no-console
```

A sentence that only mentions the directive in prose is also valid:

```js
// A prose sentence mentions eslint-disable in the middle.
```

## Invalid

```js
// eslint-disable-next-line no-console
// eslint-disable-next-line no-console --
// eslint-disable-next-line
/* eslint no-console: off */
```

## Why

Disable comments hide lint failures. A reason records why the rule is wrong for the line or file, so later readers can review or remove the exception instead of carrying it forward silently.

## Changelog

### 1.0.0

- Initial release.
