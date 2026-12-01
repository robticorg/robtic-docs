// A page cut into sections for search-full.json (Robtic AI's meaning-based search reads it): the intro, then one
// section per ## or ### heading, with the same anchor ids the rendered page gives its headings.

export const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
export const plain = (md: string) => md.replace(/```[\s\S]*?```/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#>*_`|-]/g, ' ').replace(/\s+/g, ' ').replace(/\s+([.,;:!?])/g, '$1').trim();

export interface Section { heading: string; id: string; text: string }

export function sectionsOf(body: string): Section[] {
    const out: { heading: string; id: string; lines: string[] }[] = [{ heading: '', id: '', lines: [] }];
    const used = new Map<string, number>();
    let fence = false;
    for (const line of body.split(/\r?\n/)) {
        if (/^\s*```/.test(line)) fence = !fence;
        const h = fence ? null : /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
        if (h) {
            // Every heading counts toward the page's ids (as the renderer does); only ## and ### start a section.
            const raw = h[2]!;
            let id = slug(raw);
            const n = used.get(id) ?? 0;
            used.set(id, n + 1);
            if (n) id = `${id}-${n}`;
            const level = h[1]!.length;
            if (level === 2 || level === 3) {
                out.push({ heading: raw.replace(/[`*_]/g, ''), id, lines: [] });
                continue;
            }
        }
        out[out.length - 1]!.lines.push(line);
    }
    return out
        .map((s) => ({ heading: s.heading, id: s.id, text: plain(s.lines.join('\n')) }))
        .filter((s, i) => i > 0 || s.text);
}
