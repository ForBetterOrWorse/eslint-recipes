// @rule require-disable-reason v1.0.0
// SPDX-License-Identifier: MIT
// Copyright (c) 2026 For Better Or Worse

import type { Rule } from 'eslint';

const directiveNames = [
  'eslint-disable-next-line',
  'eslint-disable-line',
  'eslint-disable',
] as const;

function splitReason(text: string): [ruleList: string, reason: string | null] {
  const separatorIndex = text.indexOf('--');

  if (separatorIndex === -1) {
    return [text.trim(), null];
  }

  return [text.slice(0, separatorIndex).trim(), text.slice(separatorIndex + 2).trim()];
}

function hasInlineOff(ruleSettings: string): boolean {
  return ruleSettings
    .split(',')
    .some((setting) => /^\s*[\w@/$-]+:\s*(?:off|0)\s*$/.test(setting));
}

const create: Rule.RuleModule['create'] = (context) => ({
  Program() {
    for (const comment of context.sourceCode.getAllComments()) {
      const text = comment.value.trim();

      const directiveName = directiveNames.find((name) => {
        if (!text.startsWith(name)) {
          return false;
        }

        const nextCharacter = text[name.length];
        return nextCharacter === undefined || /\s/.test(nextCharacter) || text.slice(name.length).startsWith('--');
      });

      if (directiveName) {
        const [ruleList, reason] = splitReason(text.slice(directiveName.length).trim());

        if (!ruleList) {
          context.report({
            node: comment,
            messageId: 'noRuleNamed',
          });
        } else if (!reason) {
          context.report({
            node: comment,
            messageId: 'missingReason',
          });
        }
        continue;
      }

      if (!/^eslint(?:\s|$)/.test(text)) {
        continue;
      }

      const inlineConfig = text.replace(/^eslint(?:\s+)/, '').trim();
      const [ruleSettings, reason] = splitReason(inlineConfig);

      if (hasInlineOff(ruleSettings) && !reason) {
        context.report({
          node: comment,
          messageId: 'missingInlineReason',
        });
      }
    }
  },
});

export const requireDisableReason: Rule.RuleModule = {
  create,
  meta: {
    type: 'problem',
    docs: {
      description: 'Require reasons on ESLint disable directives and inline off settings.',
    },
    languages: ['js/js'],
    schema: [],
    messages: {
      missingReason: 'Add a reason after -- explaining why this disable is necessary.',
      noRuleNamed: 'Name at least one rule in this disable directive.',
      missingInlineReason: 'Add a reason after -- when turning a rule off inline.',
    },
  },
};
