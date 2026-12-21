# Bilingual developer portfolio

A Next.js Pages Router portfolio in Brazilian Portuguese and English. One JSON file supplies the profile, project cards, contact links, page metadata and structured data. The sample projects are fictional. The monogram uses CSS and the first two initials, so no headshot or external image service is needed.

## Run locally

Use Node.js 22 or 24 and npm. Select **Use this template → Create a new repository** on GitHub, then clone your copy. Alternatively, [download the ZIP](https://github.com/MuriloCarmo/nextjs-bilingual-portfolio/archive/refs/heads/main.zip) and extract it. Run these commands from the project folder.

```sh
npm ci
npm run dev
```

Open [Português](http://localhost:3000/) and [English](http://localhost:3000/en). Next.js may redirect according to your browser language. Use the header switch to check both versions.

## Customize

1. Edit [src/profile.json](src/profile.json). Set your public name, public email, skills and HTTPS origin without a trailing slash. The demo origin adds a noindex tag.
2. Replace the role, headline and introduction in both `pt` and `en`. Replace the sample projects in the same order. Each project needs a unique title, a summary, the problem, your role, the solution, the outcome and at least one tag.
3. Edit navigation labels in [portfolio.tsx](src/components/portfolio.tsx) and colors in [globals.css](src/styles/globals.css). The document language and SEO tags follow the selected locale.
4. Run the checks below. Verify both languages, keyboard navigation, small screens, the email link and the canonical URL before deploying a separate site.

```sh
npm test
npm run typecheck
npm run lint
npm run build
```

For a release, set `CHECK_RELEASE=1` before running the tests to reject the demo name, email and domain. In PowerShell use `$env:CHECK_RELEASE="1"` and then `npm test`. Review sample project text manually.

## Em português

Clique em **Use this template → Create a new repository** e clone sua cópia. Execute `npm ci` e `npm run dev`. Personalize [src/profile.json](src/profile.json) nos dois idiomas, com um domínio HTTPS sem barra final. Todos os campos são públicos. Revise os exemplos, os links e as duas rotas antes de publicar.

## License

[MIT](LICENSE) © 2026 Murilo Henrique do Carmo.
