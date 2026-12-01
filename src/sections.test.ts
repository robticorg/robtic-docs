import { describe, expect, test } from 'bun:test';
import { sectionsOf } from './sections.ts';

const body = `Intro text with a [link](/discord/ai).

## Turn it on

Open **Settings**.

\`\`\`js
## not a heading
\`\`\`

### Who can use it

Members with a role.

## Turn it on

Same title again.
`;

describe('search-full sections', () => {
    const s = sectionsOf(body);
    test('the intro, then one section per ## / ### heading', () => {
        expect(s.map((x) => x.heading)).toEqual(['', 'Turn it on', 'Who can use it', 'Turn it on']);
    });
    test('anchors match the rendered page (repeats get -1)', () => {
        expect(s.map((x) => x.id)).toEqual(['', 'turn-it-on', 'who-can-use-it', 'turn-it-on-1']);
    });
    test('plain text, code left out, links keep their words', () => {
        expect(s[0]!.text).toBe('Intro text with a link.');
        expect(s[1]!.text).toBe('Open Settings.');
        expect(s[1]!.text).not.toContain('not a heading');
    });
});
