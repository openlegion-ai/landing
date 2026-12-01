# OpenLegion landing site

This repository powers the localized marketing site for two hosted products. It uses the Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 and next-intl. [OpenLegion homepage](https://www.openlegion.ai/en)

| Product | What it does | Start here |
| --- | --- | --- |
| OpenLegion App | Invited users with an active plan assign work to agents, review delivered files and schedule recurring tasks. | [Public walkthrough](https://www.openlegion.ai/en/app) · [App quickstart](https://docs.openlegion.ai/app/quickstart) · [App sign-in](https://openlegion-app.vercel.app/sign-in) |
| OpenLegion Platform | Developers embed agents in their own products with customer-scoped workspaces and signed tool calls. The guides are public. Running a hosted project requires access. | [Platform overview](https://www.openlegion.ai/en/platform) · [Developer quickstart](https://platform.openlegion.ai/docs/quickstart) · [Platform console](https://platform.openlegion.ai/sign-in?for=developers) |

Maintaining a retired self-hosted v1 installation? Use the [archived v1 manual](https://github.com/openlegion-ai/docs/tree/0de25f57ec69b43a91cd2a23312abc42071c575e).

## Local development

With Node.js 22 and npm, install dependencies and start the dev server. [Local homepage](http://localhost:3000/en)

```sh
npm ci
npm run dev
```

Build for production with `npm run build`, then serve it locally with `npm start`. The build regenerates the content manifest and both `llms` text files under [public/](public/).

## Browser tests

After installing dependencies, run the Chromium suite against a production build. Playwright starts the server on port 3478 and checks localized product routes, navigation and demos, including completed examples with JavaScript disabled.

```sh
npx playwright install chromium
npm run build
npm run test:landing
```

## Where to make changes

- `src/app/[locale]/` contains the [homepage](src/app/%5Blocale%5D/page.tsx), [App walkthrough](src/app/%5Blocale%5D/app/page.tsx) and [Platform overview](src/app/%5Blocale%5D/platform/page.tsx).
- [src/components/home/](src/components/home/) contains the two native demos, built with React, radio controls and CSS modules. [public/team-app/](public/team-app/) holds the captured App screens.
- [messages/](messages/) holds interface copy. [src/content/](src/content/) holds the Markdown guides and comparisons. See the [content guide](CONTENT_GUIDE.md) for editorial changes.
- [PRODUCT.md](PRODUCT.md) covers positioning and access. [DESIGN.md](DESIGN.md) covers design and accessibility. Earlier landing designs are [archived plans](docs/plans/).
- [tests/landing.spec.ts](tests/landing.spec.ts) contains the browser checks. [playwright.config.ts](playwright.config.ts) configures the test server.

Issues and pull requests for the landing site are welcome.

## License

PolyForm Perimeter License 1.0.1
