# Alfred SEO

> An Alfred Automations Hub fork of the open source alternative to Semrush and Ahrefs

Alfred SEO is an SEO tool from Alfred Automations Hub. If tools like Semrush or Ahrefs are too expensive or bloated, Alfred SEO is a pay-as-you-go alternative that you actually control.

Alfred SEO is a fork of [every-app/open-seo](https://github.com/every-app/open-seo), used under the MIT License. The upstream copyright notice in `LICENSE` is unchanged.

> All-in-one SEO tool for you and your AI agent.

Connect with any agent like Claude Code, OpenClaw or Hermes. Pre-built skills are included, and you can build your own to tailor Alfred SEO to your needs.

Public contact: [alfredautomationhub.me@proton.me](mailto:alfredautomationhub.me@proton.me).

<img width="100%" alt="Alfred SEO keyword research" src="https://github.com/user-attachments/assets/8ebdc439-3e72-41ab-8bde-8cda771ef2e8" />

## Hosted Version

The upstream project hosts a site at [openseo.so](https://openseo.so). This fork does not add its own hosted deployment.

## Why use Alfred SEO?

- Best in class MCP and AI Skills.
- Modern, simple UI.
  - Focused workflows instead of a bloated, complex SEO suite.
- No subscriptions.
  - Bring your own DataForSEO API key and pay only for what you use.
- Fork and vibe code your own custom tool.

## Main SEO Workflows

- Keyword research
- Rank tracking
- Competitor Insights
- Backlinks
- Site Audits
- AI Visibility

## Alfred SEO MCP & Agent Skills

Alfred SEO exposes an MCP server so AI agents like Claude Code, OpenClaw, and Hermes can use your SEO data directly. Agent Skills are reusable workflows that guide your agent through SEO tasks using the MCP.

Upstream setup guides:

- [Set up ChatGPT web or desktop](https://openseo.so/docs/chatgpt) (works on Free and paid ChatGPT plans)
- [Set up Codex](https://openseo.so/docs/codex-plugin)
- [Set up MCP](https://openseo.so/docs/mcp)
- [Set up Agent Skills](https://openseo.so/docs/skills/setup)

## Self-Hosting

### Recommended: EveryApp

EveryApp simplifies self hosting open source apps + personal software. It runs entirely in your Cloudflare account on their $5/month plan.

The upstream install is documented at:

https://everyapp.com/docs/apps/openseo

```bash
npm install -g everyapp
everyapp setup --domain apps.yourcompany.com
everyapp install https://github.com/every-app/open-seo
```

### DataForSEO API Key

You need a DataForSEO API key to get SEO data, or a [treg](https://treg.to) account which also gives access to DataForSEO. See [`docs/DATAFORSEO_API_KEY.md`](./docs/DATAFORSEO_API_KEY.md).

### Other options

Alfred SEO also supports two standalone self-hosting paths. Both use email and password accounts: the first visitor creates the admin account, teammates join from invitation links, and MCP clients (Claude, ChatGPT, Codex, Cursor) sign in with the same accounts.

- **Docker** - On your own server or computer, with a prebuilt image that is ready in seconds. Works with Compose-based platforms such as Coolify, Portainer and Dokploy. See [`docs/SELF_HOSTING_DOCKER.md`](./docs/SELF_HOSTING_DOCKER.md).
  - Running the older single-container image? It keeps getting updates; [move to the new setup](./docs/SELF_HOSTING_DOCKER.md#move-from-the-old-docker-image) when you are ready, data included.
- **Cloudflare** - Self host on Cloudflare, but not with EveryApp. See [`docs/SELF_HOSTING_CLOUDFLARE.md`](./docs/SELF_HOSTING_CLOUDFLARE.md).

For security-conscious setups, two advanced options replace the accounts with your own network controls:

- **Cloudflare Access** in front of the Cloudflare deploy, so Cloudflare checks every request before it reaches Alfred SEO. See [`docs/SELF_HOSTING_CLOUDFLARE.md`](./docs/SELF_HOSTING_CLOUDFLARE.md).
- **No sign-in on Docker**, behind Tailscale, a private network or your own authenticating proxy. See [Without sign-in](./docs/SELF_HOSTING_DOCKER.md#without-sign-in-advanced).

## Costs

Alfred SEO needs a [DataForSEO](https://dataforseo.com/?aff=255379) API key so that you can get SEO data. You pay them directly when self hosting.

Upstream pricing notes: [openseo.so/pricing](https://openseo.so/pricing)

## Local Development

See [`docs/LOCAL_DEVELOPMENT.md`](./docs/LOCAL_DEVELOPMENT.md).

## Contributing

Creating clear issues is the best way to contribute.

Read more here: [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md)

The upstream repo includes this skill: `/simple-issue-description`.

```sh
npx skills add every-app/open-seo --skill simple-issue-description
```

## Community

Public contact: [alfredautomationhub.me@proton.me](mailto:alfredautomationhub.me@proton.me).

Upstream community Discord: [Discord](https://discord.gg/c9uGs3cFXr)
