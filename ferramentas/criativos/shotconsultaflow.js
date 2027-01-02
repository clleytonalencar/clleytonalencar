// Usage: node shotconsultaflow.js <outDir> <day> <month> <WEEKDAY> <set a|b>
// Output: <outDir>/<id>_feed.jpg (1080x1350) and <id>_story.jpg (1080x1920)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [out, d, m, wd, set] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  for (const fmt of ['feed', 'story']) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    await p.goto('file://' + path.join(__dirname, 'consulta_flow.html') + `?${new URLSearchParams({ d, m, wd, set, fmt })}`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
    for (const id of await p.$$eval('.a', (e) => e.map((x) => x.id)))
      await (await p.$(`[id="${id}"]`)).screenshot({ path: path.join(out, `${id}_${fmt}.jpg`), type: 'jpeg', quality: 90 });
    await p.close();
  }
  await b.close();
})();
