import * as esbuild from 'esbuild';
import { cpSync, mkdirSync } from 'node:fs';

const options = {
  entryPoints: ['src/main.jsx'], bundle: true, minify: true,
  outdir: 'dist', entryNames: 'app',
  jsx: 'automatic', loader: { '.js': 'jsx' },
  define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'info',
};

// copy the page and images next to the bundle
mkdirSync('dist', { recursive: true });
cpSync('index.html', 'dist/index.html');
cpSync('assets', 'dist/assets', { recursive: true });

if (process.argv.includes('--serve')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: 'dist', port: 8000 });
  console.log(`Open http://localhost:${port}`);
} else {
  await esbuild.build(options);
}
