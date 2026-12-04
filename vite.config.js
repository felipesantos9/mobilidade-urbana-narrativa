import { defineConfig } from 'vite';
import { parse } from 'yaml';

// Permite `import conteudo from './arquivo.yaml'` devolvendo o objeto já convertido.
const yaml = () => ({
  name: 'yaml',
  transform(code, id) {
    if (!/\.ya?ml$/.test(id)) return null;
    return { code: `export default ${JSON.stringify(parse(code))};`, map: null };
  },
});

export default defineConfig({
  plugins: [yaml()],
  // `npm run dev` abre direto a página principal (a história)
  server: { open: '/' },
  // Três páginas no site: a história (raiz), os dados e o app antigo (mantido fora do caminho principal)
  build: {
    rollupOptions: {
      input: {
        historia: 'index.html',
        dados: 'dados.html',
        appAntigo: 'app-antigo.html',
      },
    },
  },
});
