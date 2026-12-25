// Gera um PDF A4 de uma página usando o CSS de impressão. Uso: node pdf.js <url> <saida.pdf>
const { chromium } = require('playwright');
(async () => {
	const [url, out] = process.argv.slice(2);
	// CHROMIUM_PATH: use quando o navegador instalado não for o da versão do Playwright desta pasta.
	const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
	const p = await (await b.newContext()).newPage();
	await p.goto(url, { waitUntil: 'networkidle' });
	await p.emulateMedia({ media: 'print' });
	await p.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
	await p.evaluate(() => document.fonts.ready);
	await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
	await b.close();
	console.log('pdf ok', out);
})();
