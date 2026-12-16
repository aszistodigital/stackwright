// Turns the light formatting StackBot writes (**bold**, *italic*, lists, headings) into
// real elements, so visitors never see the raw symbols. Builds React elements only,
// so nothing in a reply can run as HTML.
const INLINE = /(\*\*|__)(?=\S)([\s\S]*?\S)\1|\*([^\s*](?:[^*\n]*[^\s*])?)\*|`([^`\n]+)`|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g;

function inline(text) {
  const out = [];
  const plain = (s) => { if (s) out.push(s.replace(/\*\*/g, '')); };   // drops a ** that never closed
  let from = 0;
  for (const m of text.matchAll(INLINE)) {
    const [all, , bold, italic, code, label, href] = m;
    if (italic && /\w/.test(text[m.index - 1] || '')) continue;        // 2*3*4 is maths, not italics
    plain(text.slice(from, m.index));
    const key = m.index;
    if (bold) out.push(<strong key={key}>{inline(bold)}</strong>);
    else if (italic) out.push(<em key={key}>{italic}</em>);
    else if (code) out.push(code);
    else out.push(<a key={key} href={href} target="_blank" rel="noopener noreferrer">{label}</a>);
    from = m.index + all.length;
  }
  plain(text.slice(from));
  return out;
}

function blocks(text) {
  const out = [];
  let gap = true;
  for (const line of text.replace(/\r/g, '').replace(/<br\s*\/?>/gi, '\n').split('\n')) {
    const last = out.at(-1);
    if (!line.trim()) { gap = true; continue; }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { gap = true; continue; }   // a divider line
    const bullet = line.match(/^\s*[-*•‣–]\s+(.+)$/);
    const number = line.match(/^\s*(\d{1,2})[.)]\s+(.+)$/);
    const title = line.match(/^\s*#{1,6}\s+(.+?)\s*#*$/);
    if (bullet) {
      if (last?.type === 'ul') last.lines.push(bullet[1]);
      else out.push({ type: 'ul', lines: [bullet[1]] });
    } else if (number) {
      if (last?.type === 'ol') last.lines.push(number[2]);
      else out.push({ type: 'ol', start: Number(number[1]), lines: [number[2]] });
    } else if (title) {
      out.push({ type: 'p', lines: [`**${title[1].replace(/\*\*/g, '')}**`] });
    } else if (last && !gap && last.type !== 'p' && /^\s/.test(line)) {
      last.lines[last.lines.length - 1] += ` ${line.trim()}`;                // a list item that wraps
    } else if (last?.type === 'p' && !gap) {
      last.lines.push(line.trim());
    } else {
      out.push({ type: 'p', lines: [line.trim()] });
    }
    gap = false;
  }
  return out;
}

export default function RichText({ text }) {
  return (
    <div className="rich">
      {blocks(text).map(({ type, start, lines }, i) => {
        if (type === 'p') return <p key={i}>{lines.map((l, j) => <span key={j}>{j > 0 && <br />}{inline(l)}</span>)}</p>;
        const List = type;
        return <List key={i} start={start}>{lines.map((l, j) => <li key={j}>{inline(l)}</li>)}</List>;
      })}
    </div>
  );
}
