# Como Contribuir

Obrigado pelo interesse em contribuir para o **Dicionário Angolano**!

## Ambiente Local

```bash
git clone https://github.com/FreddyDanilo/dicionario-angolano-web.git
cd dicionario-angolano-web
npm install
npm run dev
```

Nenhuma credencial externa é necessária: o projeto inicia automaticamente em **Modo Demo Local** com dados simulados e login rápido em `/pt/login`.

## Fluxo de Contribuição

1. Cria uma branch a partir de `main` (`feat/minha-melhoria` ou `fix/correcao`).
2. Faz as tuas alterações mantendo o estilo do código (TypeScript, DDD em `domains/`).
3. Garante que os testes e o build passam localmente:
   ```bash
   npm test
   npm run build
   ```
4. **Nunca** faças commit de ficheiros `.env*`, chaves privadas ou `.demo-data.json`.
5. Abre um Pull Request explicando o contexto e o que foi testado.
