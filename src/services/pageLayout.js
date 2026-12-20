// All coordinates here start in the visible, rotated page used by PDF.js.
export function cropVisiblePage(page, box) {
  const crop = page.getCropBox();
  const media = page.getMediaBox();
  const left = Math.max(crop.x, media.x);
  const bottom = Math.max(crop.y, media.y);
  const width = Math.min(crop.x + crop.width, media.x + media.width) - left;
  const height = Math.min(crop.y + crop.height, media.y + media.height) - bottom;
  const { x, y, w, h } = box;
  const rotation = (page.getRotation().angle % 360 + 360) % 360;
  const [u, v, a, b] = {
    0: [x, 100 - y - h, w, h],
    90: [y, x, h, w],
    180: [100 - x - w, y, w, h],
    270: [100 - y - h, 100 - x - w, h, w],
  }[rotation];
  page.setCropBox(left + width * u / 100, bottom + height * v / 100,
    width * a / 100, height * b / 100);
}

export function fitSlide(width, height, layout) {
  const slideHeight = layout === 'LAYOUT_4x3' ? 7.5 : 5.625;
  const scale = Math.min(10 / width, slideHeight / height);
  const w = width * scale;
  const h = height * scale;
  return { x: (10 - w) / 2, y: (slideHeight - h) / 2, w, h };
}

// PDF.js resolves direction within a run, but some PDFs store each Arabic
// glyph as its own run in left-to-right drawing order.
function readLine(items) {
  const rtl = items.filter(item => item.dir === 'rtl' && item.str.trim());
  const runs = [...items];
  if (rtl.length > 1 && rtl[0].x < rtl.at(-1).x) {
    // Keep embedded Latin words and numeric tokens intact.
    const first = runs.indexOf(rtl[0]);
    const last = runs.indexOf(rtl.at(-1));
    const groups = [];
    for (const run of runs.slice(first, last + 1)) {
      if (run.dir === 'rtl' || !run.str.trim() || !groups.at(-1)?.latin) {
        groups.push({ latin: run.dir !== 'rtl' && !!run.str.trim(), parts: [run] });
      } else groups.at(-1).parts.push(run);
    }
    runs.splice(first, last - first + 1, ...groups.reverse().flatMap(group => group.parts));
  }
  return runs.map(run => run.str).join('')
    .replace(/[\ufb50-\ufdff\ufe70-\ufefc]/gu, glyph => glyph.normalize('NFKC'));
}

export function textLines(items) {
  const lines = [];
  let runs = [];
  for (const item of items) {
    if (item.str) runs.push({ str: item.str, dir: item.dir, x: item.transform?.[4] });
    if (item.hasEOL) {
      lines.push(readLine(runs));
      runs = [];
    }
  }
  if (runs.length) lines.push(readLine(runs));
  return lines.join('\n').trim();
}

// Cluster baselines and use actual right edges to distinguish word gaps from cells.
export function tableRows(items, viewport) {
  const runs = items.filter(it => it.str?.trim()).map(it => {
    const [x, y] = viewport.convertToViewportPoint(it.transform[4], it.transform[5]);
    return { x, y, end: x + it.width, parts: [{ str: it.str, dir: it.dir, x }], height: it.height || 10 };
  }).sort((a, b) => a.y - b.y);
  const lines = [];
  for (const run of runs) {
    if (!lines.length || run.y - lines.at(-1)[0].y > run.height * 0.35) lines.push([]);
    lines.at(-1).push(run);
  }
  const rows = lines.map(line => {
    const cells = [];
    for (const run of line.sort((a, b) => a.x - b.x)) {
      const last = cells.at(-1);
      if (!last || run.x - last.end > Math.max(5, run.height * 0.75)) cells.push(run);
      else {
        const gap = run.x - last.end > 1 ? ' ' : '';
        if (gap) last.parts.push({ str: gap });
        last.parts.push(...run.parts);
        last.end = Math.max(last.end, run.end);
      }
    }
    return cells;
  });
  // A complete row establishes column order even if numeric values align right.
  const anchors = rows.reduce((best, row) => row.length > best.length ? row : best, []);
  return rows.map(cells => {
    const row = [];
    let column = 0;
    cells.forEach((cell, index) => {
      const lastPossible = anchors.length - (cells.length - index);
      const distance = anchor => Math.min(Math.abs(anchor.x - cell.x), Math.abs(anchor.end - cell.end));
      while (column < lastPossible && distance(anchors[column + 1]) < distance(anchors[column])) column++;
      row[column++] = readLine(cell.parts).trim();
    });
    return row;
  });
}

export function parsePageNumbers(input, count) {
  const selected = new Set();
  if (!input?.trim() || !Number.isSafeInteger(count) || count < 1) return selected;
  for (const part of input.split(',')) {
    const match = part.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/);
    if (!match) return new Set();
    const a = Number(match[1]);
    const b = Number(match[2] ?? match[1]);
    if (Math.min(a, b) < 1 || Math.max(a, b) > count) return new Set();
    for (let page = Math.min(a, b); page <= Math.max(a, b); page++) selected.add(page);
  }
  return selected;
}
