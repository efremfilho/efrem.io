// Tira uma captura de tela de cada experimento interativo, para a versão impressa e o PDF.
// Uso: sirva o site (python3 -m http.server 4173 -d <pasta do site>) e rode
//   node _tools/guia/capturar-experimentos.js http://localhost:4173
// As imagens vão para assets/img/guia/experimentos/<caminho do capítulo>/<âncora>.png,
// o endereço que o guia.js procura ao montar a nota de impressão. Rode de novo quando um
// experimento mudar de aparência.
const fs = require('fs');
const { spawnSync } = require('child_process');
const path = require('path');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..', '..');
const DESTINO = path.join(RAIZ, 'assets', 'img', 'guia', 'experimentos');
// Experimentos que mostram mais depois de um clique. A chave é o data-widget.
const PREPARO = {
	// a curva da loss só aparece depois de treinar
	treino: async (el, p) => { await el.$eval('.gw-row button:nth-of-type(2)', (bt) => bt.click()); await p.waitForTimeout(2600); },
	// no papel não há mouse: a captura já mostra os 7 vizinhos que votam num lugar do gráfico
	vizinhos: async (el, p) => {
		await el.$eval('input[type=range]', (r) => { r.value = 7; r.dispatchEvent(new Event('input', { bubbles: true })); });
		const bb = await (await el.$('svg.gk-main')).boundingBox();
		await p.mouse.move(bb.x + bb.width * 0.52, bb.y + bb.height * 0.5);
		await p.waitForTimeout(300);
	}
};

(async () => {
	const base = (process.argv[2] || 'http://localhost:4173').replace(/\/$/, '');
	// CHROMIUM_PATH: use quando o navegador instalado não for o da versão do Playwright desta pasta.
	const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
	const ctx = await b.newContext({ viewport: { width: 760, height: 1100 }, deviceScaleFactor: 1.5, colorScheme: 'light', reducedMotion: 'reduce' });
	const p = await ctx.newPage();
	let total = 0;
	for (const home of ['/ia/', '/ai/']) {
		await p.goto(base + home, { waitUntil: 'networkidle' });
		const capitulos = await p.$$eval('a.g-chapter', (as) => [...new Set(as.map((a) => new URL(a.href).pathname))]);
		for (const cap of capitulos) {
			await p.goto(base + cap, { waitUntil: 'networkidle' });
			await p.evaluate(() => document.fonts.ready);
			// barras fixas (progresso de leitura, navegação) não entram na captura
			await p.evaluate(() => document.querySelectorAll('body *').forEach((e) => {
				const pos = getComputedStyle(e).position;
				if (pos === 'fixed' || pos === 'sticky') e.style.setProperty('display', 'none', 'important');
			}));
			const ancoras = await p.$$eval('.gw.gw-js[data-anchor]', (els) => els.map((e) => e.getAttribute('data-anchor')));
			for (const a of ancoras) {
				const el = await p.$('[data-anchor="' + a + '"]');
				await el.scrollIntoViewIfNeeded();
				await p.waitForTimeout(400);
				const preparo = PREPARO[await el.getAttribute('data-widget')];
				if (preparo) await preparo(el, p);
				const saida = path.join(DESTINO, cap, a + '.png');
				fs.mkdirSync(path.dirname(saida), { recursive: true });
				await el.screenshot({ path: saida, animations: 'disabled' });
				await p.mouse.move(0, 0);
				total++;
				console.log(path.relative(RAIZ, saida));
			}
		}
	}
	await b.close();
	console.log('capturas: ' + total);
	const r = spawnSync('python3', [path.join(__dirname, 'otimizar-capturas.py'), DESTINO], { stdio: 'inherit' });
	if (r.status !== 0) console.log('aviso: não otimizei as capturas (precisa de python3 com Pillow)');
})();
