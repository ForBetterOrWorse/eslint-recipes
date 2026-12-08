// @rule require-disable-reason v1.0.0 test
// SPDX-License-Identifier: MIT
// Copyright (c) 2026 For Better Or Worse

import { RuleTester } from 'eslint';
import tseslint from 'typescript-eslint';
import { describe, it } from 'vitest';
import { requireDisableReason } from './require-disable-reason';

RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const tester = new RuleTester({
  languageOptions: {
    parser: tseslint.parser,
  },
});

describe('require-disable-reason', () => {
  tester.run('require-disable-reason', requireDisableReason, {
    valid: [
      {
        code: '// eslint-disable-next-line no-console -- exports the hook paired with this component',
      },
      {
        code: '/* eslint-disable no-console, eqeqeq -- this file uses intentional exceptions */',
      },
      {
        code: '// eslint-enable no-console',
      },
      {
        code: '/* eslint no-console: error */',
      },
      {
        code: '/* eslint no-console: warn */',
      },
      {
        code: '/* eslint no-console: off -- console is used by the intentional debug build */',
      },
      {
        code: '/* eslint no-console: 0 -- console is used by the intentional debug build */',
      },
      {
        code: '// A prose sentence mentions eslint-disable in the middle.',
      },
    ],
    invalid: [
      {
        code: '// eslint-disable-next-line no-console',
        errors: [{ messageId: 'missingReason' }],
      },
      {
        code: '// eslint-disable-next-line no-console -- ',
        errors: [{ messageId: 'missingReason' }],
      },
      {
        code: '// eslint-disable-next-line',
        errors: [{ messageId: 'noRuleNamed' }],
      },
      {
        code: '// eslint-disable-next-line -- console is used intentionally',
        errors: [{ messageId: 'noRuleNamed' }],
      },
      {
        code: '/* eslint no-console: off */',
        errors: [{ messageId: 'missingInlineReason' }],
      },
      {
        code: '/* eslint no-console: 0 */',
        errors: [{ messageId: 'missingInlineReason' }],
      },
    ],
  });
});
