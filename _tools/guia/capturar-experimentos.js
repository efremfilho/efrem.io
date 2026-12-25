// Tira uma captura de tela de cada experimento interativo, para a versão impressa e o PDF.
// Uso: sirva o site (python3 -m http.server 4173 -d <pasta do site>) e rode
//   node _tools/guia/capturar-experimentos.js http://localhost:4173            (todos)
//   node _tools/guia/capturar-experimentos.js http://localhost:4173 kmeans,vizinhos (só estes)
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
		// a imagem precisa caber numa página: a legenda vira duas colunas e sai o que só serve para mexer
		await el.evaluate((e) => {
			const leg = e.querySelector('.gv-legend');
			e.querySelector('.gk-top').after(leg);
			leg.style.margin = '12px 0';
			leg.querySelector('ul').style.cssText = 'grid-template-columns:1fr 1fr;gap:6px 20px';
			e.querySelectorAll('.gv-paint, .gk-edit').forEach((x) => x.remove());
		});
	},
	kmeans: async (el) => {
		await el.evaluate((e) => {
			e.querySelectorAll('.gk-edit').forEach((x) => x.remove());
			e.querySelector('.gk-minis').style.gridTemplateColumns = 'repeat(6, minmax(0, 1fr))';
			e.querySelectorAll('.gk-mini').forEach((m) => { m.style.padding = '4px'; });
		});
	},
	// sem rodar, os dois quadros ficam vazios; o sorteio é fixo para a imagem não mudar a cada captura
	dado: async (el, p) => {
		await el.evaluate(() => { let n = 7; Math.random = () => (n = (n * 16807) % 2147483647) / 2147483647; });
		await el.$eval('.gw-row button:nth-of-type(2)', (bt) => bt.click());
		await p.waitForTimeout(300);
	},
	// código inteiro, sem rolagem lateral, parado na segunda linha da lista: a primeira que passa do limite
	loop: async (el, p) => {
		await el.$eval('.gw-grid2', (g) => { g.style.gridTemplateColumns = '1fr'; });
		for (let k = 0; k < 2; k++) await el.$eval('.gw-row button:nth-of-type(1)', (bt) => bt.click());
		await p.waitForTimeout(300);
	},
	// as três regras ligadas por OU: a lista do time
	logica: async (el, p) => {
		await el.evaluate((e) => e.querySelectorAll('.gw-checks')[0].querySelectorAll('input:not(:checked)').forEach((i) => i.click()));
		await p.waitForTimeout(200);
	},
	// uma branch juntada e outra com o pull request aberto
	git: async (el, p) => {
		const clicar = (n) => el.$eval('.gw-row button:nth-of-type(' + n + ')', (bt) => bt.click());
		for (const n of [1, 2, 2, 3, 4, 1, 2, 3]) await clicar(n);
		await p.waitForTimeout(300);
	},
	// no papel, o mapa só diz alguma coisa depois do treino
	reforco: async (el, p) => {
		await el.$eval('.gk-side .gw-row button:nth-of-type(2)', (bt) => bt.click());
		await p.waitForTimeout(600);
		await el.evaluate((e) => e.querySelectorAll('.gv-paint').forEach((x) => x.remove()));
	}
};

(async () => {
	const so = (process.argv[3] || '').split(',').filter(Boolean);
	const base = (process.argv[2] || 'http://localhost:4173').replace(/\/$/, '');
	// CHROMIUM_PATH: use quando o navegador instalado não for o da versão do Playwright desta pasta.
	const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
	const ctx = await b.newContext({ viewport: { width: 760, height: 1100 }, deviceScaleFactor: 1.5, colorScheme: 'light', reducedMotion: 'reduce' });
	const p = await ctx.newPage();
	let total = 0;
	const novas = [];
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
				if (so.length && !so.includes(await el.getAttribute('data-widget'))) continue;
				await el.scrollIntoViewIfNeeded();
				await p.waitForTimeout(400);
				const preparo = PREPARO[await el.getAttribute('data-widget')];
				if (preparo) await preparo(el, p);
				const saida = path.join(DESTINO, cap, a + '.png');
				fs.mkdirSync(path.dirname(saida), { recursive: true });
				await el.screenshot({ path: saida, animations: 'disabled' });
				await p.mouse.move(0, 0);
				total++;
				novas.push(saida);
				console.log(path.relative(RAIZ, saida));
			}
		}
	}
	await b.close();
	console.log('capturas: ' + total);
	const r = spawnSync('python3', [path.join(__dirname, 'otimizar-capturas.py'), ...novas], { stdio: 'inherit' });
	if (r.status !== 0) console.log('aviso: não otimizei as capturas (precisa de python3 com Pillow)');
})();
