import { codeBlock, callout, configTable } from '../helpers.js';
import sdkPages from './sdk-en.js';

const pages = [
  {
    slug: '/',
    section: null,
    title: 'AIDaemon Documentation — Your Computer, from Anywhere',
    description: 'Documentation for AIDaemon: your computer from anywhere. An assistant, a team of coding agents and your terminals, on your phone, browser or Kindle.',
    content: () => `
<h1>AIDaemon</h1>
<p class="lead">Your computer, from anywhere: an assistant, a team of coding agents, and your terminals, on your phone, browser or Kindle.</p>

${callout('success', 'New here?', 'Start with <a href="/getting-started/build">Install</a>: download the app for macOS, Windows or Linux and open it. Current version: <strong>__AIDAEMON_VERSION__</strong>.')}

<p>AIDaemon runs on your computer. Pair your phone by scanning a QR code: no tunnel, port forwarding, VPN or account. Then use it three ways:</p>
<ul>
  <li><strong>Ask it.</strong> An assistant with your accounts. It looks things up, runs programs, uses a real browser, remembers what matters to you, and asks before it sends, posts, deletes or spends anything.</li>
  <li><strong>Run your coding agents.</strong> Claude Code, Codex, Gemini CLI and the rest work as a team: they hand work to each other in separate git worktrees, review each other, and pause when a plan runs out of usage. Point a conversation straight at one agent and your messages go to it with no AIDaemon model call in between. See <a href="/tools/cli-agents">CLI Agent Delegation</a>.</li>
  <li><strong>Open a terminal.</strong> Start a shell or a coding agent in a folder on your computer from your phone, pick it up on your laptop, check on it from a Kindle. It's the same session on every screen. See <a href="/app/terminals">Terminals</a>.</li>
</ul>
<p>Use it in the AIDaemon app on your Mac, Windows or Linux computer, phone or browser, in Telegram, Slack and Discord, or on an e-ink reader.</p>

<p>AIDaemon is a self-hosted assistant written in Rust that runs as a background service on your machine. It connects to ChatGPT, Anthropic, Gemini, xAI or any OpenAI-compatible LLM provider, communicates through its own app (desktop, web, terminal, iOS and Android) and via Telegram, Slack, or Discord, and can execute tools, manage its own configuration, remember facts, browse the web, and spawn sub-agents — all autonomously.</p>

<h2>Key Features</h2>
<ul>
  <li><strong>The AIDaemon app</strong> — one app for desktop, web, terminal and phone: streaming replies, Read aloud, approvals, your terminals and one per conversation, settings and usage. See <a href="/app">The AIDaemon App</a></li>
  <li><strong>Reach it from anywhere</strong> — pair a phone with a QR code; it connects over an end-to-end encrypted peer-to-peer link or relay, with no tunnel, open port or account. See <a href="/app/gateway">Client Gateway &amp; Pairing</a></li>
  <li><strong>Live views</strong> — watch the agent's browser and take over when it needs a sign-in</li>
  <li><strong>Coding agents as a team</strong> — Claude Code, Codex, Antigravity, OpenCode and any Agent Client Protocol agent hand work to each other, queue instead of failing, and pause when their plan runs out of usage, each within the permission level you choose; a conversation set to an agent sends your messages straight to it, with no AIDaemon model call</li>
  <li><strong>Daemon architecture</strong> — runs as systemd/launchd service, always available</li>
  <li><strong>Multi-channel</strong> — chat via Telegram, Slack, or Discord, multi-user access control</li>
  <li><strong>Agentic tool use</strong> — autonomous multi-step reasoning with approvals for side effects</li>
  <li><strong>MCP integration</strong> — extend with any Model Context Protocol server</li>
  <li><strong>Persistent memory</strong> — SQLite-backed history with semantic search via embeddings</li>
  <li><strong>Multi-model routing</strong> — automatic Fast/Primary/Smart tier selection</li>
  <li><strong>Email triggers</strong> — IMAP IDLE monitoring for inbox notifications</li>
  <li><strong>Command approval</strong> — approve shell commands and other side effects from the app or any connected chat (Telegram, Slack, Discord)</li>
  <li><strong>Skills system</strong> — dynamic prompt enhancement via markdown files</li>
  <li><strong>Self-maintenance</strong> — reads, updates, validates, and restores its own config</li>
  <li><strong>Browser automation</strong> — Chrome with persistent login sessions, screenshots, and form filling</li>
  <li><strong>Web research</strong> — built-in web search (DuckDuckGo, Brave or your own SearxNG, queried in parallel) and URL fetching</li>
  <li><strong>Sub-agent spawning</strong> — recursive agent delegation for complex tasks</li>
  <li><strong>CLI agent delegation</strong> — delegate to Claude Code, Codex, Antigravity, Gemini, Copilot, OpenCode, Aider, or any ACP agent</li>
  <li><strong>E-ink readers</strong> — use AIDaemon from a Kindle's browser through an end-to-end encrypted bridge, with a level you choose per reader; at Full, and once you allow it, it can use your terminals</li>
  <li><strong>Scheduled tasks</strong> — cron-style recurring tasks with natural language parsing</li>
  <li><strong>File transfer</strong> — send and receive files via Telegram with path security</li>
  <li><strong>Secrets management</strong> — OS keychain and environment variable support</li>
  <li><strong>Token cost tracking</strong> — per-model usage stats, /cost command, plan limits and balances in Settings</li>
  <li><strong>Event sourcing</strong> — immutable event log with daily consolidation into facts and procedures</li>
  <li><strong>Goals + tasks</strong> — break bigger work into trackable tasks and keep progress moving</li>
  <li><strong>Health monitoring</strong> — HTTP, TCP, command, and file probes with alerting</li>
  <li><strong>Dynamic skills</strong> — install from registries or auto-promote repeated procedures</li>
  <li><strong>Self-updater</strong> — installs only releases signed with the project's key, with configurable modes</li>
  <li><strong>Discord integration</strong> — slash commands, interactive approval buttons, multi-bot support</li>
  <li><strong>Command approvals</strong> — a safety check of what each command does decides whether to ask you; cards are rated Safe, Medium, High or Critical</li>
  <li><strong>People intelligence</strong> — a personal contact book that remembers birthdays, preferences, and relationships for you</li>
</ul>

<h2>Architecture at a Glance</h2>
${codeBlock(`AIDaemon app ──┐  (desktop, web, terminal, phone: Client Gateway on 8788, or over iroh)
Telegram     ──┤
Slack        ──┼──> Turn runner ──> Turn engine ──> Kernel (aidaemon-core)
Discord      ──┘                                    │
                                                    ├──> Model providers (failover chain)
                                                    ├──> Tools (+ MCP)
                                                    │      every call: approval + safety hooks
                                                    ├──> Receipts ──> Run ledger ──> done?
                                                    └──> Events (SQLite, encrypted)

Background (heartbeat): schedules, automations, memory learning, retention
Triggers: email (IMAP IDLE), treated as untrusted
Health: GET /health`, 'text', 'architecture')}

<h2>Quick Links</h2>
<ul>
  <li><a href="/getting-started/build">Install</a> — download the app for macOS, Windows or Linux</li>
  <li><a href="/app">The AIDaemon App</a> — chat, approvals, live views, settings</li>
  <li><a href="/configuration">Configuration Reference</a> — full config.toml documentation</li>
  <li><a href="/tools">Tools</a> — built-in and extensible tool system</li>
  <li><a href="/telegram">Telegram</a> — bot setup, commands, approval flow</li>
  <li><a href="/slack">Slack</a> — workspace integration via Socket Mode</li>
  <li><a href="/discord">Discord</a> — bot setup, slash commands, approval buttons</li>
  <li><a href="/architecture">How AIDaemon Works</a> — from message to reply: kernel, hooks, limits, closeout</li>
  <li><a href="/event-sourcing">Event Sourcing</a> — the append-only event log and what is built from it</li>
  <li><a href="/plans">Plans &amp; Checklists</a> — how a request is declared and judged done</li>
  <li><a href="/health-monitoring">Health Monitoring</a> — the /health endpoint, watchdogs and service probes</li>
</ul>
`
  },
  {
    slug: '/getting-started',
    section: 'Getting Started',
    title: 'Overview',
    description: 'Get AIDaemon running on your computer: download the app, open it, and start with a terminal, a coding agent or a chat. A model is optional.',
    content: () => `
<h1>Getting Started</h1>
<p class="lead">Download the AIDaemon app and open it. No terminal needed on macOS or Windows. A model is optional: terminals and coding agents work right away, and you can connect a model when you want AIDaemon's own.</p>

<p>The current version is <strong>__AIDAEMON_VERSION__</strong>.</p>

<h2>What you need</h2>
<ul>
  <li><strong>A computer</strong> &mdash; a Mac (Apple silicon or Intel), a Windows PC, or Linux (x86_64 or ARM64).</li>
  <li><strong>A model</strong> &mdash; a ChatGPT plan you sign in to, or an API key from a provider such as Anthropic, Google Gemini, OpenAI or OpenRouter, or a model running on your own machine (Ollama, llama.cpp). The app finds one already on your computer when it can.</li>
  <li><strong>Optional:</strong> a phone. Pair it from the desktop app to use the same agent from anywhere (the Android app, or the web app in any phone's browser).</li>
  <li><strong>Optional:</strong> a Telegram, Slack or Discord bot, if you also want to talk to your agent from your chat apps. You can add it later.</li>
</ul>

<h2>Steps</h2>
<ol>
  <li><a href="/getting-started/build">Install</a> &mdash; download and open the app for your computer</li>
  <li><a href="/getting-started/wizard">First run</a> &mdash; the app starts the assistant; a model is optional</li>
  <li><a href="/app">Use the app</a> &mdash; chat, approvals, live views, settings</li>
  <li><a href="/configuration">Configure</a> &mdash; every setting is also in <code>config.toml</code> and on the app's Settings page</li>
</ol>
`
  },
  {
    slug: '/getting-started/build',
    section: 'Getting Started',
    title: 'Install',
    description: 'Download and install AIDaemon on macOS, Windows or Linux, step by step. Advanced options: Homebrew, Cargo, building from source, servers.',
    content: () => `
<h1>Install AIDaemon</h1>
<p class="lead">Pick your computer below and follow the steps. It takes a few minutes, and on macOS and Windows you never need a terminal.</p>

<p>All downloads are on the <a href="https://github.com/davo20019/aidaemon/releases/latest" target="_blank" rel="noopener">latest release page</a>. The current version is <strong>__AIDAEMON_VERSION__</strong>.</p>

<h2>macOS</h2>
<p><strong>First, check which Mac you have:</strong> click the Apple menu (the apple logo at the top left of the screen) &rarr; <strong>About This Mac</strong>. If the <strong>Chip</strong> line says <em>Apple M&hellip;</em>, you have Apple silicon. If it shows a <strong>Processor</strong> line with <em>Intel</em>, you have an Intel Mac.</p>
<ol>
  <li>Download the app for your Mac:
    <ul>
      <li>Apple silicon (M1, M2, M3 and later): <a href="https://github.com/davo20019/aidaemon/releases/latest/download/AIdaemon-macos-aarch64.dmg"><code>AIdaemon-macos-aarch64.dmg</code></a></li>
      <li>Intel: <a href="https://github.com/davo20019/aidaemon/releases/latest/download/AIdaemon-macos-x86_64.dmg"><code>AIdaemon-macos-x86_64.dmg</code></a></li>
    </ul>
  </li>
  <li>Open the downloaded <code>.dmg</code> file.</li>
  <li>Drag <strong>AIDaemon</strong> into the <strong>Applications</strong> folder.</li>
  <li>Open AIDaemon from Applications (or Launchpad).</li>
</ol>
${callout('info', 'If macOS blocks it the first time', 'Open <strong>System Settings &rarr; Privacy &amp; Security</strong>, scroll down to the message about AIDaemon and click <strong>Open Anyway</strong>. You only need to do this once.')}

<h2>Windows</h2>
<ol>
  <li>Download <a href="https://github.com/davo20019/aidaemon/releases/latest/download/aidaemon-windows-x86_64.zip"><code>aidaemon-windows-x86_64.zip</code></a>.</li>
  <li>Right-click the zip file and choose <strong>Extract All&hellip;</strong>. Extract it to a folder you will keep (for example <code>%LOCALAPPDATA%\\AIDaemon</code>), not your Downloads folder.</li>
  <li>Open the extracted folder and double-click <code>aidaemon-app.exe</code>.</li>
</ol>
${callout('info', 'If Windows SmartScreen warns you', 'Click <strong>More info</strong>, then <strong>Run anyway</strong>.')}

<h2>Linux</h2>
<p>Open a terminal and run the installer. It downloads the right build for your machine (x86_64 or ARM64), checks it, and installs the app too (its web build goes to <code>~/.aidaemon/app-web</code>):</p>
${codeBlock(`curl -sSfL https://get.aidaemon.ai | bash`, 'bash')}
<p>Or download a release archive yourself and extract it:</p>
<ul>
  <li>x86_64: <a href="https://github.com/davo20019/aidaemon/releases/latest/download/aidaemon-linux-x86_64.tar.gz"><code>aidaemon-linux-x86_64.tar.gz</code></a></li>
  <li>ARM64 (aarch64): <a href="https://github.com/davo20019/aidaemon/releases/latest/download/aidaemon-linux-aarch64.tar.gz"><code>aidaemon-linux-aarch64.tar.gz</code></a></li>
</ul>
<p>Then open the app with <code>aidaemon-app</code> (a window) or <code>aidaemon-app --tui</code> (in the terminal). The first time, it offers <strong>Run it here</strong>, which starts the assistant now and at every login. After that, <code>aidaemon app</code> and <code>aidaemon tui</code> also work when you run them from <code>~/.aidaemon</code>, the assistant's folder.</p>

<h2>Homebrew (macOS or Linux)</h2>
${codeBlock(`brew install davo20019/tap/aidaemon`, 'bash')}
<p>Then run <code>aidaemon-app</code>.</p>

<h2>Phone</h2>
<p>A phone never runs the assistant; it pairs with the one on your computer and reaches it from anywhere.</p>
<ul>
  <li><strong>Android:</strong> install <a href="https://github.com/davo20019/aidaemon/releases/latest/download/aidaemon-android.apk"><code>aidaemon-android.apk</code></a> from the latest release.</li>
  <li><strong>Any phone:</strong> the web app works in the phone's browser, with nothing to install.</li>
</ul>
<p>Then, in the desktop app, open <strong>Settings &rarr; Paired devices &rarr; Pair a phone</strong> and scan the QR code with the phone's camera. See <a href="/app/gateway">Client Gateway &amp; Pairing</a>.</p>

<h2>What happens next</h2>
<p>The first time the app opens, it starts the assistant on this computer (now and at every login, no administrator password needed). A model is optional: with none, terminals and coding-agent conversations work right away; Telegram, Slack and Discord bots, automations and memory learning wait until you connect one. See <a href="/getting-started/wizard">First run</a>.</p>

<h2>Advanced</h2>

<h3>Cargo</h3>
<p>For Rust developers:</p>
${codeBlock(`cargo install --locked aidaemon`, 'bash')}
<p>This installs the daemon only, built from the AIDaemon SDK crates on crates.io. Build the app from <code>clients/app</code> in a checkout.</p>

<h3>Build from source</h3>
${codeBlock(`git clone https://github.com/davo20019/aidaemon.git
cd aidaemon
cargo build --release`, 'bash')}
<p>The binary is at <code>./target/release/aidaemon</code>. The default features are <code>discord</code>, <code>slack</code>, <code>encryption</code>, <code>browser</code>, <code>terminal-bridge</code>, <code>otel</code> and <code>execution-docker</code>. Optional features include <code>computer_use</code> and <code>computer_use-macos</code> (operate native macOS apps) and <code>sdk-memory</code>. The app itself lives in <code>clients/app</code> and is built separately.</p>

<h3>Running on a server</h3>
<p>Over SSH, run <code>aidaemon setup</code> to connect a model (now or later; a model is optional), then <code>aidaemon service install</code> to keep it running, and <code>aidaemon pair</code> for a QR code: your phone and laptop then connect through the encrypted relay, with no tunnel or open port.</p>
<p>To set it up from a browser instead, run <code>aidaemon</code> with no config, from the folder that will hold its config: <code>~/.aidaemon</code>, the folder <code>aidaemon service install</code> uses. It prints a link and a one-time code. Reach the machine's port <code>8788</code> through an SSH tunnel or your own HTTPS tunnel, open the link on your laptop or phone, and pair it there (the code pairs the first device only; connect a model from the app when you want one):</p>
${codeBlock(`# on the server
mkdir -p ~/.aidaemon && cd ~/.aidaemon && aidaemon

# on your laptop
ssh -L 8788:127.0.0.1:8788 you@your-server
# then open the printed link in your browser`, 'bash')}
<p>The tunnel is only needed until it is set up. To keep the daemon running, see <a href="/service-install">Run as a service</a>; to reach it from other devices, see <a href="/app/gateway">Client Gateway &amp; pairing</a>.</p>

<h3>Verify a download</h3>
<p>Every release file has a matching <code>.sha256</code> checksum and a <code>.sig</code> signature made with the project's ed25519 release key (<code>scripts/release-signing-key.pub.pem</code> in the repository). The one-line installer checks both, and the <a href="/updates">self-updater</a> refuses a release that is unsigned or signed with another key.</p>
`
  },
  {
    slug: '/getting-started/wizard',
    section: 'Getting Started',
    title: 'First Run',
    description: 'What happens the first time you open AIDaemon: the assistant starts on your computer, terminals and coding agents work with no model, and you connect one when you want it.',
    content: () => `
<h1>First Run</h1>
<p class="lead">The first time you open the AIDaemon app, it starts the assistant on your computer. A model is optional: with none, terminals and coding-agent conversations (Claude Code, Codex and the like installed there) work right away. Until you connect one, Telegram, Slack and Discord bots, automations and memory learning wait. A new install turns coding agents on; in an older <code>config.toml</code>, add <code>[cli_agents] enabled = true</code> to use them.</p>

<h2>1. Where the assistant runs</h2>
<p>The desktop app starts the assistant (the daemon) on this computer right away, now and at every login, with no administrator password. This is <strong>Run it here</strong>, the same as <code>aidaemon service install</code>. To run it on a server instead, choose <strong>Run it on another machine instead</strong> and paste the link that server printed (see <a href="/getting-started/build">Install &rarr; Running on a server</a>).</p>

<h2>2. Connect a model (optional)</h2>
<p>Do this when you want AIDaemon's own model. A conversation that needs one says so above its composer with <strong>Connect a model</strong>; you can also connect one from <strong>Settings &rarr; Models</strong>. It applies at once, with no restart.</p>
<p>The app looks for a model already on your computer &mdash; a ChatGPT sign-in, a provider key in the environment (such as <code>OPENAI_API_KEY</code> or <code>ANTHROPIC_API_KEY</code>), or Ollama or llama.cpp running locally &mdash; and offers it in one click. Or pick a provider yourself:</p>
<ul>
  <li><strong>ChatGPT subscription</strong> &mdash; sign in from the app. On another device, paste the address the browser ends on.</li>
  <li><strong>A provider key</strong> &mdash; the key is checked first, then you pick a model from your account's own list (the usual one is preselected).</li>
  <li><strong>Self-hosted</strong> &mdash; <strong>Ollama (local)</strong>, <strong>llama.cpp (local)</strong>, or <strong>Another OpenAI-compatible service</strong> with your server's address (LM Studio, vLLM) and the key left empty.</li>
</ul>
<p>Each provider says whether it uses your plan, bills per token, or runs on your own machine. One test call must answer before anything is saved.</p>

<table class="config-table">
<thead><tr><th>Provider</th><th>Key variable</th><th>Starting models (primary / fast / smart)</th><th>Billing</th></tr></thead>
<tbody>
<tr><td>OpenAI (ChatGPT subscription)</td><td>sign-in</td><td>gpt-6-sol / gpt-6-luna / gpt-6-sol</td><td>Your plan</td></tr>
<tr><td>Anthropic</td><td><code>ANTHROPIC_API_KEY</code></td><td>claude-sonnet-5-5 / claude-haiku-5-5 / claude-opus-5-5</td><td>Per token</td></tr>
<tr><td>OpenAI</td><td><code>OPENAI_API_KEY</code></td><td>gpt-5</td><td>Per token</td></tr>
<tr><td>Google Gemini</td><td><code>GEMINI_API_KEY</code> or <code>GOOGLE_API_KEY</code></td><td>gemini-4-hydrogen / gemini-3.5-flash-lite / gemini-4-argon</td><td>Per token</td></tr>
<tr><td>OpenRouter</td><td><code>OPENROUTER_API_KEY</code></td><td>moonshotai/kimi-k2.5</td><td>Per token</td></tr>
<tr><td>xAI (Grok)</td><td><code>XAI_API_KEY</code></td><td>grok-4</td><td>Per token</td></tr>
<tr><td>DeepSeek</td><td><code>DEEPSEEK_API_KEY</code></td><td>deepseek-chat / deepseek-chat / deepseek-reasoner</td><td>Per token</td></tr>
<tr><td>Moonshot AI (Kimi)</td><td><code>MOONSHOT_API_KEY</code></td><td>kimi-k2.5 / kimi-k2.5 / kimi-k2-thinking</td><td>Per token</td></tr>
<tr><td>MiniMax</td><td><code>MINIMAX_API_KEY</code></td><td>MiniMax-M2.5 / MiniMax-M2.5-highspeed / MiniMax-M2.5</td><td>Per token</td></tr>
<tr><td>Another OpenAI-compatible service</td><td>&mdash;</td><td>Your choice</td><td>Per token</td></tr>
<tr><td>Ollama, llama.cpp</td><td>none</td><td>Listed from your server</td><td>Local</td></tr>
</tbody>
</table>
<p>Cloudflare AI Gateway is not offered at first run; add it afterwards in Settings or in <code>config.toml</code> (see <a href="/providers">Providers</a>).</p>
<p>These are only the starting picks; the app offers what your account actually lists. See <a href="/providers">Providers</a> for the config each one writes.</p>
${callout('info', 'llama.cpp and port 8080', '<code>llama-server</code> and the daemon\'s health check both default to port 8080. Start one of them elsewhere (<code>llama-server --port 8081</code>, or <code>[daemon] health_port</code>) and give llama.cpp\'s address in its form.')}

<h2>3. Your phone</h2>
<p>Next, <strong>Use AIDaemon from your phone?</strong> shows a QR code: scan it with the phone's camera to open the app (or the web app) on the phone, already paired, or press <strong>Skip for now</strong>. You can pair later from Settings &rarr; Paired devices &rarr; Pair a phone.</p>

<h2>4. Your first conversation</h2>
<p>Next comes an optional step, <strong>Reach it from your phone</strong>: connect a Telegram, Slack or Discord bot by its token, then send the bot the claim code the screen shows (<code>/claim XXXX-XXXX-XXXX</code>) so it knows you are its owner (the step is done once your first message there has been answered), or press <strong>Not now</strong>. Then your first conversation opens. Once a model is connected, its greeting says what the agent does on its own, what it asks you about first, and offers prompts to press. To talk to your agent from Telegram, Slack or Discord later, use <strong>Settings &rarr; Reach it from your phone</strong>: connect a bot by its token, and that step is done once your first message there has been answered.</p>

<h2>Setup from a terminal</h2>
<p>The daemon reads its config from <code>$AIDAEMON_HOME</code> when set, then <code>~/.aidaemon</code> when it holds a <code>config.toml</code>, then the folder it is started from. With no <code>config.toml</code> there, <code>aidaemon</code> starts with no model: the Client Gateway on its usual loopback address (port 8788), plus a one-time link and code for a device elsewhere, printed every few minutes for up to an hour or until a device is paired. The first device to redeem it becomes the owner device. Connect a model from the app; a config without a <code>[provider]</code> also starts with no model. <code>aidaemon setup</code> takes the model step in the terminal instead, and works with an existing config. The old interactive setup wizard is gone; <code>aidaemon setup low-latency</code> is unchanged. A second daemon on the same machine can take another gateway port with <code>AIDAEMON_GATEWAY_PORT</code>.</p>
`
  },
  {
    slug: '/app',
    section: 'App',
    title: 'The AIDaemon App',
    description: 'The AIDaemon app for desktop, web, terminal and phone: chat, approvals, coding agents, live views, a terminal per conversation, project files, settings and usage.',
    content: () => `
<h1>The AIDaemon App</h1>
<p class="lead">One app for the desktop, the web, the terminal and your phone: chat with your agent, answer its approvals, watch its work, and change its settings.</p>

<h2>Opening it</h2>
<table class="config-table">
<thead><tr><th>Where</th><th>How</th></tr></thead>
<tbody>
<tr><td>Desktop window</td><td>Open AIDaemon (macOS, Windows), or run <code>aidaemon-app</code> (Linux). Once it is set up, <code>aidaemon app</code> run from <code>~/.aidaemon</code> works too.</td></tr>
<tr><td>Terminal</td><td><code>aidaemon-app --tui</code>, or <code>aidaemon tui</code> run from <code>~/.aidaemon</code></td></tr>
<tr><td>Browser on this machine</td><td><code>aidaemon web</code> (run from <code>~/.aidaemon</code>) opens the web build and pairs it (confirm in the terminal)</td></tr>
<tr><td>Phone</td><td>The Android app (<code>aidaemon-android.apk</code> on the release page), or the web app in any phone's browser. Pair it from the desktop app: Settings &rarr; Paired devices &rarr; <strong>Pair a phone</strong>. See <a href="/app/gateway">Client Gateway &amp; pairing</a>.</td></tr>
<tr><td>Another computer</td><td>Open a pairing link from <code>aidaemon pair</code> or <code>/pair_device</code> in its browser.</td></tr>
<tr><td>E-ink reader (Kindle)</td><td>Open <code>eink.aidaemon.ai</code> in its browser and pair it from Settings. See <a href="/app/gateway">Client Gateway &rarr; E-ink readers</a>.</td></tr>
</tbody>
</table>
<p>The app talks to the daemon through the <a href="/app/gateway">Client Gateway</a>. Downloads and the installer set it up for you; with the gateway off, the app says how to turn it on.</p>

<h2>Chatting</h2>
<ul>
  <li><strong>Replies stream in</strong> as the model writes them (web and desktop).</li>
  <li><strong>Read aloud</strong> &mdash; under a reply, beside Copy, Read aloud speaks it with the system's own voice: the browser's speech in the web app, <code>say</code> on macOS, Windows' built-in voices, and <code>spd-say</code> or <code>espeak-ng</code> (or <code>espeak</code>) on Linux. With none of those installed on Linux there is no button. Code blocks are said as "(code)" and links as their text.</li>
  <li><strong>Dictation</strong> &mdash; in the web app through the browser's speech recognizer, and in the macOS app through the system's recognizer. Pressing Send ends dictation.</li>
  <li><strong>Which model answered</strong> &mdash; under each reply, after its time and Copy, the provider and model that actually wrote it (a failover is named when it answered).</li>
  <li><strong>Edit and Send again</strong> &mdash; every message you sent has Copy, Edit and Send again. Both add a new message at the end, so nothing above is lost.</li>
  <li><strong>Archive</strong> &mdash; archive or bring back a conversation from its menu. Archived ones are under Archived in the sidebar's filter, and search looks through them too. Writing in an archived chat brings it back.</li>
  <li><strong>Pull to refresh</strong> &mdash; pull a list down past its top, or on desktop press Cmd/Ctrl+R. Back after 30 seconds or more away, the app catches up on its own.</li>
  <li><strong>Steps survive a reconnect</strong> &mdash; reconnecting during a turn shows what each step was given and gave back.</li>
  <li><strong>Messages sent while work runs</strong> wait under "Waiting to send", where you can edit or remove them, or press <strong>Send now</strong> to hand one to the running work at its next step.</li>
  <li><strong>Model and effort per conversation</strong> &mdash; pick Auto or a model you pin, and Auto, Low, Medium or High effort. A code conversation can be set to a coding agent instead of a model.</li>
</ul>

<h2>Conversation details</h2>
<p>A conversation's details pane has its <strong>Changes</strong>, <strong>Files</strong>, <strong>Agents</strong>, <strong>Steps</strong>, <strong>Terminal</strong> and <strong>Browser</strong> tabs.</p>
<ul>
  <li><strong>Changes</strong> &mdash; the uncommitted edits in each repository the conversation worked in, and the commits made there since it began, each file opening its diff.</li>
  <li><strong>Terminal</strong> &mdash; the conversation's own shell on the daemon's computer, started in its project's folder with a clean environment and kept running, with End and Restart. The agent can read it (<code>shared_terminal</code>) and type a line into it only once you allow that exact text. Only a device that may answer every approval can open one; <code>[shells]</code> turns them off. Your own terminals, tied to no conversation, are under <a href="/app/terminals">Terminals</a>.</li>
  <li><strong>Browser</strong> &mdash; the agent's live browser, docked in the pane (see below).</li>
</ul>

<h2>Keyboard</h2>
<p>The app is keyboard-first: <kbd>Esc</kbd> stops the session's work, <kbd>y</kbd>/<kbd>s</kbd>/<kbd>a</kbd>/<kbd>n</kbd> answer an approval card once it has been on screen for a second, and one palette (<kbd>Ctrl/Cmd+K</kbd>) holds sessions and commands. The status line always says whether the daemon is connected, reconnecting, not running, or has signed the device out.</p>

<h2>Approvals</h2>
<p>Every approval card from every chat can be answered from the app; the first answer wins, and the chat's card then says who answered. The first card on each device explains what the agent asks about and what each answer does. Allow buttons arm one second after a card appears, and again whenever a card moves under the pointer, so a click aimed elsewhere cannot approve it.</p>

<h2>Live views: watch and take over</h2>
<p>The conversation's Browser tab shows a live view of the agent's browser: watch it work, take control, and give it back. On a phone it works like a browser (tap to click, drag to scroll, pinch to zoom, type with the phone's keyboard); with a mouse and keyboard it works like a remote desktop window. When the agent needs you (a sign-in, a captcha) it hands you the tab with a take-over card on every channel (Open the live view, Done, Not now). You type the sign-in yourself; the agent never sees it.</p>
<p>With <code>[surfaces] desktop = true</code> (off by default, macOS with computer use), this computer's displays can be watched and driven the same way, and <code>aidaemon share-screen</code> pairs another computer once and shares its main display. See <a href="/configuration">Configuration &rarr; [surfaces]</a>.</p>

<h2>Projects and files</h2>
<p>A coding conversation's details pane has a <strong>Files</strong> tab, and a project's page opens its folder: read-only, git's changes marked, ignored files on request, secrets shown by name only. Pictures and PDFs preview. Projects can be pinned, sorted and deleted from their menu (deleting a project leaves its folder on disk alone).</p>
<p>A conversation in a project keeps what it learns in that project's own notes under <code>~/.aidaemon/projects/&lt;project-id&gt;/memory/</code>, apart from your personal memory. It also gets the repository's own skills (<code>.agents/skills</code>, <code>.claude/skills</code>) and can start the MCP servers its <code>.mcp.json</code> declares, each only after you approve its exact command. Your own <code>~/.aidaemon/AGENTS.md</code> is loaded as the broadest instruction file of every project.</p>

<h2>Coding agents</h2>
<p>Coding agents' runs show over the composer and in the transcript under the reply that started them: what each is doing, elapsed time and Stop while it runs, then how it ended and which files it changed. Runs that one request started read as one piece of work ("2 agents working together &middot; 1 done") with Stop all. Each run's view folds finished work into one line ("Changed 3 files &middot; read 6 files &middot; ran 2 commands"), each changed file opening its diff.</p>
<p>The <strong>Agents</strong> tab lists the conversation's agent sessions by the name you give them. Each is a participant with its own thread: a finished agent takes a follow-up in its own session, and the composer can address one, even with a note while it is still working. What it was asked can be copied or edited into a follow-up, and a failed or stopped exchange offers <strong>Try again</strong>. An agent whose plan ran out of usage shows "out of usage until &hellip;", then <strong>Continue</strong> once it resets. The conversation list names the coding agent a conversation is set to.</p>
<p>Each agent runs within the permission level you pick in Settings. See <a href="/tools/cli-agents">CLI Agent Delegation</a>.</p>

<h2>Settings</h2>
<p>Settings, Automations, Memory and System share one navigation bar; on a phone Settings is the gear in the drawer's header. The Settings page (desktop, web and terminal) shows every setting <code>config.toml</code> holds or documents, by table, with its value or default, whether changing it asks first, and whether it takes effect on a reload or a restart. Edit settings in place, store secrets in the keychain, switch providers and add failovers, manage MCP servers and bots, and Reload or Restart. Security-sensitive changes (secrets, <code>base_url</code>, allowed users, the gateway, MCP and CLI agent commands) wait for your approval like any card.</p>
<p>Settings also shows <strong>what each account has used and has left</strong>: a ChatGPT plan's 5-hour and weekly limits and an OpenRouter key's balance, each with a meter and its reset.</p>
<p><strong>AIDaemon permissions</strong> sets its one permission level: Read only, Standard or Full access (<code>[authority] owner_default</code>; <code>/trustall</code> switches Full access on and off). It is the most AIDaemon, its sub-agents and every coding agent may do. Raising it from an app or a chat takes one approval from a paired device; lowering it is immediate.</p>

<h2>System page</h2>
<p>The System page lists the daemon's and this app's versions, the model and its fallbacks, how the app reaches the daemon (this computer, peer to peer direct or via relay, or a tunnel), token use, background jobs, health checks, chat bots, paired devices (each with when it was paired and last used; remove one from Settings &rarr; Paired devices), and each Node with its kind, firmware and whether it is online.</p>

<h2>Memory page</h2>
<p>The Memory page lists what AIDaemon remembers, grouped by category, with the true total. Each memory can be edited in place, archived (it leaves recall and waits under <strong>Archived</strong>, where it can be restored) or forgotten. <strong>Needs review</strong> shows likely duplicates.</p>

<h2>Automations</h2>
<p>Schedules may name an IANA time zone ("every weekday at 8am Europe/Madrid") and follow its daylight saving. Automation cards show the schedule's zone and the runs in your time; a run missed while the daemon was off is listed as Missed. See <a href="/scheduler">Scheduled Tasks</a>.</p>
`
  },
  {
    slug: '/app/gateway',
    section: 'App',
    title: 'Client Gateway & Pairing',
    description: 'The Client Gateway serves the AIDaemon app and paired devices: pairing a phone, remote access over iroh with no tunnel, config keys, commands and the client protocol.',
    content: () => `
<h1>Client Gateway &amp; Pairing</h1>
<p class="lead">The Client Gateway serves the AIDaemon Client Protocol to your own apps and paired devices. It listens on loopback only; phones and other computers reach it over an end-to-end encrypted peer-to-peer link, with no tunnel, open port or account.</p>

<h2>Turning it on</h2>
<p>The macOS and Windows downloads and first-run setup turn it on for you. By hand:</p>
${codeBlock(`[client_gateway]
enabled = true
# bind = "127.0.0.1"
# port = 8788
# public_url = "https://aidaemon.example.ts.net"   # your HTTPS tunnel, for pairing links`, 'toml', 'config.toml')}
<p>Or ask the agent to "enable the client gateway": <code>manage_config</code> does it in one approved step, then restarts. Any change to a <code>client_gateway</code> key needs the owner's approval.</p>

${configTable([
  ['enabled', 'bool', 'false', 'Serve the Client Gateway'],
  ['bind', 'string', '"127.0.0.1"', 'Listen address. Must be loopback: a non-loopback bind is refused.'],
  ['port', 'integer', '8788', 'Listen port'],
  ['token_file', 'string', 'null', 'Where the local token\'s hash is kept. Empty: <code>~/.aidaemon/client-gateway-token.sha256</code>.'],
  ['retention_days', 'integer', '7', 'Resume window. A client further behind gets a snapshot.'],
  ['max_events', 'integer', '100000', 'Most events the resume log keeps'],
  ['watch_risk_ceiling', 'string', '"medium"', 'Highest risk a paired watch may approve; above it a watch may only deny'],
  ['public_url', 'string', 'null', 'The HTTPS address paired devices use, put in pairing links'],
  ['app_dir', 'string', 'null', 'Directory of the app\'s web build, served at <code>/client/v1/next/</code>. The installer puts it in <code>~/.aidaemon/app-web</code>. Empty: that installed build is served when present.'],
])}

<h3>[client_gateway.remote]</h3>
${configTable([
  ['enabled', 'bool', 'true', 'Remote access over iroh, on whenever the gateway is'],
  ['relays', 'array', '[]', 'Your own <code>iroh-relay</code> URLs. Empty: the project\'s relay, <code>relay.aidaemon.ai</code>, and its address lookup'],
  ['web_app', 'string', '"https://app.aidaemon.ai"', 'Where a phone with no app pairs from a QR code: the project\'s web app or your own copy of the web build; <code>""</code> for links that open the app only'],
])}

<h3>[client_gateway.eink]</h3>
${configTable([
  ['bridge_url', 'string', 'null', 'The bridge e-ink readers reach this daemon through: <code>"wss://bridge.aidaemon.ai/v1/daemon"</code> or your own <code>aidaemon-bridge</code> (<code>wss://</code>; <code>ws://</code> only on this computer). Empty: e-ink access is off. Settings &rarr; Connections &rarr; E-ink access sets it too.'],
])}

<h2>Endpoints</h2>
<ul>
  <li><code>/client/v1/ws</code> &mdash; WebSocket</li>
  <li><code>POST /client/v1/commands</code> and long-poll <code>GET /client/v1/events</code></li>
  <li><code>/client/v1/next/</code> &mdash; the web app (<code>/client/v1/app</code> redirects there)</li>
</ul>
<p>The current client protocol is <strong>1.64</strong>. Clients resume from their last event without loss or duplicates. Challenge sign-in names the daemon it is meant for (1.51), so apps older than 0.23.0 need an update before signing in from another device by challenge.</p>

<h2>The local token</h2>
<p>Apps on the same machine sign in with the local token saved at <code>~/.aidaemon/client-token</code> (owner-only), minted on first use. <code>aidaemon client-token</code> mints a new one and saves it there (the old token stops working at once); add <code>--print</code> to print it for scripts. Run <code>aidaemon client-token</code>, <code>aidaemon pair</code> and <code>aidaemon web</code> from <code>~/.aidaemon</code>, the daemon's folder.</p>

<h2>Pairing phones and browsers</h2>
<p>The quickest way: in the desktop app, open <strong>Settings &rarr; Paired devices &rarr; Pair a phone</strong>. It shows a QR code for the phone's camera, a <strong>Send to my phone</strong> button (the system's share menu) and <strong>Copy link</strong>; you approve the phone right there. Or:</p>
<ol>
  <li>Send <code>/pair_device</code> in a chat, or run <code>aidaemon pair</code> in a terminal (it shows a QR code). This makes a single-use code valid for ten minutes.</li>
  <li>Open the link on the device and tap <strong>Open AIDaemon</strong>. The link opens your daemon's own pairing page (<code>/client/v1/pair</code>), which hands the pairing to the app (or its store page), or pairs that browser instead. The pairing details ride after the <code>#</code>, which browsers never send to a server. Pasting the link into the app works too.</li>
  <li>Confirm in that chat or terminal. Pairing links always ask you to confirm and name the daemon.</li>
</ol>
<p>A phone with no app opens the web app at <code>https://app.aidaemon.ai</code> (or your <code>web_app</code>), already paired, and reaches your daemon by its key through the relay. The phone keeps its key in the iOS keychain or Android's private app storage. An app the daemon refused, or that has not reached it for two minutes, offers <strong>Pair again</strong>.</p>
<p>Each paired device gets short-lived tokens carrying its scopes (observe, chat, approve, and control for live views). <code>/devices</code> lists devices and <code>/revoke_device &lt;id&gt;</code> ends a device's tokens, open connections and file links at once; Settings &rarr; Paired devices has <strong>Remove</strong> too. Only the computer itself, or a device that may answer every approval, can pair or remove devices, and no device removes itself.</p>

<h2>E-ink readers</h2>
<p>A Kindle, or another e-ink reader whose browser cannot run the app, reaches your daemon through a bridge. The daemon dials out to the bridge, so nothing on your computer is opened to the internet, and the bridge only relays frames encrypted end to end between the reader's browser and the daemon.</p>
<ol>
  <li>Turn on <strong>Settings &rarr; Connections &rarr; E-ink access</strong> (AIDaemon's bridge, or your own). Turning it on is asked on another device.</li>
  <li>On the reader, open <code>https://eink.aidaemon.ai</code> and press <strong>Pair</strong>. It shows a code, a QR code and a 4-character check code.</li>
  <li>In the app, <strong>Settings &rarr; Paired devices &rarr; Pair an e-ink device</strong> and type the code; or scan the QR code with your phone and type the check code shown on the reader (never one from a message).</li>
</ol>
<p>The reader can chat, see and steer coding sessions (typed, or handwritten on its screen), and answer agent approvals once. Set its level under Paired devices:</p>
<table class="config-table">
<thead><tr><th>Level</th><th>What it may do</th></tr></thead>
<tbody>
<tr><td><strong>View only</strong></td><td>Read conversations, runs, changes and projects</td></tr>
<tr><td><strong>Limited</strong></td><td>Chat and steer, with its runs held to Medium: a call that sends data out, deletes, changes configuration or credentials, or is rated High waits for a card on your phone or computer, in its background work and after a restart too</td></tr>
<tr><td><strong>Full</strong></td><td>Runs follow your settings like any app message, and it may approve agent requests up to High once</td></tr>
</tbody>
</table>
<p>At every level a reader keeps a fixed list of commands and never reaches a conversation's shell, settings, pairing, lasting grants or setup, and Critical cards always wait for a trusted device. At Full, and once you allow it, it can use your terminals in project folders, at most 4 of its own: see <a href="/app/terminals">Terminals</a>. Its browser is no longer updated, so a harmful site opened in it could act with its access: prefer Limited unless the reader is used for nothing else. Remove it under Paired devices and it loses access at once. To host the bridge and the page yourself, see <a href="https://github.com/davo20019/aidaemon/tree/master/deploy" target="_blank" rel="noopener">deploy/</a>.</p>

<h2>Remote access over iroh</h2>
<p>Remote access is on whenever the Client Gateway is. The daemon keeps a key of its own (<code>~/.aidaemon/remote-key</code>), and pairing links and QR codes carry its address. The app connects straight to your computer when the network allows, and through a relay otherwise: the project's <code>relay.aidaemon.ai</code> by default, or your own <code>iroh-relay</code> servers in <code>relays</code>. Traffic is end-to-end encrypted, so a relay sees your computer's address but never what it says.</p>
<ul>
  <li>Over this path a device may only pair and sign in until it has a session, a session works only from the device that signed in for it, and the owner's local token is refused.</li>
  <li>Pictures and files, live views, terminals and <code>aidaemon share-screen</code> work over it too, through a local bridge in the app.</li>
  <li>On the project's relay the daemon publishes which relay it is on to <code>dns.aidaemon.ai</code> (the relay URL only, signed with its key, never an IP address), so an app whose saved relay went stale still finds it. Self-hosted relays use neither.</li>
  <li><code>[client_gateway.remote] enabled = false</code> turns it off. The project's relay and lookup servers are set up as in <a href="https://github.com/davo20019/aidaemon/tree/master/deploy" target="_blank" rel="noopener">deploy/</a>.</li>
</ul>

<h2>Tunnels (optional)</h2>
<p>You don't need a tunnel to reach AIDaemon. Use one only if you want the gateway at an address of your own. Let the daemon run the tunnel itself:</p>
${codeBlock(`[exposure.client_gateway]
adapter = "tailscale"        # private to your tailnet; mode = "funnel" makes it public`, 'toml', 'config.toml')}
<p>Adapters: <code>tailscale</code> (<code>serve</code> or <code>funnel</code>), <code>cloudflare</code> (<code>named</code>, or <code>quick</code> for a throwaway address), <code>manual</code> (the <code>url</code> of a reverse proxy you run) and <code>command</code>. <code>cloudflared</code> or <code>tailscale</code> must be on <code>PATH</code>, or named with <code>binary = "..."</code>. Changes apply after a restart; <code>/exposure</code> shows each tunnel's state. An SSH tunnel to port 8788 also works.</p>
`
  },
  {
    slug: '/app/terminals',
    section: 'App',
    title: 'Terminals',
    description: 'Your own terminals on the daemon\'s computer from the app on a phone, browser or computer: a shell or a coding agent in a folder you choose, shared between screens, kept across daemon restarts.',
    content: () => `
<h1>Terminals</h1>
<p class="lead">Your own terminals on the daemon's computer, opened from the app on your phone, browser or computer. A terminal keeps running there, and any of your devices can pick it up.</p>

<h2>Opening one</h2>
<ol>
  <li>On the app's new screen pick <strong>Terminal</strong> (Chat &middot; Code &middot; Terminal), or press <strong>New terminal</strong> in the drawer.</li>
  <li>Choose a folder: your home folder, one of your projects, or any path.</li>
  <li>Choose what to run: your login shell, or a coding agent installed and signed in on that computer (Claude Code, Codex, Gemini CLI and the others), typed into the shell for you. The agent signs in as it does in your own terminal; AIDaemon passes it no key.</li>
</ol>
<p>Terminals are tied to no conversation, and several run at once. The drawer's <strong>Terminals</strong> list shows them.</p>

<h2>On every screen</h2>
<ul>
  <li>Open a terminal from another device and you're in the same session, with its screen and scrollback. Two screens can share one; the screen you type on sets its size.</li>
  <li>On a phone the terminal takes typing directly, and a key bar over the keyboard adds Esc, Tab, Shift+Tab, Ctrl, Ctrl+C, the arrows, Backspace and Enter.</li>
  <li>Terminals opened from Telegram with <code>/terminal</code> are in the same list, so they show in the app too.</li>
</ul>

<h2>How long one runs</h2>
<p>A terminal keeps running when you close the app, until it exits or you close it. On macOS and Linux it also survives a daemon restart (an update, a crash): a terminal host process (<code>aidaemon term-host</code>) holds the shells, and the new daemon picks each one up, with what runs in it. <code>AIDAEMON_SHELL_HOST=off</code> keeps shells in the daemon instead, as on Windows.</p>

<h2>Who can use one</h2>
<ul>
  <li><strong>Your devices:</strong> a device that may control the daemon and answer every approval.</li>
  <li><strong>An e-ink reader:</strong> only at Full access, and only once you allow it under Settings &rarr; Paired devices. It then gets a Terminal tab, in project folders only, where it can list, open, read and type into terminals. It runs at most 4 terminals of its own, and those close when the reader is unpaired, its level is lowered, its scopes change or its terminal grant is withdrawn. Your own terminals stay. Only a device that may use a shell itself can allow a reader.</li>
</ul>

<h2>A conversation's own terminal</h2>
<p>Each conversation also has its own shell, its details' <strong>Terminal</strong> tab, started in its folder. The agent can read it, and types into it only once you allow. See <a href="/app">The AIDaemon App</a>.</p>

<h2>Configuration</h2>
${codeBlock(`[shells]
enabled = true
max_shells = 16`, 'toml', 'config.toml')}
${configTable([
  ['enabled', 'bool', 'true', 'Offer terminals: yours and conversation terminals. <code>false</code> turns them all off; the Telegram and relay terminal bridge still works.'],
  ['max_shells', 'integer', '16', 'Shells running at once, across all terminals'],
])}
`
  },
  {
    slug: '/configuration',
    section: 'Configuration',
    title: 'Full config.toml Reference',
    description: 'Complete config.toml reference for AIDaemon. All configuration sections, keys, types, and defaults.',
    content: () => `
<h1>Configuration</h1>
<p class="lead">Complete reference for <code>config.toml</code>. All sections and their defaults.</p>

<h2>[provider]</h2>
${configTable([
  ['kind', 'string', '"openai_compatible"', 'Provider type: <code>openai_compatible</code>, <code>openai_chatgpt</code>, <code>anthropic</code>, <code>google_genai</code> or <code>xai_native</code>. See <a href="/providers">Providers</a>.'],
  ['api_key', 'string', '—', 'API key for the provider (required)'],
  ['gateway_token', 'string', 'null', 'Optional Cloudflare AI Gateway token used as <code>cf-aig-authorization</code>'],
  ['base_url', 'string', '"https://api.openai.com/v1"', 'API base URL (set it for any <code>openai_compatible</code> service other than OpenAI; optional for <code>anthropic</code>, with or without <code>/v1</code>)'],
  ['reasoning_effort', 'string', 'null', 'Extended thinking, e.g. <code>low</code>, <code>medium</code>, <code>high</code>, <code>off</code>'],
  ['max_tokens', 'integer', 'null', 'Output cap per call'],
  ['extra_headers', 'table', 'null', 'Extra HTTP headers sent with every call (values may be <code>"keychain"</code>)'],
  ['auto_upgrade', 'bool', 'true', 'Move the model in use to the newest version of its line once the provider lists it (checked daily, proven with one tool call first). Pay-per-token providers are only told. See <a href="/providers">Providers</a>.'],
])}

<h2>[[provider.fallbacks]]</h2>
<p>Ordered cross-provider fallbacks, each with the same keys as <code>[provider]</code> and its own <code>[provider.fallbacks.models]</code>. A provider whose quota, credit or key fails is skipped until its stated reset.</p>

<h2>[provider.models]</h2>
${configTable([
  ['primary', 'string', '(provider default)', 'Default model for general queries'],
  ['fast', 'string', '(provider default)', 'Low-latency model for simple turns (prefer non-reasoning instruct models)'],
  ['smart', 'string', '(provider default)', 'Model for complex execution turns (can be the same as primary)'],
  ['default', 'string', '—', 'The model for normal requests (<code>primary</code> is the older name for it)'],
  ['fallback', 'array', '[]', 'Ordered models tried when calls fail'],
])}

${callout('info', 'Model Defaults', 'Provider-aware defaults are filled automatically by first-run setup (from the provider catalog) and may change across releases as provider catalogs evolve. For production, pin explicit model IDs in <code>[provider.models]</code>. If all three tiers resolve to the same model, auto-routing is disabled. See <a href="/router">Model Routing</a>.')}
${callout('warn', 'Fast Tier Guidance', 'Set <code>provider.models.fast</code> to a cheap non-reasoning instruction model for routing. Avoid reasoning/thinking models in <code>fast</code> because they usually increase token burn and latency for no routing benefit.')}

<h2>[telegram]</h2>
${configTable([
  ['bot_token', 'string', '—', 'Telegram bot token from @BotFather (required)'],
  ['allowed_user_ids', 'array', '[]', 'Numeric Telegram user IDs allowed to chat. Empty: the bot has no owner yet and answers only a direct message carrying its one-time claim code (<code>/claim XXXX-XXXX-XXXX</code>); whoever sends it becomes its owner, and no one else is allowed.'],
])}

<h2>[slack]</h2>
<p>Requires the <code>slack</code> feature flag at compile time. See <a href="/slack">Slack</a> for full setup guide.</p>
${configTable([
  ['enabled', 'bool', 'false', 'Enable the Slack channel'],
  ['app_token', 'string', '—', 'Slack App-Level Token for Socket Mode (<code>xapp-...</code>)'],
  ['bot_token', 'string', '—', 'Slack Bot Token for Web API (<code>xoxb-...</code>)'],
  ['allowed_user_ids', 'array', '[]', 'Slack user IDs allowed to interact. Empty: the bot has no owner yet and answers only a direct message carrying its one-time claim code (<code>/claim XXXX-XXXX-XXXX</code>); whoever sends it becomes its owner, and no one else is allowed.'],
  ['use_threads', 'bool', 'true', 'Reply in threads by default'],
])}

<h2>[discord]</h2>
<p>Requires the <code>discord</code> feature flag at compile time. See <a href="/discord">Discord</a> for full setup guide.</p>
${configTable([
  ['bot_token', 'string', '&mdash;', 'Discord bot token from the Developer Portal'],
  ['allowed_user_ids', 'array', '[]', 'Discord user IDs allowed to interact. Empty: the bot has no owner yet and answers only a direct message carrying its one-time claim code (<code>/claim XXXX-XXXX-XXXX</code>); whoever sends it becomes its owner, and no one else is allowed.'],
  ['guild_id', 'integer', 'null', 'Optional guild/server ID to restrict the bot to a single server'],
])}

<p>For more than one bot, use <code>[[telegram_bots]]</code>, <code>[[slack_bots]]</code> or <code>[[discord_bots]]</code>: one entry per bot, with the same token and user keys.</p>

<h2>[state]</h2>
${configTable([
  ['db_path', 'string', '"aidaemon.db"', 'Path to SQLite database file'],
  ['working_memory_cap', 'integer', '50', 'Max messages per session kept in memory'],
  ['consolidation_interval_hours', 'integer', '6', 'Hours between memory consolidation runs'],
  ['max_facts', 'integer', '20', 'Maximum number of facts injected into the system prompt'],
  ['daily_token_budget', 'integer', 'null', 'Ignored since 0.20.0 (logged once at startup). Cap spend with a provider spend limit; per-goal budgets and <code>subagents.task_token_budget</code> still apply.'],
  ['encryption_key', 'string', 'null', 'SQLCipher encryption key (requires <code>encryption</code> feature). AES-256 at rest.'],
  ['upgrade_backups', 'integer', '2', 'Snapshots kept in <code>backups/</code> next to the database, one written when a new AIDaemon version first starts on it. <code>0</code> turns it off.'],
])}

<h3>[state.retention]</h3>
<p>Automatic cleanup of old data, in days. <code>0</code> turns cleanup off for that kind.</p>
${configTable([
  ['messages_days', 'integer', '90', 'Consolidated messages'],
  ['diagnostic_events_days', 'integer', '7', 'Consolidated diagnostic and tool events'],
  ['superseded_facts_days', 'integer', '90', 'Older versions of facts'],
  ['token_usage_aggregate_days', 'integer', '30', 'Raw token usage is folded into daily totals after this'],
  ['episodes_days', 'integer', '365', 'Episodes never recalled'],
  ['goals_days', 'integer', '180', 'Completed or abandoned goals'],
])}

<h2>[memory]</h2>
${configTable([
  ['backend', 'string', '"daemon"', '<code>daemon</code> (built-in memory) or <code>sdk</code> (the aidaemon-memory crate; build with <code>--features sdk-memory</code>)'],
  ['path', 'string', '"aidaemon-memory.db"', 'SQLite file for the <code>sdk</code> backend'],
  ['embedding_model', 'string', '"AllMiniLML6V2Q"', 'Local fastembed model, e.g. <code>AllMiniLML6V2</code>, <code>BGESmallENV15</code>, <code>BGEBaseENV15</code>, <code>ParaphraseMLMiniLML12V2</code>. Changing it re-embeds stored memory once, in the background.'],
  ['project_memory', 'bool', 'true', 'A conversation placed in a project keeps what it learns in that project\'s own notes'],
  ['projects_dir', 'string', '"~/.aidaemon/projects"', 'Where project notes live (one directory per project id)'],
])}

<h2>[terminal]</h2>
${configTable([
  ['allowed_prefixes', 'array', '(see below)', 'Command prefixes auto-approved without user confirmation'],
  ['initial_timeout_secs', 'integer', '30', 'Timeout in seconds for initial command execution'],
  ['max_output_chars', 'integer', '16000', 'Output kept inline; a longer output is saved whole in the session\'s spill folder, and the cut keeps head and tail and names that file'],
  ['permission_mode', 'string', '"default"', 'How long approvals last: <code>default</code> or <code>cautious</code>. See <a href="/tools/command-risk">Command Risk</a>. An older <code>yolo</code> becomes <code>[authority] owner_default = "full_access"</code> at start.'],
  ['confinement', 'string', '"host"', '<code>host</code> runs commands as you; <code>sandbox</code> runs each one in the OS sandbox (seatbelt on macOS, bubblewrap or the Codex sandbox on Linux) with task-scoped file and network access'],
])}

<p>Default allowed prefixes:</p>
${codeBlock(`ls, cat, head, tail, echo, date, whoami, pwd, find, wc,
grep, tree, file, stat, uname, df, du, ps, which, env, printenv`, 'text')}

${callout('warn', 'Shell Operators', 'A chained command (<code>;</code> <code>|</code> <code>&amp;&amp;</code> <code>||</code>) runs without asking only when every part starts with a program in <code>allowed_prefixes</code>. Commands with <code>$()</code> or backticks, redirections into files, or programs launched through another program always ask.')}

<h2>[authority]</h2>
<p>AIDaemon's one permission level (Settings: AIDaemon permissions). It is the most AIDaemon, its sub-agents and every coding agent may do.</p>
${configTable([
  ['owner_default', 'string', '"full"', '<code>read_only</code> (only tools that read), <code>full</code> (Standard: every tool, risky terminal commands asked first) or <code>full_access</code> (every terminal command runs without asking; <code>/trustall</code> switches it). Raising it from an app or chat takes one approval from a paired device; lowering it is immediate.'],
])}

<h2>[shells]</h2>
<p>Your own <a href="/app/terminals">terminals</a>, and the terminal each conversation has in the app (the details pane\'s Terminal tab), shared by you and the agent.</p>
${configTable([
  ['enabled', 'bool', 'true', 'Offer terminals: yours and conversation terminals. <code>false</code> turns them all off; the Telegram and relay terminal bridge still works.'],
  ['max_shells', 'integer', '16', 'Shells running at once, across all terminals'],
])}

<h2>[daemon]</h2>
${configTable([
  ['health_port', 'integer', '8080', 'Port for the health check HTTP endpoint'],
  ['health_bind', 'string', '"127.0.0.1"', 'Bind address. Use "0.0.0.0" for external access.'],
  ['dashboard_enabled', 'bool', 'true', 'Also serve the OAuth callback and the mandate wake webhook on the health port'],
])}

<h2>[triggers.email]</h2>
${configTable([
  ['host', 'string', '—', 'IMAP server hostname (e.g., imap.gmail.com)'],
  ['port', 'integer', '—', 'IMAP port (typically 993 for TLS)'],
  ['username', 'string', '—', 'Email account username'],
  ['password', 'string', '—', 'Email account password or app-specific password'],
  ['folder', 'string', '"INBOX"', 'IMAP folder to monitor'],
])}

<h2>[mcp.&lt;name&gt;]</h2>
${configTable([
  ['command', 'string', '—', 'Executable path or name for the MCP server'],
  ['args', 'array', '[]', 'Command-line arguments'],
  ['env', 'table', '{}', 'Environment variables for the server'],
  ['read_only_tools', 'array', '[]', 'Tools of this server you declare read-only; their calls are not asked first'],
])}

<h2>[browser]</h2>
${configTable([
  ['enabled', 'bool', 'false', 'Enable browser automation tool'],
  ['headless', 'bool', 'true', 'Run Chrome without a visible window'],
  ['screenshot_width', 'integer', '1280', 'Browser viewport width in pixels'],
  ['screenshot_height', 'integer', '720', 'Browser viewport height in pixels'],
  ['user_data_dir', 'string', '~/.aidaemon/chrome-profile', 'Chrome profile directory for persistent sessions'],
  ['profile', 'string', 'Default', 'Chrome profile name within user_data_dir'],
  ['remote_debugging_port', 'integer', 'null', 'Connect to existing Chrome on this port (advanced)'],
  ['keep_sign_ins', 'bool', 'true', 'Keep sign-ins in the agent\'s own browser profile, so you sign in to a site once'],
])}

<h2>[skills]</h2>
${configTable([
  ['dir', 'string', '"skills"', 'Directory containing skill markdown files'],
  ['enabled', 'bool', 'true', 'Enable the skills system'],
  ['registries', 'array', '[]', 'URLs of skill registry JSON manifests for browsing/installing skills'],
])}

<h2>[subagents]</h2>
${configTable([
  ['enabled', 'bool', 'true', 'Allow the agent to spawn sub-agents'],
  ['max_depth', 'integer', '3', 'Maximum nesting level for sub-agent recursion'],
  ['max_iterations', 'integer', '10', 'Legacy. Sub-agents have no step limit by default; setting this (or <code>max_iterations_cap</code>, default 25) switches to a hard limit.'],
  ['max_response_chars', 'integer', '8000', 'Truncate sub-agent responses beyond this length'],
  ['timeout_secs', 'integer', '300', 'Seconds a sub-agent may go without progress (no tool call, no model reply) before it is stopped. It never limits total run time.'],
])}

<h2>[client_gateway]</h2>
<p>Serves the <a href="/app">AIDaemon app</a> and paired devices. Full reference: <a href="/app/gateway">Client Gateway &amp; Pairing</a>.</p>
${configTable([
  ['enabled', 'bool', 'false', 'Serve the Client Gateway'],
  ['bind', 'string', '"127.0.0.1"', 'Loopback only'],
  ['port', 'integer', '8788', 'Listen port'],
  ['public_url', 'string', 'null', 'HTTPS tunnel address for pairing links (optional; remote access over iroh needs none)'],
])}
<p><code>[client_gateway.remote]</code> (<code>enabled</code>, <code>relays</code>, <code>web_app</code>) controls remote access over iroh; see <a href="/app/gateway">Client Gateway &amp; Pairing</a>.</p>

<h2>[surfaces]</h2>
<p>Live views: watch and take over the agent's browser from a paired app.</p>
${configTable([
  ['enabled', 'bool', 'true', 'Offer live views'],
  ['allow_control', 'bool', 'true', 'Allow taking control, not only watching'],
  ['control_anytime', 'bool', 'true', 'Take control without the agent asking; <code>false</code>: only during a handoff'],
  ['desktop', 'bool', 'false', 'macOS with <code>[computer_use]</code>: also watch and drive this computer\'s displays'],
  ['max_live_sessions', 'integer', '8', 'Live views open at once'],
  ['max_fps', 'integer', '20', 'Most frames per second a view gets'],
  ['max_width', 'integer', '1280', 'Widest frame a view gets'],
  ['disconnect_grace_secs', 'integer', '30', 'Control returns to the agent this long after your device stops watching'],
  ['idle_release_secs', 'integer', '900', 'Control returns to the agent after this long with no input'],
])}

<h2>[cli_agents]</h2>
${configTable([
  ['enabled', 'bool', 'false', 'Enable CLI agent delegation tool'],
  ['timeout_secs', 'integer', '600', 'After this long a CLI agent keeps running in the background, and its result is delivered when it finishes'],
  ['max_output_chars', 'integer', '16000', 'Global max output length from CLI agents'],
  ['max_concurrent', 'integer', '6', 'Coding agents running at once across every conversation; later launches wait in line and start by themselves'],
  ['background_timeout_secs', 'integer', '0', 'Optional total-time cap for a background run (paused while waiting on an approval). <code>0</code>: none'],
  ['idle_timeout_secs', 'integer', '600', 'A background run silent this long is stopped as stalled (paused while waiting on an approval)'],
])}

<h2>[cli_agents.permissions]</h2>
<p>How much each coding agent may do on its own, by name, never more than <code>[authority] owner_default</code> allows: <code>same</code> (as AIDaemon), <code>checked</code>, <code>every_command</code> or <code>full_access</code>. An agent not listed runs checked when it can be. Settings: Coding agent permissions.</p>

<h2>[cli_agents.tools.&lt;name&gt;]</h2>
${configTable([
  ['command', 'string', '—', 'Command to execute'],
  ['args', 'array', '[]', 'Default arguments passed to the command'],
  ['description', 'string', '—', 'Tool description shown to the LLM'],
  ['timeout_secs', 'integer', 'null', 'Override global timeout for this tool'],
  ['max_output_chars', 'integer', 'null', 'Override global max output for this tool'],
  ['protocol', 'string', 'null', '<code>"acp"</code> hosts an agent that speaks the Agent Client Protocol; each action it takes is asked first'],
])}

<h2>[search]</h2>
${configTable([
  ['backend', 'string', '"duckduckgo"', 'Search backend: <code>duckduckgo</code> (no key needed), <code>brave</code> or <code>searxng</code>'],
  ['api_key', 'string', '""', 'API key for Brave search (supports <code>"keychain"</code>)'],
  ['searxng_url', 'string', '""', 'Address of your own SearxNG instance'],
  ['parallel', 'bool', 'true', 'Query every configured backend at once and merge the results'],
])}

<h2>[heartbeat]</h2>
<p>Runs scheduled tasks and background work. Schedules are created by asking the agent in chat or in the app, not in this file; an old <code>[scheduler]</code> section is ignored. See <a href="/scheduler">Scheduled Tasks</a>.</p>
${configTable([
  ['enabled', 'bool', 'true', 'Run scheduled and background work'],
  ['tick_interval_secs', 'integer', '30', 'How often due work is checked'],
  ['max_concurrent_llm_tasks', 'integer', '3', 'Most model-backed tasks running at once'],
])}

<h2>[files]</h2>
${configTable([
  ['enabled', 'bool', 'true', 'Enable file transfer tools (send/receive)'],
  ['inbox_dir', 'string', '"~/.aidaemon/files/inbox"', 'Directory for received files from Telegram'],
  ['outbox_dirs', 'array', '["~"]', 'Directories the agent is allowed to send files from'],
  ['max_file_size_mb', 'integer', '10', 'Maximum file size for transfers in MB'],
  ['retention_hours', 'integer', '24', 'Hours to retain received files before cleanup'],
])}

<h2>[agent]</h2>
${configTable([
  ['name', 'string', '"aidaemon"', 'The assistant\'s name'],
  ['persona_file', 'string', 'null', 'Markdown persona file (relative paths resolve next to <code>config.toml</code>)'],
])}

<h2>[execution]</h2>
<p>Where the agent's commands and file tools run.</p>
${configTable([
  ['backend', 'string', '"local"', '<code>local</code>, <code>docker</code> (settings in <code>[execution.docker]</code>) or <code>ssh</code> (settings in <code>[execution.ssh]</code>)'],
  ['workspace_root', 'string', 'null', 'Working directory for relative paths. Local default: the daemon\'s folder.'],
  ['allow_outside_workspace', 'bool', 'true (local)', 'Let path-based tools reach outside <code>workspace_root</code>. Defaults to false for remote backends.'],
])}

<h2>[checkpoints]</h2>
<p>Beta: a shadow-Git snapshot of the workspace before the first file change in each turn. <code>enabled = false</code> by default.</p>

<h2>[computer_use]</h2>
<p>Operating native macOS apps (build with <code>--features computer_use-macos</code>). <code>enabled = false</code> by default.</p>

<h2>[exposure.client_gateway]</h2>
<p>An optional tunnel the daemon runs so the gateway has an address of your own; phones reach it without one. See <a href="/app/gateway">Client Gateway &amp; Pairing</a>.</p>

<h2>Secrets Management</h2>
<p>Sensitive config values support two resolution methods beyond plain text, plus an optional env-only storage mode:</p>

<h3>OS Keychain</h3>
<p>Set any secret field to <code>"keychain"</code> to resolve it from the OS keychain (macOS Keychain, Windows Credential Manager, Linux secret-service):</p>
${codeBlock(`[provider]
api_key = "keychain"    # Resolved from keychain entry "api_key"

[telegram]
bot_token = "keychain"  # Resolved from keychain entry "bot_token"`, 'toml')}

<p>Store values with the <code>keychain</code> CLI command before first run:</p>
${codeBlock(`# Store a secret (prompts interactively)
aidaemon keychain set api_key
aidaemon keychain set bot_token

# Verify a stored secret (shows masked value)
aidaemon keychain get api_key

# Remove a secret
aidaemon keychain delete api_key`, 'bash')}

${callout('tip', 'Security', 'The <code>set</code> command prompts for the value interactively with confirmation, keeping secrets out of your shell history.')}

<h3>Environment Variables</h3>
<p>Use <code>\${VAR_NAME}</code> syntax anywhere in config values:</p>
${codeBlock(`[provider]
api_key = "\${GOOGLE_API_KEY}"

[telegram]
bot_token = "\${TELEGRAM_BOT_TOKEN}"`, 'toml')}

<h3>Env-only Mode (No Keychain)</h3>
<p>If you prefer not to use the OS keychain, set these runtime environment variables:</p>
${codeBlock(`# Disable OS keychain storage and use env file-backed secrets
export AIDAEMON_NO_KEYCHAIN=1

# Optional: choose a specific env file path (default: ./.env)
export AIDAEMON_ENV_FILE=/absolute/path/to/.env`, 'bash')}

<p>In this mode, AIDaemon reads secrets from the selected env file (or process environment when no env file exists) and persists secret updates back to that env file &mdash; including OAuth access/refresh token rotation.</p>

${callout('warning', 'Env-only Security', 'Keep the env file private (<code>chmod 600</code>) and out of version control.')}

${callout('info', 'Supported Keychain Fields', 'Fields supporting <code>"keychain"</code>: <code>provider.api_key</code>, <code>provider.gateway_token</code>, <code>telegram.bot_token</code>, <code>slack.app_token</code>, <code>slack.bot_token</code>, <code>discord.bot_token</code>, <code>triggers.email.password</code>, <code>state.encryption_key</code>, <code>search.api_key</code>, and <code>http_auth.*</code> profile fields.')}

<p>The keychain entry each field reads (the name to give <code>aidaemon keychain set</code>):</p>
<ul>
  <li><code>provider.api_key</code> &rarr; <code>api_key</code>; the first <code>[[provider.fallbacks]]</code> entry &rarr; <code>provider_fallback_0_api_key</code></li>
  <li><code>provider.gateway_token</code> &rarr; <code>gateway_token</code></li>
  <li><code>telegram.bot_token</code> &rarr; <code>bot_token</code></li>
  <li><code>slack.app_token</code> / <code>slack.bot_token</code> &rarr; <code>slack_app_token</code> / <code>slack_bot_token</code></li>
  <li><code>discord.bot_token</code> &rarr; <code>discord_bot_token</code></li>
  <li><code>triggers.email.password</code> &rarr; <code>email_password</code></li>
  <li><code>state.encryption_key</code> &rarr; <code>encryption_key</code></li>
  <li><code>search.api_key</code> &rarr; <code>search_api_key</code></li>
</ul>

<h2>[health]</h2>
<p>Health monitoring system. See <a href="/health-monitoring">Health Monitoring</a>.</p>
${configTable([
  ['enabled', 'bool', 'false', 'Enable the health monitoring system'],
  ['tick_interval_secs', 'integer', '30', 'How often to check for due probes'],
  ['result_retention_days', 'integer', '7', 'Days to retain health check results'],
])}

<h2>[[health.probes]]</h2>
${configTable([
  ['name', 'string', '&mdash;', 'Probe name'],
  ['type', 'string', '&mdash;', 'Probe type: <code>http</code>, <code>command</code>, <code>file</code> or <code>port</code> (<code>tcp</code>)'],
  ['target', 'string', '&mdash;', 'Target URL, command, file path, or host:port'],
  ['schedule', 'string', '&mdash;', 'Cron expression or interval'],
  ['consecutive_failures_alert', 'integer', '3', 'Alert after N consecutive failures'],
  ['alert_session_ids', 'array', '[]', 'Session IDs to notify on alert'],
])}

<h2>[updates]</h2>
<p>Self-update system. See <a href="/updates">Self-Updater</a>.</p>
${configTable([
  ['mode', 'string', '"check_only"', 'Update mode: enable, check_only, or disable'],
  ['check_interval_hours', 'integer', '24', 'Hours between update checks'],
  ['check_at_utc_hour', 'integer', 'null', 'Specific UTC hour (0-23) for daily check'],
  ['confirmation_timeout_mins', 'integer', '60', 'Minutes to wait for user approval'],
])}

<h2>[people]</h2>
<p>People Intelligence — a personal contact book managed by your assistant. See <a href="/tools/people">People Intelligence</a>.</p>
${configTable([
  ['enabled', 'bool', 'false', 'Initial state for people intelligence (can be toggled at runtime via chat)'],
  ['fact_retention_days', 'integer', '180', 'Days before unconfirmed auto-extracted facts are pruned'],
  ['reconnect_reminder_days', 'integer', '30', 'Days of inactivity before suggesting a reconnect'],
])}

<h2>Example Config</h2>
${codeBlock(`[provider]
kind = "google_genai"
api_key = "AIza..."

[provider.models]
primary = "gemini-4-hydrogen"
fast = "gemini-3.5-flash-lite"
smart = "gemini-4-argon"

[telegram]
bot_token = "123456:ABC-DEF..."
allowed_user_ids = [123456789]

# Slack (requires --features slack)
# [slack]
# enabled = true
# app_token = "xapp-..."
# bot_token = "xoxb-..."
# allowed_user_ids = ["U123456789"]
# use_threads = true

[state]
db_path = "aidaemon.db"
working_memory_cap = 50
max_facts = 100

[terminal]
allowed_prefixes = ["ls", "cat", "head", "tail", "echo", "date", "whoami"]

[daemon]
health_port = 8080

[mcp.filesystem]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/allowed/dir"]

[browser]
enabled = true
headless = true

[skills]
dir = "skills"
enabled = true

[search]
backend = "duckduckgo"

[files]
enabled = true
inbox_dir = "~/.aidaemon/files/inbox"
outbox_dirs = ["~"]

# Discord (requires --features discord)
# [discord]
# bot_token = "MTIz..."
# allowed_user_ids = [123456789012345678]

# Health monitoring
[health]
enabled = true

[[health.probes]]
name = "API Server"
type = "http"
target = "https://api.example.com/health"
schedule = "every 5m"

# People intelligence (opt-in, can also enable via chat)
# [people]
# enabled = true

# Self-updater
[updates]
mode = "check_only"`, 'toml', 'config.toml')}
`
  },
  {
    slug: '/providers',
    section: 'Configuration',
    title: 'Provider Setup',
    description: 'Configure LLM providers for AIDaemon: ChatGPT subscription, Anthropic, Google Gemini, OpenAI-compatible APIs, xAI, local models, fallbacks and model upgrades.',
    content: () => `
<h1>Provider Setup</h1>
<p class="lead">The app's first-run setup and Settings page write the <code>[provider]</code> section for you. This page shows what they write, for editing by hand.</p>

<h2>Provider Kinds</h2>
<table class="config-table">
<thead><tr><th>kind</th><th>Used for</th></tr></thead>
<tbody>
<tr><td><code>openai_chatgpt</code></td><td>A ChatGPT plan through sign-in (no API key)</td></tr>
<tr><td><code>anthropic</code></td><td>Anthropic's native Messages API</td></tr>
<tr><td><code>google_genai</code></td><td>Google Gemini's native API</td></tr>
<tr><td><code>xai_native</code></td><td>xAI (Grok)</td></tr>
<tr><td><code>openai_compatible</code> (default; <code>base_url</code> defaults to <code>https://api.openai.com/v1</code>)</td><td>OpenAI, OpenRouter, DeepSeek, Moonshot, MiniMax, Cloudflare AI Gateway, Ollama, llama.cpp and any OpenAI-compatible API</td></tr>
</tbody>
</table>
<p><code>api_key = "keychain"</code> reads the key from the OS keychain; <code>api_key = "\${ENV_VAR}"</code> reads it from the environment. See <a href="/configuration">Secrets Management</a>.</p>

<h2>ChatGPT subscription</h2>
<p>Runs on a ChatGPT plan instead of metered API billing. Sign in from the app, or in a terminal:</p>
${codeBlock(`aidaemon auth login openai          # add --paste for headless/remote installs
aidaemon auth status
aidaemon auth logout openai`, 'bash')}
${codeBlock(`[provider]
kind = "openai_chatgpt"
api_key = ""                        # unused; credentials come from the sign-in

[provider.models]
primary = "gpt-6-sol"
fast = "gpt-6-luna"
smart = "gpt-6-sol"`, 'toml')}
<p>When the plan's usage limit is reached, the call moves straight to your fallback providers until the stated reset. Settings shows the plan's 5-hour and weekly limits.</p>

<h2>Anthropic</h2>
${codeBlock(`[provider]
kind = "anthropic"
api_key = "keychain"
# base_url = "https://api.anthropic.com/v1"   # optional; with or without /v1

[provider.models]
primary = "claude-sonnet-5-5"
fast = "claude-haiku-5-5"
smart = "claude-opus-5-5"`, 'toml')}
${callout('info', 'Base URL', 'The API root may be given with or without a trailing <code>/v1</code> (the provider catalog uses <code>https://api.anthropic.com/v1</code>); requests always go to <code>/v1/messages</code>. Before 0.21.0 a base URL ending in <code>/v1</code> was sent to <code>/v1/v1/messages</code> and every call failed with a 404.')}
<h3>Prompt cache</h3>
<p>AIDaemon uses Anthropic's prompt cache. The fixed prefix (tool definitions and the system prompt) is cached for one hour, so a reply after a pause, or a new conversation within the hour, reads it from the cache. The conversation tail keeps the five-minute cache. Deferred tools are declared up front, so loading one with <code>load_tools</code> no longer rewrites the cache. <code>reasoning_effort</code> (<code>low</code>, <code>medium</code>, <code>high</code>, <code>off</code>) maps to extended thinking.</p>

<h2>Google Gemini</h2>
<p>Native Google Generative AI API, with a key from <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>.</p>
${codeBlock(`[provider]
kind = "google_genai"
api_key = "keychain"

[provider.models]
primary = "gemini-4-hydrogen"
fast = "gemini-3.5-flash-lite"
smart = "gemini-4-argon"`, 'toml')}
<p>When a request offers no tools, Gemini can ground its answer with Google Search. Tool results are sent back as user-role parts, as current Gemini models require (fixed in 0.21.0: before, a turn with a tool call kept falling back and never replied). A daily quota that runs out moves the call to your fallback providers at once.</p>

<h2>OpenAI</h2>
${codeBlock(`[provider]
kind = "openai_compatible"
api_key = "keychain"
base_url = "https://api.openai.com/v1"

[provider.models]
primary = "gpt-5"
fast = "gpt-5"
smart = "gpt-5"`, 'toml')}

<h2>xAI (Grok)</h2>
${codeBlock(`[provider]
kind = "xai_native"
api_key = "keychain"
base_url = "https://api.x.ai/v1"

[provider.models]
primary = "grok-4"
fast = "grok-4"
smart = "grok-4"`, 'toml')}

<h2>OpenRouter</h2>
<p>Models from many providers through one key and the OpenAI-compatible format. Settings shows the key's balance. The provider list also has <strong>Anthropic (via OpenRouter)</strong> (<code>anthropic/claude-sonnet-4</code>, <code>anthropic/claude-haiku-4</code>, <code>anthropic/claude-opus-4</code> with an OpenRouter key), offered in Settings but not at first run.</p>
${codeBlock(`[provider]
kind = "openai_compatible"
api_key = "keychain"
base_url = "https://openrouter.ai/api/v1"

[provider.models]
primary = "moonshotai/kimi-k2.5"
fast = "moonshotai/kimi-k2.5"
smart = "moonshotai/kimi-k2.5"`, 'toml')}

<h2>DeepSeek</h2>
${codeBlock(`[provider]
kind = "openai_compatible"
api_key = "keychain"
base_url = "https://api.deepseek.com"

[provider.models]
primary = "deepseek-chat"
fast = "deepseek-chat"
smart = "deepseek-reasoner"`, 'toml')}

<h2>Moonshot AI (Kimi)</h2>
${codeBlock(`[provider]
kind = "openai_compatible"
api_key = "keychain"
base_url = "https://api.moonshot.ai/v1"

[provider.models]
primary = "kimi-k2.5"
fast = "kimi-k2.5"
smart = "kimi-k2-thinking"`, 'toml')}

<h2>MiniMax</h2>
${codeBlock(`[provider]
kind = "openai_compatible"
api_key = "keychain"
base_url = "https://api.minimax.io/v1"

[provider.models]
primary = "MiniMax-M2.5"
fast = "MiniMax-M2.5-highspeed"
smart = "MiniMax-M2.5"`, 'toml')}

<h2>Cloudflare AI Gateway</h2>
<p>Sits in front of upstream providers and exposes an OpenAI-compatible endpoint.</p>
${codeBlock(`[provider]
kind = "openai_compatible"
api_key = "keychain"          # upstream provider key
gateway_token = "keychain"    # optional: Authenticated Gateway mode
base_url = "https://gateway.ai.cloudflare.com/v1/<ACCOUNT_ID>/<GATEWAY_ID>/compat"

[provider.models]
primary = "your-model-id"`, 'toml')}
${callout('info', 'Cloudflare Auth Modes', 'You can run with just <code>api_key</code> (basic mode), or add <code>gateway_token</code> to send <code>cf-aig-authorization</code> for Authenticated Gateway mode.')}

<h2>Ollama and llama.cpp (local)</h2>
<p>Self-hosted models need no key. First-run setup lists the models your server offers.</p>
${codeBlock(`[provider]
kind = "openai_compatible"
api_key = ""
base_url = "http://localhost:11434/v1"   # Ollama
# base_url = "http://localhost:8080/v1"  # llama.cpp's llama-server

[provider.models]
primary = "your-model-id"`, 'toml')}
${callout('warn', 'Local addresses', 'Use HTTPS for any server that is not on this machine: the key is sent with every request. <code>llama-server</code> and the daemon\'s health check both default to port 8080: move one of them (<code>llama-server --port 8081</code>, or <code>[daemon] health_port</code>).')}

<h2>Fallback providers</h2>
<p>Entries under <code>[[provider.fallbacks]]</code> are tried in order after the main provider's own models. A provider whose account cannot answer (a plan's usage limit, a daily quota, no credit, a rejected key) is skipped at once and stays skipped until its stated reset. Switching the main provider in Settings keeps the old one as a failover.</p>
${codeBlock(`[[provider.fallbacks]]
kind = "anthropic"
api_key = "keychain"
[provider.fallbacks.models]
default = "claude-sonnet-5-5"`, 'toml')}
<p><code>[provider.models]</code> takes either <code>primary</code> / <code>fast</code> / <code>smart</code> or <code>default</code> plus an ordered <code>fallback = [...]</code> list of models tried when calls fail.</p>

<h2>Model upgrades</h2>
<p>Once a day the daemon checks each provider's model list and moves a model to the newest version of its own line (for example <code>gpt-6-sol</code> to <code>gpt-6.2-sol</code>; never another size, a snapshot or a preview). It first proves the new model with one tool call, keeps the old one as the first fallback, and tells you. With a pay-per-token provider you are only told. Turn it off with:</p>
${codeBlock(`[provider]
auto_upgrade = false`, 'toml')}
<p>A <code>/model</code> pin postpones the upgrade.</p>
`
  },
  {
    slug: '/telegram',
    section: 'Telegram',
    title: 'Bot Setup',
    description: 'Set up AIDaemon as a Telegram bot: create a bot with BotFather, set who may use it, and optionally use webhooks.',
    content: () => `
<h1>Telegram Bot Setup</h1>
<p class="lead">Telegram is AIDaemon&rsquo;s primary channel. AIDaemon talks to the Telegram Bot API directly, using long polling by default or an optional webhook for lower latency. See also <a href="/slack">Slack</a> for workspace integration.</p>

<h2>Create a Bot</h2>
<ol>
  <li>Message <a href="https://t.me/BotFather" target="_blank" rel="noopener">@BotFather</a> on Telegram</li>
  <li>Send <code>/newbot</code> and follow the prompts</li>
  <li>Copy the bot token (format: <code>123456789:ABCdefGHIjklMNOpqrSTUvwxYZ</code>)</li>
</ol>

<h2>Get Your User ID</h2>
<p>Your numeric Telegram user ID is needed for the <code>allowed_user_ids</code> list. You can find it by messaging <a href="https://t.me/userinfobot" target="_blank" rel="noopener">@userinfobot</a>.</p>
<p>Or just message your bot: if you aren&rsquo;t allowed yet, it replies with your numeric ID and the exact <code>allowed_user_ids</code> line to add.</p>

<h2>Configuration</h2>
${codeBlock(`[telegram]
bot_token = "keychain"   # or the token itself, or "\${TELEGRAM_BOT_TOKEN}"
allowed_user_ids = [123456789]`, 'toml', 'config.toml')}

${callout('warn', 'Access Control', 'If <code>allowed_user_ids</code> is empty, the bot answers only a direct message carrying its one-time <strong>claim code</strong> (<code>/claim XXXX-XXXX-XXXX</code>). The code is shown where the bot was connected: the <code>/connect</code> reply, the setup screen, or the daemon log for a bot from config.toml. Whoever sends it becomes the owner, and that ID is saved to config.toml. Group messages are refused until an owner exists.')}

<h2>Owners and Guests</h2>
<p>Owners are listed per platform under <code>[users] owner_ids</code>. If none are set, every allowed user is an owner. Only owners can answer approvals and run commands that change things; other allowed users are guests.</p>
${codeBlock(`[users]
owner_ids = { telegram = ["123456789"] }`, 'toml', 'config.toml')}

<h2>Webhook Mode</h2>
<p>Long polling needs no setup. For lower delivery latency, a bot can receive updates by webhook instead:</p>
${codeBlock(`[telegram.webhook]
enabled = true
public_url = "https://bot.example.com"
listen_addr = "0.0.0.0:8443"

# Or give every bot a webhook automatically:
# [telegram_webhook_defaults]
# enabled = true
# base_domain = "bots.example.com"   # each bot gets <slug>.bots.example.com
# port_start = 8443`, 'toml', 'config.toml')}
<p>From chat, <code>/setup lowlatency</code> walks you through it.</p>

<h2>Features</h2>
<ul>
  <li><strong>Typing indicator</strong> &mdash; re-sent about every 3 seconds while the agent works</li>
  <li><strong>Markdown rendering</strong> &mdash; agent responses are converted to Telegram HTML</li>
  <li><strong>Long message splitting</strong> &mdash; responses over 4096 chars are split at paragraph/line boundaries</li>
  <li><strong>Screenshot sharing</strong> &mdash; browser screenshots sent as photos with captions</li>
  <li><strong>File transfer</strong> &mdash; send and receive documents, photos, audio, video via Telegram</li>
  <li><strong>Live task status</strong> &mdash; <code>/tasks</code> shows what&rsquo;s running in this chat</li>
  <li><strong>Inline approval buttons</strong> &mdash; <strong>Allow</strong>, <strong>Always allow</strong> (or <strong>Allow until restart</strong>) and <strong>Deny</strong> buttons for approvals (see <a href="/telegram/approval">Approval Flow</a>)</li>
  <li><strong>Multi-bot support</strong> &mdash; configure multiple Telegram bots with <code>[[telegram_bots]]</code> entries, or add one from chat with <code>/connect</code></li>
  <li><strong>Enhanced file handling</strong> &mdash; MIME type detection, size limits, and path security validation</li>
</ul>

<h2>Retry Behavior</h2>
<p>If the bot&rsquo;s connection stops, AIDaemon restarts it with exponential backoff:</p>
<ul>
  <li>Initial backoff: 5s</li>
  <li>Doubles each time: 5s &rarr; 10s &rarr; 20s &rarr; 40s &rarr; 60s (max), with a little random jitter</li>
  <li>Resets to 5s if the bot runs stable for 60+ seconds</li>
</ul>
`
  },
  {
    slug: '/telegram/commands',
    section: 'Telegram',
    title: 'Commands',
    description: 'Telegram commands for AIDaemon: /clear, /tasks, /cancel, /status, /model, /cost, /mode and more.',
    content: () => `
<h1>Telegram Commands</h1>
<p class="lead">Built-in slash commands for controlling the agent from Telegram. They appear in Telegram&rsquo;s <code>/</code> menu. You rarely need them: just ask in plain words and the agent picks the right tools.</p>

<p><code>/help</code> (or <code>/start</code>) shows the everyday commands; <code>/help all</code> lists every command.</p>

<h2>Conversation</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/clear</code> (or <code>/new</code>)</td><td>Start a fresh conversation. Your history is kept, and work running in this chat stops.</td></tr>
<tr><td><code>/wipe</code></td><td>Permanently delete this conversation. The first <code>/wipe</code> only explains; send it again within a few minutes to erase it. Facts already saved to memory are kept.</td></tr>
<tr><td><code>/context</code></td><td>Show how much of the conversation the agent can see</td></tr>
<tr><td><code>/project [name|none]</code></td><td>Show or change the project this chat works in</td></tr>
<tr><td><code>/memory</code></td><td>Show the memory of the project this chat works in</td></tr>
</tbody>
</table>

<h2>Work</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/tasks</code></td><td>List what&rsquo;s running in this chat, numbered</td></tr>
<tr><td><code>/cancel</code>, <code>/cancel all</code>, <code>/cancel &lt;number&gt;</code></td><td>Stop what&rsquo;s running in this chat: everything from one request, everything, or one item (numbers come from <code>/tasks</code>)</td></tr>
<tr><td><code>/status</code></td><td>This chat&rsquo;s mode, what&rsquo;s running, and the next scheduled item</td></tr>
<tr><td><code>/work [ready|running|blocked|show|comment|unblock|retry]</code></td><td>See and manage longer work that waits or runs on its own</td></tr>
<tr><td><code>/cost</code></td><td>Show token usage (last 24h, last 7 days, top models)</td></tr>
</tbody>
</table>

<h2>Models</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/model</code></td><td>Show the current model</td></tr>
<tr><td><code>/model &lt;name&gt;</code></td><td>Use one model for every chat (turns off automatic model choice)</td></tr>
<tr><td><code>/models</code></td><td>List the models your provider offers (the active one is marked)</td></tr>
<tr><td><code>/auto</code></td><td>Go back to automatic model choice</td></tr>
</tbody>
</table>

<h2>Access and Privacy</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/mode [full|unrestricted|readonly]</code></td><td>Show or change this chat&rsquo;s access mode</td></tr>
<tr><td><code>/readonly</code></td><td>Make this chat read-only for 4 hours</td></tr>
<tr><td><code>/private [off]</code></td><td>Don&rsquo;t remember or learn from your next message (<code>off</code> cancels it)</td></tr>
<tr><td><code>/trustall on|off</code></td><td>Run every terminal command without asking</td></tr>
</tbody>
</table>

<h2>Files</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/checkpoints</code></td><td>List filesystem checkpoints</td></tr>
<tr><td><code>/rollback [checkpoint-id|confirm TOKEN]</code></td><td>Preview a checkpoint rollback, then confirm it</td></tr>
</tbody>
</table>

<h2>Devices</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/pair_device</code></td><td>Pair a phone or browser with the app</td></tr>
<tr><td><code>/devices</code></td><td>List paired devices</td></tr>
<tr><td><code>/revoke_device &lt;id&gt;</code></td><td>Unpair a device</td></tr>
<tr><td><code>/exposure</code></td><td>Show the tunnels publishing the gateways</td></tr>
</tbody>
</table>

<h2>Bot Management</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/reload</code></td><td>Re-read config.toml and apply provider and model changes (see below)</td></tr>
<tr><td><code>/restart</code></td><td>Full restart: starts a new process, picking up a new binary, config and MCP servers</td></tr>
<tr><td><code>/setkey</code></td><td>Replace a provider&rsquo;s API key (works even when no model is available; private chat only)</td></tr>
<tr><td><code>/connect &lt;platform&gt; &lt;token&gt;</code></td><td>Add a new bot channel</td></tr>
<tr><td><code>/bots</code></td><td>List connected bots</td></tr>
<tr><td><code>/setup [lowlatency]</code></td><td>Setup wizard (webhooks, low latency)</td></tr>
<tr><td><code>/agent [codex|claude|gemini|opencode] [dir]</code></td><td>Start or manage CLI agent sessions</td></tr>
<tr><td><code>/terminal [lite|start|open]</code></td><td>Terminal bridge commands</td></tr>
</tbody>
</table>

${callout('info', 'Who Can Use Commands', 'Most commands are owner-only. In a shared chat, guests can use <code>/tasks</code>, <code>/private</code>, <code>/context</code>, <code>/readonly</code>, <code>/mode</code> and <code>/cancel</code>; the last four say themselves whether the guest may act.')}

<h2>Model Switching</h2>
${codeBlock(`/model claude-sonnet-5-5
# Uses claude-sonnet-5-5 in every chat and turns off automatic model choice

/auto
# Goes back to automatic model choice`, 'text')}

${callout('info', 'Model Override', 'When you set a model with <code>/model</code>, automatic model choice stays off until you send <code>/auto</code>. The <code>/model</code> choice applies to every chat. A model picked for one conversation in the app takes precedence over it.')}

<h2>Config Reload</h2>
<p><code>/reload</code> re-reads <code>config.toml</code> and applies provider and model changes without a restart. Other changes need <code>/restart</code>. If the file no longer loads, <code>/reload</code> puts back <code>config.toml.bak</code>.</p>
<p>At startup, a broken config is restored automatically, trying in order:</p>
<ol>
  <li><code>.toml.lastgood</code> &mdash; the last config that completed a model call</li>
  <li><code>.toml.bak</code> &rarr; <code>.toml.bak.1</code> &rarr; <code>.toml.bak.2</code></li>
</ol>
`
  },
  {
    slug: '/telegram/approval',
    section: 'Telegram',
    title: 'Approval Flow',
    description: 'Inline keyboard approval in Telegram for commands and actions that need your OK.',
    content: () => `
<h1>Command Approval Flow</h1>
<p class="lead">Interactive inline keyboard approval for commands and actions that need your OK.</p>

<h2>How It Works</h2>
<ol>
  <li>The agent wants to run a terminal command (or take another action) that needs your approval. A command runs without asking when you&rsquo;ve already allowed it, or when it&rsquo;s on the safe list and can run confined. Otherwise a quick risk check decides whether it is dangerous enough to ask you about.</li>
  <li>The approval card is posted in the chat where the work is running. Only an owner can answer it; a guest who shares the chat sees the card but cannot decide it.</li>
  <li>The card shows the command, its risk and any warnings, with these buttons:</li>
</ol>

<div style="margin: 1.5rem 0; padding: 1rem; background: var(--bg-surface); border: 1px solid var(--border); border-radius: 6px;">
  <p style="margin-bottom: 0.75rem; color: var(--text-secondary); font-size: 0.85rem;">Approval needed:</p>
  <code style="display: block; margin-bottom: 1rem;">rm -rf /tmp/old-cache</code>
  <div style="display: flex; gap: 0.5rem;">
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--accent); border-radius: 4px; font-size: 0.75rem; color: var(--accent);">Allow</span>
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--border-bright); border-radius: 4px; font-size: 0.75rem; color: var(--text-primary);">Always allow</span>
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--danger); border-radius: 4px; font-size: 0.75rem; color: var(--danger);">Deny</span>
  </div>
</div>

<h2>Approval Options</h2>
<table class="config-table">
<thead><tr><th>Option</th><th>Behavior</th></tr></thead>
<tbody>
<tr><td><strong>Allow</strong></td><td>Run it this time only</td></tr>
<tr><td><strong>Always allow</strong></td><td>Run it and remember the program in the database (per execution target), so you aren&rsquo;t asked again, even after a restart. config.toml is not changed.</td></tr>
<tr><td><strong>Allow until restart</strong></td><td>Shown instead of <strong>Always allow</strong> for critical commands, or for everything when <code>terminal.permission_mode = "cautious"</code>. The allowance lasts until the daemon restarts.</td></tr>
<tr><td><strong>Deny</strong></td><td>Refuse &mdash; the agent is told it was denied</td></tr>
</tbody>
</table>
<p>Some actions offer only <strong>Allow</strong> and <strong>Deny</strong>. Cards also cover more than terminal commands, such as browser actions and confirming new scheduled work (<strong>Approve &amp; activate</strong> / <strong>Cancel</strong>).</p>

${callout('info', 'Expiry', 'An unanswered card expires after 5 minutes, with a reminder shortly before, and counts as <strong>Deny</strong>.')}

<h2>What Always Asks</h2>
<ul>
  <li>Commands from untrusted triggers, such as <a href="/triggers">email</a></li>
  <li>Commands asking for capabilities beyond the task</li>
  <li>Commands touching protected credential paths, even if allowed before</li>
  <li>New commands that would keep running in the background (detached)</li>
  <li>Writes that would plant persistence: shell start-up files, LaunchAgents, systemd units, cron, git hooks, <code>~/.aidaemon/AGENTS.md</code></li>
  <li>Changing configuration, OAuth, HTTP auth, skills, MCP servers, coding agents or an automation&rsquo;s instructions, workspace or schedule</li>
  <li>After the agent has read text someone else wrote (a web page, an email, a project&rsquo;s instructions from outside your trusted folders), every outward action it then tries is checked against only what <em>you</em> asked for</li>
</ul>
<p>An allowance &ldquo;for the session&rdquo; covers only its own chat and that program&rsquo;s subcommand, never a call that runs more through its flags (<code>git -c</code>, <code>curl -d @file</code>, an interpreter&rsquo;s <code>-c</code>). In a group chat, only the requester&rsquo;s own messages vouch for an address the agent sends to.</p>

${callout('warn', 'Chained Commands', 'A chained command (<code>;</code> <code>|</code> <code>&amp;&amp;</code> <code>||</code>) counts as allowed only if every part&rsquo;s program is on your permanent allow list. An allowance you gave for one session never unlocks a chain. Command substitution (<code>$()</code>, backticks) is never covered by an allowance.')}

${callout('danger', 'Untrusted Sources', 'Sessions started by triggers (like email) are untrusted. Every terminal command in them requires approval, whatever you allowed before.')}
`
  },
  {
    slug: '/slack',
    section: 'Slack',
    title: 'Workspace Setup',
    description: 'Connect AIDaemon to Slack via Socket Mode. Create a Slack app, add scopes and events, and set who may use it.',
    content: () => `
<h1>Slack Integration</h1>
<p class="lead">Connect AIDaemon to your Slack workspace via Socket Mode for real-time messaging.</p>

${callout('success', 'Pre-built Binaries', 'If you installed via the one-line script or Homebrew, Slack support is already included. Just configure <code>config.toml</code> below. The feature flag is only needed when <a href="/getting-started/build">building from source</a>.')}

<h2>Create a Slack App</h2>
<ol>
  <li>Go to <a href="https://api.slack.com/apps" target="_blank" rel="noopener">api.slack.com/apps</a> and click <strong>Create New App</strong></li>
  <li>Choose <strong>From scratch</strong>, name it (e.g., "AIDaemon"), and select your workspace</li>
  <li>Under <strong>Socket Mode</strong>, enable it and generate an <strong>App-Level Token</strong> with the <code>connections:write</code> scope &mdash; this is your <code>app_token</code> (<code>xapp-...</code>)</li>
  <li>Under <strong>OAuth &amp; Permissions</strong>, add these <strong>Bot Token Scopes</strong>:
    <ul>
      <li><code>app_mentions:read</code> &mdash; see messages that @mention the bot</li>
      <li><code>channels:history</code> &mdash; read messages and threads in public channels (also used by the <code>read_channel_history</code> tool)</li>
      <li><code>channels:read</code> &mdash; list members in public channels</li>
      <li><code>chat:write</code> &mdash; send messages</li>
      <li><code>files:read</code> &mdash; download files sent by users</li>
      <li><code>files:write</code> &mdash; upload files to Slack</li>
      <li><code>groups:history</code> &mdash; read messages and threads in private channels</li>
      <li><code>groups:read</code> &mdash; list members in private channels (needed for resolving user names in private channels)</li>
      <li><code>im:history</code> &mdash; read direct messages</li>
      <li><code>im:read</code> &mdash; read DM metadata (required for file transfers in direct messages)</li>
      <li><code>reactions:write</code> &mdash; add status reactions (hourglass during processing)</li>
      <li><code>users:read</code> &mdash; resolve user info</li>
    </ul>
  </li>
  <li>Under <strong>Event Subscriptions</strong>, enable events and subscribe to these bot events:
    <ul>
      <li><code>app_mention</code> &mdash; messages that @mention the bot</li>
      <li><code>message.channels</code> &mdash; messages in public channels</li>
      <li><code>message.groups</code> &mdash; messages in private channels</li>
      <li><code>message.im</code> &mdash; direct messages</li>
    </ul>
  </li>
  <li>Under <strong>App Home</strong>, scroll to <strong>Show Tabs</strong> and enable the <strong>Messages Tab</strong>. Check <strong>"Allow users to send Slash commands and messages from the messages tab"</strong> &mdash; without this, users cannot DM the bot.</li>
  <li>Install the app to your workspace &mdash; copy the <strong>Bot User OAuth Token</strong> (<code>xoxb-...</code>)</li>
</ol>

<h2>Configuration</h2>
${codeBlock(`[slack]
app_token = "xapp-1-..."
bot_token = "xoxb-..."
allowed_user_ids = ["U123456789"]
use_threads = true

[users]
owner_ids = { slack = ["U123456789"] }`, 'toml', 'config.toml')}

${configTable([
  ['enabled', 'bool', 'false', 'Kept for older configs; the bot starts whenever both tokens are set.'],
  ['app_token', 'string', '&mdash;', 'App-Level Token for Socket Mode (<code>xapp-...</code>). Supports <code>"keychain"</code> and <code>$&#123;ENV&#125;</code>.'],
  ['bot_token', 'string', '&mdash;', 'Bot User OAuth Token (<code>xoxb-...</code>). Supports <code>"keychain"</code> and <code>$&#123;ENV&#125;</code>.'],
  ['allowed_user_ids', 'array', '[]', 'Slack user IDs allowed to use the bot. If empty and no owners are set, the bot is claimed by a DM carrying its one-time claim code.'],
  ['use_threads', 'bool', 'true', 'Reply in threads by default. Each thread gets its own session context.'],
])}

<p>Owners are set under <code>[users] owner_ids</code>; if none are set, everyone on the allowlist is an owner. For more than one Slack bot, use <code>[[slack_bots]]</code> entries with the same keys.</p>

<h2>Find Your Slack User ID</h2>
<p>Click on your profile in Slack, then click <strong>More</strong> &rarr; <strong>Copy member ID</strong>. The format is <code>U</code> followed by alphanumeric characters (e.g., <code>U0123ABCDEF</code>).</p>

<h2>Features</h2>
<ul>
  <li><strong>Socket Mode</strong> &mdash; real-time WebSocket connection, no public URL required</li>
  <li><strong>Threaded replies</strong> &mdash; configurable threaded conversations with per-thread session context</li>
  <li><strong>File transfer</strong> &mdash; send and receive files through Slack</li>
  <li><strong>Block Kit approvals</strong> &mdash; interactive buttons for approvals (see <a href="/slack/approval">Approval Flow</a>)</li>
  <li><strong>Commands</strong> &mdash; the shared commands, typed as <code>!command</code> (for example <code>!cost</code>, <code>!model</code>, <code>!tasks</code>), plus <code>!workspace</code> and <code>!restart</code> (see <a href="/slack/commands">Commands</a>)</li>
  <li><strong>Status reactions</strong> &mdash; hourglass emoji while processing, removed on completion</li>
  <li><strong>Markdown conversion</strong> &mdash; standard markdown automatically converted to Slack mrkdwn format</li>
  <li><strong>Message chunking</strong> &mdash; long responses split to respect Slack&rsquo;s message limits</li>
  <li><strong>Auto-reconnect</strong> &mdash; exponential backoff on connection failure (5s &rarr; 60s max)</li>
  <li><strong>Multi-bot support</strong> &mdash; run several Slack bots with <code>[[slack_bots]]</code></li>
</ul>

<h2>Session Model</h2>
<p>Slack sessions are identified by channel and thread:</p>
<ul>
  <li><strong>Channel message:</strong> <code>slack:{channel_id}</code></li>
  <li><strong>Thread message:</strong> <code>slack:{channel_id}:{thread_ts}</code> (when <code>use_threads</code> is enabled)</li>
</ul>
<p>With <code>use_threads</code> on, the bot answers a top-level channel message in a new thread, so that conversation gets its own session. Session IDs are prefixed with the bot&rsquo;s name, so several bots never share a session.</p>
<p>Each session maintains its own conversation history, working memory, and facts context.</p>

${callout('warn', 'Access Control', 'If both <code>allowed_user_ids</code> and the Slack owner list are empty, the bot answers only a DM carrying its one-time claim code (<code>/claim XXXX-XXXX-XXXX</code>, shown on the setup screen or in the daemon log); whoever sends it becomes its owner and is saved to config. People not on the list who @mention the bot get a limited public role, which cannot run commands. Set <code>allowed_user_ids</code> in production.')}
`
  },
  {
    slug: '/slack/commands',
    section: 'Slack',
    title: 'Commands',
    description: 'Commands for AIDaemon in Slack, typed as !command: !clear, !tasks, !cancel, !model, !cost, !workspace and more.',
    content: () => `
<h1>Slack Commands</h1>
<p class="lead">Commands available in Slack: the shared commands, without Telegram&rsquo;s bot-management and terminal commands. Type them as <code>!command</code>, because Slack keeps <code>/</code> for its own slash commands; <code>/command</code> is accepted when Slack passes it through.</p>

<p><code>!help</code> (or <code>!start</code>) shows the everyday commands with Restart, Reload, Clear and Cost buttons; <code>!help all</code> lists every command.</p>

<h2>Conversation</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>!clear</code> (or <code>!new</code>)</td><td>Start a fresh conversation. Your history is kept, and work running in this chat stops.</td></tr>
<tr><td><code>!wipe</code></td><td>Permanently delete this conversation. The first <code>!wipe</code> only explains; send it again within a few minutes to erase it. Facts already saved to memory are kept.</td></tr>
<tr><td><code>!context</code></td><td>Show how much of the conversation the agent can see</td></tr>
<tr><td><code>!project [name|none]</code></td><td>Show or change the project this chat works in</td></tr>
<tr><td><code>!memory</code></td><td>Show the memory of the project this chat works in</td></tr>
</tbody>
</table>

<h2>Work</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>!tasks</code></td><td>List what&rsquo;s running in this chat, numbered</td></tr>
<tr><td><code>!cancel</code>, <code>!cancel all</code>, <code>!cancel &lt;number&gt;</code></td><td>Stop what&rsquo;s running in this chat: everything from one request, everything, or one item (numbers come from <code>!tasks</code>)</td></tr>
<tr><td><code>!status</code></td><td>This chat&rsquo;s mode, what&rsquo;s running, and the next scheduled item</td></tr>
<tr><td><code>!work [ready|running|blocked|show|comment|unblock|retry]</code></td><td>See and manage longer work that waits or runs on its own</td></tr>
<tr><td><code>!cost</code></td><td>Show token usage (last 24h, last 7 days, top models)</td></tr>
</tbody>
</table>

<h2>Models</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>!model</code></td><td>Show the current model</td></tr>
<tr><td><code>!model &lt;name&gt;</code></td><td>Use one model for every chat (turns off automatic model choice)</td></tr>
<tr><td><code>!models</code></td><td>List the models your provider offers (the active one is marked)</td></tr>
<tr><td><code>!auto</code></td><td>Go back to automatic model choice</td></tr>
</tbody>
</table>

<h2>Access and Privacy</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>!mode [full|unrestricted|readonly]</code></td><td>Show or change this chat&rsquo;s access mode</td></tr>
<tr><td><code>!readonly</code></td><td>Make this chat read-only for 4 hours</td></tr>
<tr><td><code>!private [off]</code></td><td>Don&rsquo;t remember or learn from your next message (<code>off</code> cancels it)</td></tr>
<tr><td><code>!trustall on|off</code></td><td>Run every terminal command without asking</td></tr>
</tbody>
</table>

<h2>Files</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>!checkpoints</code></td><td>List filesystem checkpoints</td></tr>
<tr><td><code>!rollback [checkpoint-id|confirm TOKEN]</code></td><td>Preview a checkpoint rollback, then confirm it</td></tr>
</tbody>
</table>

<h2>Devices</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>!pair_device</code></td><td>Pair a phone or browser with the app</td></tr>
<tr><td><code>!devices</code></td><td>List paired devices</td></tr>
<tr><td><code>!revoke_device &lt;id&gt;</code></td><td>Unpair a device</td></tr>
<tr><td><code>!exposure</code></td><td>Show the tunnels publishing the gateways</td></tr>
</tbody>
</table>

<h2>Bot Management</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>!reload</code></td><td>Re-read config.toml and apply provider and model changes (other changes need <code>!restart</code>)</td></tr>
<tr><td><code>!restart</code></td><td>Full restart: starts a new process, picking up a new binary, config and MCP servers (owner only)</td></tr>
<tr><td><code>!workspace grant &lt;@user&gt; &lt;read|edit&gt; &lt;project-path&gt; [hours]</code></td><td>Give someone expiring access to a project (up to 168 hours). Send it in the private Slack group where the grant should apply. Owner only.</td></tr>
<tr><td><code>!workspace revoke &lt;@user&gt;</code> / <code>!workspace list</code></td><td>Remove a grant, or list the current grants</td></tr>
</tbody>
</table>

${callout('info', 'Who Can Use Commands', 'Most commands are owner-only. Guests can use <code>!tasks</code>, <code>!private</code>, <code>!context</code>, <code>!readonly</code>, <code>!mode</code> and <code>!cancel</code>; people with only the public role (they @mentioned the bot but aren&rsquo;t on the allowlist) cannot run commands.')}

${callout('info', 'Slash vs. Plain Text', 'These commands are sent as regular messages in a DM or channel with the bot. They are not registered as Slack slash commands in the app manifest. If you add native slash commands to the app yourself, the bot handles them, for owners only.')}
`
  },
  {
    slug: '/slack/approval',
    section: 'Slack',
    title: 'Approval Flow',
    description: 'Interactive Block Kit buttons for approving commands and actions in Slack.',
    content: () => `
<h1>Slack Approval Flow</h1>
<p class="lead">Interactive Block Kit buttons for approving commands and actions in Slack.</p>

<h2>How It Works</h2>
<ol>
  <li>The agent wants to run a terminal command (or take another action) that needs your approval. A command runs without asking when you&rsquo;ve already allowed it, or when it&rsquo;s on the safe list and can run confined. Otherwise a quick risk check decides whether it is dangerous enough to ask you about.</li>
  <li>The approval card is posted in the Slack channel or thread where the work is running. Only an owner can answer it.</li>
  <li>The card shows the command, its risk and any warnings, with these buttons:</li>
</ol>

<div style="margin: 1.5rem 0; padding: 1rem; background: var(--bg-surface); border: 1px solid var(--border); border-radius: 6px;">
  <p style="margin-bottom: 0.75rem; color: var(--text-secondary); font-size: 0.85rem;">Approval needed:</p>
  <code style="display: block; margin-bottom: 1rem;">rm -rf /tmp/old-cache</code>
  <div style="display: flex; gap: 0.5rem;">
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--accent); border-radius: 4px; font-size: 0.75rem; color: var(--accent);">Allow</span>
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--border-bright); border-radius: 4px; font-size: 0.75rem; color: var(--text-primary);">Always allow</span>
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--danger); border-radius: 4px; font-size: 0.75rem; color: var(--danger);">Deny</span>
  </div>
</div>

<h2>Approval Options</h2>
<table class="config-table">
<thead><tr><th>Option</th><th>Behavior</th></tr></thead>
<tbody>
<tr><td><strong>Allow</strong></td><td>Run it this time only</td></tr>
<tr><td><strong>Always allow</strong></td><td>Run it and remember the program in the database (per execution target), so you aren&rsquo;t asked again, even after a restart. config.toml is not changed.</td></tr>
<tr><td><strong>Allow until restart</strong></td><td>Shown instead of <strong>Always allow</strong> for critical commands, or for everything when <code>terminal.permission_mode = "cautious"</code>. The allowance lasts until the daemon restarts.</td></tr>
<tr><td><strong>Deny</strong></td><td>Refuse &mdash; the agent is told it was denied</td></tr>
</tbody>
</table>
<p>Some actions offer only <strong>Allow</strong> and <strong>Deny</strong>. Cards also cover more than terminal commands, such as browser actions and confirming new scheduled work (<strong>Approve &amp; activate</strong> / <strong>Cancel</strong>).</p>

${callout('info', 'Expiry', 'An unanswered card expires after 5 minutes, with a reminder shortly before, and counts as <strong>Deny</strong>.')}

<h2>What Always Asks</h2>
<ul>
  <li>Commands from untrusted triggers, such as <a href="/triggers">email</a></li>
  <li>Commands asking for capabilities beyond the task</li>
  <li>Commands touching protected credential paths, even if allowed before</li>
  <li>New commands that would keep running in the background (detached)</li>
  <li>Writes that would plant persistence: shell start-up files, LaunchAgents, systemd units, cron, git hooks, <code>~/.aidaemon/AGENTS.md</code></li>
  <li>Changing configuration, OAuth, HTTP auth, skills, MCP servers, coding agents or an automation&rsquo;s instructions, workspace or schedule</li>
  <li>After the agent has read text someone else wrote (a web page, an email, a project&rsquo;s instructions from outside your trusted folders), every outward action it then tries is checked against only what <em>you</em> asked for</li>
</ul>
<p>An allowance &ldquo;for the session&rdquo; covers only its own chat and that program&rsquo;s subcommand, never a call that runs more through its flags (<code>git -c</code>, <code>curl -d @file</code>, an interpreter&rsquo;s <code>-c</code>). In a group chat, only the requester&rsquo;s own messages vouch for an address the agent sends to.</p>

${callout('warn', 'Chained Commands', 'A chained command (<code>;</code> <code>|</code> <code>&amp;&amp;</code> <code>||</code>) counts as allowed only if every part&rsquo;s program is on your permanent allow list. An allowance you gave for one session never unlocks a chain. Command substitution (<code>$()</code>, backticks) is never covered by an allowance.')}

${callout('danger', 'Untrusted Sources', 'Sessions started by triggers (like email) are untrusted. Every terminal command in them requires approval, whatever you allowed before.')}
`
  },
{
    slug: '/discord',
    section: 'Discord',
    title: 'Bot Setup',
    description: 'Connect AIDaemon to Discord. Create a Discord application, enable Message Content, and set who may use it.',
    content: () => `
<h1>Discord Bot Setup</h1>
<p class="lead">Connect AIDaemon to Discord through a direct connection to the Discord Gateway and REST API.</p>

${callout('success', 'Pre-built Binaries', 'If you installed via the one-line script or Homebrew, Discord support is already included. Just configure <code>config.toml</code> below. The feature flag is only needed when <a href="/getting-started/build">building from source</a>.')}

<h2>Create a Discord Application</h2>
<ol>
  <li>Go to the <a href="https://discord.com/developers/applications" target="_blank" rel="noopener">Discord Developer Portal</a></li>
  <li>Click <strong>New Application</strong> and name it (e.g., &ldquo;AIDaemon&rdquo;)</li>
  <li>Under <strong>Bot</strong>, click <strong>Add Bot</strong></li>
  <li>Copy the <strong>Bot Token</strong> &mdash; this is your <code>bot_token</code></li>
  <li>Enable the <strong>Message Content Intent</strong> under <strong>Privileged Gateway Intents</strong> &mdash; the bot needs it to read message text. No other privileged intent is needed.</li>
  <li>Under <strong>OAuth2 &rarr; URL Generator</strong>, select scopes <code>bot</code> and <code>applications.commands</code>, then permissions: View Channels, Send Messages, Read Message History, Attach Files, Use Slash Commands</li>
  <li>Use the generated URL to invite the bot to your server</li>
</ol>

<h2>Configuration</h2>
${codeBlock(`[discord]
bot_token = "keychain"   # or the token itself
allowed_user_ids = [123456789012345678]
guild_id = 987654321098765432

[users]
owner_ids = { discord = ["123456789012345678"] }`, 'toml', 'config.toml')}

${configTable([
  ['bot_token', 'string', '&mdash;', 'Discord bot token from the Developer Portal. Supports <code>"keychain"</code>.'],
  ['allowed_user_ids', 'array', '[]', 'Discord user IDs (integers) allowed to DM the bot. If empty and no owners are set, the bot is claimed by a DM carrying its one-time claim code.'],
  ['guild_id', 'integer', 'null', 'Optional server ID. Slash commands are registered in that server, where they appear at once, instead of globally, which can take up to an hour. It does not limit where the bot answers.'],
])}

<p>Owners are set under <code>[users] owner_ids</code>; if none are set, the allowlist holds the owners. For more than one Discord bot, use <code>[[discord_bots]]</code> entries with the same keys.</p>

<h2>Get Your Discord User ID</h2>
<p>Enable <strong>Developer Mode</strong> in Discord settings (Appearance &rarr; Advanced), then right-click your username and select <strong>Copy User ID</strong>.</p>

<h2>Features</h2>
<ul>
  <li><strong>Gateway connection</strong> &mdash; a direct connection to the Discord Gateway (v10) and REST API</li>
  <li><strong>Slash commands</strong> &mdash; registered application commands (see <a href="/discord/commands">Commands</a>)</li>
  <li><strong>Interactive buttons</strong> &mdash; approval flow with clickable buttons (see <a href="/discord/approval">Approval Flow</a>)</li>
  <li><strong>File transfer</strong> &mdash; send and receive files as Discord attachments (files the bot sends are limited to 10 MB)</li>
  <li><strong>Message splitting</strong> &mdash; long responses split to respect Discord&rsquo;s 2000-char message limit</li>
  <li><strong>Auto-reconnect</strong> &mdash; exponential backoff on connection failure (5s &rarr; 60s cap)</li>
  <li><strong>User allowlist</strong> &mdash; per-bot token access control</li>
  <li><strong>Multi-bot support</strong> &mdash; run multiple Discord bots with separate configs (<code>[[discord_bots]]</code>)</li>
</ul>

<h2>Session Model</h2>
<p>Discord sessions are identified by where the conversation happens:</p>
<ul>
  <li><strong>Server channel:</strong> <code>discord:ch:{channel_id}</code></li>
  <li><strong>Direct message:</strong> <code>discord:dm:{user_id}</code></li>
</ul>
<p>Session IDs are prefixed with the bot&rsquo;s name, so several bots never share a session. Each session maintains its own conversation history, working memory, and facts context.</p>

${callout('warn', 'Access Control', 'Server members not on the list can talk to the bot as guests, but only when they mention it or reply to it. Their files are not saved, and they can&rsquo;t answer approvals or run owner commands. DMs need the allowlist. Always set <code>allowed_user_ids</code> in production.')}
`
  },
  {
    slug: '/discord/commands',
    section: 'Discord',
    title: 'Slash Commands',
    description: 'Discord commands for AIDaemon: /model, /clear, /tasks, /cancel, /cost, /status and more.',
    content: () => `
<h1>Discord Slash Commands</h1>
<p class="lead">Commands available in Discord. The most-used ones are registered as application commands, so they show up when you type <code>/</code>; the rest work when you send them as a message.</p>

<p><code>/help</code> (or <code>/start</code>) shows the everyday commands; <code>/help all</code> lists every command.</p>

${callout('info', 'In the Slash Menu', 'The menu lists <code>/model</code>, <code>/models</code>, <code>/auto</code>, <code>/reload</code>, <code>/tasks</code>, <code>/cancel</code>, <code>/clear</code>, <code>/wipe</code>, <code>/cost</code>, <code>/context</code> and <code>/help</code>. Each takes an optional <code>args</code> text, for example <code>/model args:claude-sonnet-5-5</code>. Every other command below works when typed as a normal message, such as <code>/status</code> or <code>/mode readonly</code>.')}

<h2>Conversation</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/clear</code> (or <code>/new</code>)</td><td>Start a fresh conversation. Your history is kept (use <code>/wipe</code> to delete it), and work running in this chat stops.</td></tr>
<tr><td><code>/wipe</code></td><td>Permanently delete this conversation. The first <code>/wipe</code> only explains; send it again within a few minutes to erase it. Facts already saved to memory are kept.</td></tr>
<tr><td><code>/context</code></td><td>Show how much of the conversation the agent can see</td></tr>
<tr><td><code>/project [name|none]</code></td><td>Show or change the project this chat works in</td></tr>
<tr><td><code>/memory</code></td><td>Show the memory of the project this chat works in</td></tr>
</tbody>
</table>

<h2>Work</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/tasks</code></td><td>List what&rsquo;s running in this chat, numbered</td></tr>
<tr><td><code>/cancel</code>, <code>/cancel all</code>, <code>/cancel &lt;number&gt;</code></td><td>Stop what&rsquo;s running in this chat: everything from one request, everything, or one item (numbers come from <code>/tasks</code>)</td></tr>
<tr><td><code>/status</code></td><td>This chat&rsquo;s mode, what&rsquo;s running, and the next scheduled item</td></tr>
<tr><td><code>/work [ready|running|blocked|show|comment|unblock|retry]</code></td><td>See and manage longer work that waits or runs on its own</td></tr>
<tr><td><code>/cost</code></td><td>Show token usage (last 24h, last 7 days, top models)</td></tr>
</tbody>
</table>

<h2>Models</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/model</code></td><td>Show the current model</td></tr>
<tr><td><code>/model &lt;name&gt;</code></td><td>Use one model for every chat (turns off automatic model choice)</td></tr>
<tr><td><code>/models</code></td><td>List the models your provider offers (the active one is marked)</td></tr>
<tr><td><code>/auto</code></td><td>Go back to automatic model choice</td></tr>
</tbody>
</table>

<h2>Access and Privacy</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/mode [full|unrestricted|readonly]</code></td><td>Show or change this chat&rsquo;s access mode</td></tr>
<tr><td><code>/readonly</code></td><td>Make this chat read-only for 4 hours</td></tr>
<tr><td><code>/private [off]</code></td><td>Don&rsquo;t remember or learn from your next message (<code>off</code> cancels it)</td></tr>
<tr><td><code>/trustall on|off</code></td><td>Run every terminal command without asking</td></tr>
</tbody>
</table>

<h2>Files</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/checkpoints</code></td><td>List filesystem checkpoints</td></tr>
<tr><td><code>/rollback [checkpoint-id|confirm TOKEN]</code></td><td>Preview a checkpoint rollback, then confirm it</td></tr>
</tbody>
</table>

<h2>Devices</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/pair_device</code></td><td>Pair a phone or browser with the app</td></tr>
<tr><td><code>/devices</code></td><td>List paired devices</td></tr>
<tr><td><code>/revoke_device &lt;id&gt;</code></td><td>Unpair a device</td></tr>
<tr><td><code>/exposure</code></td><td>Show the tunnels publishing the gateways</td></tr>
</tbody>
</table>

<h2>Bot Management</h2>
<table class="config-table">
<thead><tr><th>Command</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>/reload</code></td><td>Re-read config.toml and apply provider and model changes</td></tr>
</tbody>
</table>

${callout('info', 'Who Can Use Commands', 'Most commands are owner-only. Guests can use <code>/tasks</code>, <code>/private</code>, <code>/context</code>, <code>/readonly</code>, <code>/mode</code> and <code>/cancel</code>; the last four say themselves whether the guest may act.')}

<h2>Regular Messages</h2>
<p>Besides commands, you can talk to the bot in a direct message, or in a server channel by mentioning it or replying to it. These are handled as normal conversation messages.</p>

${callout('info', 'Command Registration', 'Commands are registered each time the bot connects: in the server named by <code>guild_id</code>, where they appear at once, or globally, which can take up to an hour to appear.')}
`
  },
  {
    slug: '/discord/approval',
    section: 'Discord',
    title: 'Approval Flow',
    description: 'Interactive message buttons for approving commands and actions in Discord.',
    content: () => `
<h1>Discord Approval Flow</h1>
<p class="lead">Interactive message buttons for approving commands and actions in Discord.</p>

<h2>How It Works</h2>
<ol>
  <li>The agent wants to run a terminal command (or take another action) that needs your approval. A command runs without asking when you&rsquo;ve already allowed it, or when it&rsquo;s on the safe list and can run confined. Otherwise a quick risk check decides whether it is dangerous enough to ask you about.</li>
  <li>The approval card is posted in the Discord channel where the work is running, using Discord message buttons. Only an owner can press them.</li>
  <li>The card shows the command, its risk and any warnings, with these buttons:</li>
</ol>

<div style="margin: 1.5rem 0; padding: 1rem; background: var(--bg-surface); border: 1px solid var(--border); border-radius: 6px;">
  <p style="margin-bottom: 0.75rem; color: var(--text-secondary); font-size: 0.85rem;">Approval needed:</p>
  <code style="display: block; margin-bottom: 1rem;">rm -rf /tmp/old-cache</code>
  <div style="display: flex; gap: 0.5rem;">
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--accent); border-radius: 4px; font-size: 0.75rem; color: var(--accent);">Allow</span>
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--border-bright); border-radius: 4px; font-size: 0.75rem; color: var(--text-primary);">Always allow</span>
    <span style="padding: 0.4rem 0.8rem; background: var(--bg-elevated); border: 1px solid var(--danger); border-radius: 4px; font-size: 0.75rem; color: var(--danger);">Deny</span>
  </div>
</div>

<h2>Approval Options</h2>
<table class="config-table">
<thead><tr><th>Option</th><th>Behavior</th></tr></thead>
<tbody>
<tr><td><strong>Allow</strong></td><td>Run it this time only</td></tr>
<tr><td><strong>Always allow</strong></td><td>Run it and remember the program in the database (per execution target), so you aren&rsquo;t asked again, even after a restart. config.toml is not changed.</td></tr>
<tr><td><strong>Allow until restart</strong></td><td>Shown instead of <strong>Always allow</strong> for critical commands, or for everything when <code>terminal.permission_mode = "cautious"</code>. The allowance lasts until the daemon restarts.</td></tr>
<tr><td><strong>Deny</strong></td><td>Refuse &mdash; the agent is told it was denied</td></tr>
</tbody>
</table>
<p>Some actions offer only <strong>Allow</strong> and <strong>Deny</strong>. Cards also cover more than terminal commands, such as browser actions and confirming new scheduled work (<strong>Approve &amp; activate</strong> / <strong>Cancel</strong>).</p>

${callout('info', 'Expiry', 'An unanswered card expires after 5 minutes, with a reminder shortly before, and counts as <strong>Deny</strong>.')}

<h2>What Always Asks</h2>
<ul>
  <li>Commands from untrusted triggers, such as <a href="/triggers">email</a></li>
  <li>Commands asking for capabilities beyond the task</li>
  <li>Commands touching protected credential paths, even if allowed before</li>
  <li>New commands that would keep running in the background (detached)</li>
  <li>Writes that would plant persistence: shell start-up files, LaunchAgents, systemd units, cron, git hooks, <code>~/.aidaemon/AGENTS.md</code></li>
  <li>Changing configuration, OAuth, HTTP auth, skills, MCP servers, coding agents or an automation&rsquo;s instructions, workspace or schedule</li>
  <li>After the agent has read text someone else wrote (a web page, an email, a project&rsquo;s instructions from outside your trusted folders), every outward action it then tries is checked against only what <em>you</em> asked for</li>
</ul>
<p>An allowance &ldquo;for the session&rdquo; covers only its own chat and that program&rsquo;s subcommand, never a call that runs more through its flags (<code>git -c</code>, <code>curl -d @file</code>, an interpreter&rsquo;s <code>-c</code>). In a group chat, only the requester&rsquo;s own messages vouch for an address the agent sends to.</p>

${callout('warn', 'Chained Commands', 'A chained command (<code>;</code> <code>|</code> <code>&amp;&amp;</code> <code>||</code>) counts as allowed only if every part&rsquo;s program is on your permanent allow list. An allowance you gave for one session never unlocks a chain. Command substitution (<code>$()</code>, backticks) is never covered by an allowance.')}

${callout('danger', 'Untrusted Sources', 'Sessions started by triggers (like email) are untrusted. Every terminal command in them requires approval, whatever you allowed before.')}
`
  },
    {
    slug: '/tools',
    section: 'Tools',
    title: 'Tools Overview',
    description: 'Overview of the built-in tools the AIDaemon agent can call: terminal, files, memory, browser, web search, sub-agents, MCP and more.',
    content: () => `
<h1>Tools</h1>
<p class="lead">AIDaemon provides a set of built-in tools the model can call on its own while it works on a request.</p>

<h2>Tool Trait</h2>
<p>All tools implement the same interface:</p>
${codeBlock(`trait Tool {
    fn name(&self) -> &str;
    fn description(&self) -> &str;
    fn schema(&self) -> Value;   // full function object: name, description, parameters
    async fn execute(&self, arguments: &str, facts: &ToolCallContext) -> Result<ToolCallOutcome>;
    fn call_effects(&self, arguments: &str) -> CallEffects; // what a call does, judged by the approval hooks
}`, 'rust')}
<p>A tool never asks the owner itself. It declares what each call does (its effects), and the agent kernel&rsquo;s approval hooks decide whether to run it, ask you, or refuse.</p>

<h2>Built-in Tools</h2>
<table class="config-table">
<thead><tr><th>Tool</th><th>Description</th><th>Config</th></tr></thead>
<tbody>
<tr><td><a href="/tools/terminal"><code>terminal</code></a></td><td>Execute shell commands with approval flow (see <a href="/tools/command-risk">command risk</a>)</td><td>[terminal]</td></tr>
<tr><td><a href="/tools/system-info"><code>system_info</code></a></td><td>Query hostname, OS, uptime, memory</td><td>Always enabled</td></tr>
<tr><td><code>read_file</code>, <code>write_file</code>, <code>edit_file</code>, <code>search_files</code></td><td>Read, write, edit and search files in the workspace</td><td>Always enabled</td></tr>
<tr><td><code>check_environment</code></td><td>Check which programs and tools are installed</td><td>Always enabled</td></tr>
<tr><td><a href="/tools/memory"><code>remember_fact</code></a></td><td>Store or forget facts about you (search them with <code>manage_memories</code>)</td><td>Always enabled</td></tr>
<tr><td><a href="/tools/memory"><code>manage_memories</code></a></td><td>Search, list and forget stored facts, search past chats, track personal goals</td><td>Always enabled</td></tr>
<tr><td><code>search_history</code></td><td>Search the exact messages of past conversations</td><td>Always enabled</td></tr>
<tr><td><a href="/tools/config-manager"><code>manage_config</code></a></td><td>Read and change config.toml, switch providers, manage failover (secrets hidden)</td><td>Always enabled</td></tr>
<tr><td><a href="/tools/web-search"><code>web_search</code></a></td><td>Search the web (DuckDuckGo, Brave or SearxNG, merged)</td><td>[search]</td></tr>
<tr><td><a href="/tools/web-fetch"><code>web_fetch</code></a></td><td>Fetch and extract readable content from URLs</td><td>Always enabled</td></tr>
<tr><td><code>http_request</code></td><td>Call REST/JSON APIs, with saved auth profiles</td><td>Always enabled</td></tr>
<tr><td><code>manage_auth</code>, <code>manage_api</code></td><td>Connect services (API keys, OAuth) and learn their APIs</td><td>Always enabled</td></tr>
<tr><td><code>set_reminder</code></td><td>Set a reminder</td><td>Always enabled</td></tr>
<tr><td><a href="/scheduler"><code>schedule_task</code></a></td><td>Create a scheduled task</td><td>Always enabled</td></tr>
<tr><td><a href="/scheduler"><code>manage_automations</code></a></td><td>List, change and run scheduled tasks and reminders</td><td>Always enabled</td></tr>
<tr><td><code>manage_mandates</code></td><td>Standing goals the agent works on over time</td><td>Always enabled</td></tr>
<tr><td><code>track_requirements</code></td><td>Keep a checklist of what a request asked for</td><td>Always enabled</td></tr>
<tr><td><a href="/tools/browser"><code>browser</code></a></td><td>Chrome automation with persistent login sessions</td><td>[browser] enabled=true</td></tr>
<tr><td><code>hand_over</code></td><td>Hand the browser to you (for example to sign in)</td><td>[browser] + [surfaces]</td></tr>
<tr><td><code>computer_use</code></td><td>Control this computer&rsquo;s desktop from screenshots</td><td>[computer_use]</td></tr>
<tr><td><a href="/tools/send-file"><code>send_file</code></a></td><td>Send a file to the user in the current chat (Telegram, Slack, Discord or the app)</td><td>[files] (on by default)</td></tr>
<tr><td><code>generate_image</code></td><td>Generate an image</td><td>[files]</td></tr>
<tr><td><a href="/tools/sub-agents"><code>spawn_agent</code></a></td><td>Delegate work to sub-agents and specialists</td><td>[subagents] (on by default)</td></tr>
<tr><td><a href="/tools/cli-agents"><code>cli_agent</code></a></td><td>Delegate to installed coding agents (also <code>manage_cli_agents</code>)</td><td>[cli_agents] enabled = true</td></tr>
<tr><td><a href="/health-monitoring"><code>health_probe</code></a></td><td>Manage and run health probes</td><td>[health]</td></tr>
<tr><td><a href="/skills"><code>use_skill</code>, <code>skill_resources</code>, <code>manage_skills</code></a></td><td>Use, browse and install skills</td><td>[skills]</td></tr>
<tr><td><a href="/tools/people"><code>manage_people</code></a></td><td>Personal contact book with birthdays, preferences, relationships</td><td>Always registered</td></tr>
<tr><td><a href="/mcp"><code>manage_mcp</code></a></td><td>Add, remove and restart MCP servers at runtime</td><td>Always enabled</td></tr>
<tr><td><a href="/mcp">MCP tools</a></td><td>Dynamically discovered via MCP servers</td><td>[mcp.*]</td></tr>
</tbody>
</table>

<p>Fifteen core tools are offered on every call (terminal, memory, reminders and scheduling, history search, web, files, <code>spawn_agent</code>, <code>track_requirements</code>). The rest are offered when a request needs them. Work is bounded by progress and token budgets, not by a fixed number of steps.</p>

<h2>Which Tools Are Registered</h2>
<p>Tools are registered at startup in three groups:</p>
<ul>
  <li><strong>Always registered</strong> (unless listed in <code>[tools] disabled</code>): system_info, terminal, remember_fact, manage_memories, set_reminder, schedule_task, manage_mandates, manage_automations, search_history, manage_config, web_fetch, web_search, read_file, write_file, edit_file, search_files, check_environment, manage_mcp, manage_people, http_request, manage_auth, manage_api.</li>
  <li><strong>Registered when enabled</strong>: spawn_agent ([subagents]); browser, and hand_over with [surfaces] ([browser]); computer_use ([computer_use]); send_file and generate_image ([files]); cli_agent and manage_cli_agents ([cli_agents]); health_probe ([health]); use_skill, skill_resources and manage_skills ([skills]); self_diagnose, goal_trace and policy_metrics ([diagnostics]); node tools ([nodes]); client_view and request_feature ([client_gateway]); read_channel_history (Slack, opt-in).</li>
  <li><strong>MCP tools</strong> from configured servers.</li>
</ul>
${codeBlock(`[tools]
disabled = ["generate_image"]   # leave a built-in tool out at startup (needs /restart)`, 'toml', 'config.toml')}
`
  },
  {
    slug: '/tools/terminal',
    section: 'Tools',
    title: 'Terminal Tool',
    description: 'Execute shell commands on the host, a Docker container or an SSH host via AIDaemon, with owner approvals for anything risky.',
    content: () => `
<h1>Terminal Tool</h1>
<p class="lead">Execute shell commands. Commands run with <code>sh -c</code> (Windows PowerShell on Windows), in the configured workspace: this computer, a Docker container or an SSH host.</p>

<h2>Parameters</h2>
${configTable([
  ['action', 'string', '—', 'One of: run, check, kill (required)'],
  ['command', 'string', '—', 'The shell command to execute (for action="run")'],
  ['script', 'string', '—', 'A multi-step shell script, run with /bin/sh -eu so a failed step stops the rest. Use instead of command.'],
  ['working_dir', 'string', '—', 'Directory the command runs in'],
  ['background', 'bool', 'false', 'Run finite work in the background; the result is sent to you when it finishes'],
  ['detach', 'bool', 'false', 'Start a long-lived process (server, watcher) that keeps running until killed'],
  ['network', 'bool', 'false', 'Allow network for a confined (sandboxed) run; asks first unless already granted'],
  ['read_paths / read_roots / write_paths / write_roots', 'array', '—', 'Extra paths a confined run may read or write; paths outside the task scope ask first'],
  ['description', 'string', '—', 'A few words shown to you while it runs'],
  ['pid', 'integer', '—', 'Process ID required for check/kill'],
])}
<p>Full access (every command without asking) is AIDaemon&rsquo;s permission level, set in Settings or with the owner&rsquo;s <code>/trustall</code> command, never by a tool action. See <a href="/configuration">Configuration &rarr; [authority]</a>.</p>

<h2>Approval Logic</h2>
<p>A command runs without asking when one of these is true:</p>
<ol>
  <li>Its program is in <code>terminal.allowed_prefixes</code> or was allowed earlier. For a chain (<code>&amp;&amp;</code>, <code>||</code>, <code>;</code>, <code>|</code>) every segment&rsquo;s program must be allowed.</li>
  <li>It is a build, lint or read-only git command on the confined list; it then runs in the sandbox.</li>
  <li>The model&rsquo;s safety check of the full command finds nothing that needs you.</li>
</ol>
<p>An allowed program does not cover a command that writes a file by redirection, starts with a variable assignment, or launches another program (<code>env sh -c</code>, <code>xargs</code>, <code>find -exec</code>). A command that touches a credential path always asks. If the safety check is unavailable, the command asks (fails closed). See <a href="/tools/command-risk">Command Risk Assessment</a>.</p>

<h3>Default Allowed Prefixes</h3>
${codeBlock(`ls, cat, head, tail, echo, date, whoami, pwd, find, wc,
grep, tree, file, stat, uname, df, du, ps, which, env, printenv`, 'text')}

<h2>Output</h2>
<p>Returns stdout first, then stderr (if any). Up to <code>terminal.max_output_chars</code> (default 16,000 characters) is kept inline; a longer output is saved whole in the session&rsquo;s spill folder, and the cut keeps its head and tail and names that file. Logs at INFO and WARN show a command&rsquo;s program and a fingerprint, never its text.</p>

<h2>Background Commands</h2>
<p>If a command exceeds the initial timeout, it moves to the background and returns a PID.</p>
<ul>
  <li><code>action="check"</code> + <code>pid</code> shows partial/final output</li>
  <li><code>action="kill"</code> + <code>pid</code> stops a running background command</li>
  <li>Recent completed output is retained briefly so follow-up checks still work</li>
  <li>Daemonizing commands (<code>nohup</code>, <code>setsid</code>, <code>&amp; disown</code>&hellip;) need <code>detach=true</code> and an owner&rsquo;s approval</li>
</ul>

<h2>Hard Blocks</h2>
<p>Some commands are refused before any approval and cannot be allowed: recursive <code>rm</code>/<code>chmod</code>/<code>chown</code> of the root, home or system directories, <code>mkfs</code>, <code>dd</code>/<code>shred</code>/<code>wipefs</code> on a raw device, and recursive deletes (<code>rm -r</code>, <code>find -delete</code>) of anything outside the workspace.</p>

<h2>Configuration</h2>
${codeBlock(`[terminal]
allowed_prefixes = ["ls", "cat", "head", "tail", "echo", "date"]
initial_timeout_secs = 30
max_output_chars = 16000
permission_mode = "default"
confinement = "host"   # or "sandbox"`, 'toml', 'config.toml')}
<p><code>confinement = "host"</code> (default) runs commands on this machine with your environment and credentials. <code>"sandbox"</code> runs every command in the OS sandbox (seatbelt on macOS, bubblewrap or the Codex sandbox on Linux), with no network and only the task&rsquo;s files unless granted.</p>

<h2>Allow Always (Persistent)</h2>
<p>Approval cards offer Allow Once, Allow Session (until restart, for this chat and this program&rsquo;s subcommand only) or Allow Always, and Deny, in any channel or the app. Cautious mode, and Critical commands in default mode, offer Allow Session instead of Allow Always. When you choose "Allow Always":</p>
<ol>
  <li>The command&rsquo;s program (its first word, or every segment&rsquo;s program for a chained command) becomes the allowed prefix</li>
  <li>The prefix is added to the in-memory allowed list</li>
  <li>The prefix is saved in the database for the current workspace (<code>terminal_backend_allowed_prefixes</code>), so each execution target keeps its own approvals</li>
  <li>On restart, persisted prefixes are merged with config prefixes</li>
</ol>
<p>This means "Allow Always" approvals survive daemon restarts without modifying config.toml. An approval you remove stays removed.</p>
<p>After untrusted content, builds and tests on the host count as network egress, and the confined tier refuses home, hidden, system and secret folders and cannot write git hooks or configuration (<code>.git/hooks</code>, <code>.git/config</code> and <code>.husky</code> stay read-only inside its write folders on macOS and Linux).</p>

${callout('danger', 'Untrusted Sessions', 'Sessions from triggers (email, etc.) are flagged as untrusted. <strong>All</strong> commands in untrusted sessions require approval regardless of the whitelist.')}
`
  },
{
    slug: '/tools/command-risk',
    section: 'Tools',
    title: 'Command Risk Assessment',
    description: 'How AIDaemon decides when a terminal command needs your approval, and how risky the card says it is.',
    content: () => `
<h1>Command Risk Assessment</h1>
<p class="lead">A command you have not already allowed is checked by the model, which classifies what the whole command actually does (reads, local edits, network, deploys, deletes, secrets&hellip;). Commands that need you get an approval card rated Safe, Medium, High or Critical.</p>

<h2>Risk Levels</h2>
<table class="config-table">
<thead><tr><th>Level</th><th>Card shows</th></tr></thead>
<tbody>
<tr><td><strong>Safe</strong></td><td>New command</td></tr>
<tr><td><strong>Medium</strong></td><td>Approval needed</td></tr>
<tr><td><strong>High</strong></td><td>Review carefully</td></tr>
<tr><td><strong>Critical</strong></td><td>Dangerous action. Also used for daemonizing commands and whenever the safety check is unavailable.</td></tr>
</tbody>
</table>
<p>The level comes from the safety check, not a fixed list. Deploys, pushes, sends, deletes, system changes, privilege escalation, running downloaded code and anything it cannot determine need approval. Builds, tests and edits inside the workspace, and read-only network access, do not.</p>

<h2>Permission Modes</h2>
<p><code>terminal.permission_mode</code> sets how long approvals last:</p>
${configTable([
  ['default', '—', '—', 'Cards offer Allow Always, except Critical ones, which offer Allow Session (until restart).'],
  ['cautious', '—', '—', 'All approvals are per-session only.'],
])}
<p>Whether commands are asked at all is AIDaemon&rsquo;s permission level, <code>[authority] owner_default</code>: Read only, Standard (risky commands asked first) or Full access (every command runs without asking; credential paths and untrusted sessions still ask). <code>/trustall</code> switches Full access. An older <code>permission_mode = "yolo"</code> becomes Full access at start.</p>

<h2>What an allowed program does not cover</h2>
<p>Allowing a program covers running that program, not more. A chain needs every segment&rsquo;s program allowed. Redirecting into a file, a leading variable assignment, or launching another program through it (<code>env</code>, <code>xargs</code>, <code>find -exec</code>/<code>-delete</code>, <code>sh -c</code>) is judged like any new command.</p>

<h2>Sensitive Path Detection</h2>
<p>Commands referencing these paths always ask, even when the program is allowed:</p>
<ul>
  <li><code>.ssh</code>, <code>.env</code> (not <code>.env.example</code>), SSH keys <code>id_rsa</code>, <code>id_ed25519</code>, <code>id_dsa</code>, <code>id_ecdsa</code></li>
  <li>System auth: <code>shadow</code>, <code>sudoers</code></li>
  <li>Credentials: <code>credentials</code> (e.g. <code>.aws/credentials</code>), <code>secrets</code>, <code>master.key</code>, <code>.netrc</code>, <code>.pgpass</code>, <code>.npmrc</code>, <code>.pypirc</code></li>
</ul>

<h2>Hard Blocks</h2>
<p>Some commands are refused before any approval and cannot be allowed: recursive <code>rm</code>/<code>chmod</code>/<code>chown</code> of the root, home or system directories, <code>mkfs</code>, <code>dd</code>/<code>shred</code>/<code>wipefs</code> on a raw device, and recursive deletes (<code>rm -r</code>, <code>find -delete</code>) of anything outside the workspace.</p>

<h2>Approvals are kernel hooks</h2>
<p>The terminal never prompts on its own. Each call declares its effects; the agent kernel&rsquo;s approval policy (hard blocks, then the terminal&rsquo;s rules, then your grants) decides whether to run it, ask you, or refuse. A denial also blocks other calls in the same run that would do the same thing.</p>

${callout('info', 'Configuration', 'Set <code>terminal.permission_mode</code> in config.toml. Default is <code>"default"</code>.')}
`
},
    {
    slug: '/tools/system-info',
    section: 'Tools',
    title: 'System Info Tool',
    description: 'Query OS, hostname, uptime and memory of the configured execution environment via the system info tool.',
    content: () => `
<h1>System Info Tool</h1>
<p class="lead">Query basic information about the configured execution environment (this machine, a Docker container or an SSH host). Always enabled, no parameters.</p>

<h2>Parameters</h2>
<p>None — this tool takes no arguments.</p>

<h2>Output</h2>
<p>Returns a text report with:</p>
<ul>
  <li><strong>Hostname</strong></li>
  <li><strong>Operating system</strong></li>
  <li><strong>Uptime</strong></li>
  <li><strong>Memory usage</strong></li>
</ul>

<p>Memory is collected platform-specifically:</p>
<ul>
  <li><strong>Linux:</strong> parsed from <code>free -h</code></li>
  <li><strong>macOS:</strong> parsed from <code>vm_stat</code></li>
</ul>
`
  },
  {
    slug: '/tools/memory',
    section: 'Tools',
    title: 'Memory / Facts Tool',
    description: 'Store, search and forget long-term facts that persist across sessions; the most relevant ones are recalled each turn.',
    content: () => `
<h1>Memory / Facts Tool</h1>
<p class="lead">Store and retrieve long-term facts that persist across sessions. The facts relevant to each message are recalled into the prompt.</p>

<h2>Tool Name</h2>
<p><code>remember_fact</code></p>

<h2>Parameters</h2>
${configTable([
  ['category', 'string', '—', 'Grouping category (e.g., "user", "preference", "project")'],
  ['key', 'string', '—', 'Unique identifier within the category'],
  ['value', 'string', '—', 'The fact content to store'],
  ['delete', 'bool', 'false', 'Forget category/key instead of storing'],
  ['evidence', 'string', '—', 'Your own words stating the fact, quoted'],
  ['scope', 'string', 'project', 'In a project conversation: project keeps it in the project notes, personal keeps it for you'],
  ['facts', 'array', '—', 'Several facts in one call, each with the same fields'],
])}

<h2>Storage</h2>
<p>Facts are stored in the <code>facts</code> table in SQLite. Storing a new value for the same category and key replaces it. The old value is kept as superseded history, and near-duplicate keys (for example <code>editor</code> and <code>preferred_editor</code>) are merged.</p>

<h2>Recall</h2>
<p>Facts are not all injected. Each turn, the facts most relevant to your message (at most 8, and never more than <code>state.max_facts</code>, default 20) appear under <code>## Relevant Memory</code>, each with the date it was recorded. Your name and the agent&rsquo;s identity are pinned separately. The agent looks up anything else with <code>manage_memories</code>.</p>

${codeBlock(`## Relevant Memory
- Fact [12] (recorded 2026-10-02) user/timezone = US/Pacific
- Fact [31] (recorded 2026-09-14) project/language = Rust`, 'text', 'system prompt')}

<h2>Finding and managing memories</h2>
<p><code>manage_memories</code> searches stored facts (<code>search</code>), lists them, searches summaries of past chats (<code>search_episodes</code>), forgets one fact, sets who may see one (<code>set_privacy</code>: global, channel or private), and tracks personal goals. For the exact messages of past chats, use <code>search_history</code>.</p>

<h2>Facts Table Schema</h2>
${configTable([
  ['id', 'integer', 'auto', 'Auto-incrementing primary key'],
  ['category', 'string', '—', 'Grouping category'],
  ['key', 'string', '—', 'Fact key (unique per category among current facts)'],
  ['value', 'string', '—', 'Fact content'],
  ['source', 'string', '""', 'Who stored it, e.g. "agent"'],
  ['privacy', 'string', 'global', 'Who may see it: global, channel or private'],
  ['channel_id', 'string', '—', 'Channel it was learned in'],
  ['superseded_at', 'timestamp', '—', 'Set when a newer value replaced it'],
  ['created_at', 'timestamp', 'now', 'When the fact was created'],
  ['updated_at', 'timestamp', 'now', 'When the fact was last updated'],
])}
`
  },
  {
    slug: '/tools/config-manager',
    section: 'Tools',
    title: 'Config Manager Tool',
    description: 'The AIDaemon agent can read, update, validate, and restore its own configuration file, and switch providers.',
    content: () => `
<h1>Config Manager Tool</h1>
<p class="lead">The agent can read, update, validate, and restore its own configuration file.</p>

<h2>Tool Name</h2>
<p><code>manage_config</code></p>

<h2>Actions</h2>

<h3>read</h3>
<p>Returns the full config.toml content with sensitive fields redacted:</p>
${codeBlock(`api_key = "***REDACTED***"
bot_token = "***REDACTED***"
password = "***REDACTED***"`, 'toml')}

<h3>get</h3>
<p>Read a specific TOML key path:</p>
${codeBlock(`action: "get"
key: "provider.models.default"
# Returns: "gemini-3-flash-preview"`, 'text')}

<h3>set</h3>
<p>Update a specific key with a new value (TOML literal format):</p>
${codeBlock(`action: "set"
key: "state.working_memory_cap"
value: "100"`, 'text')}

<p>Before writing:</p>
<ol>
  <li>Creates backup (3-deep ring rotation: <code>.bak</code> → <code>.bak.1</code> → <code>.bak.2</code>)</li>
  <li>Validates the new config (TOML syntax + full deserialization)</li>
  <li>Sets file permissions to 0600 (owner-only) on Unix</li>
</ol>

<h3>unset</h3>
<p>Remove a key.</p>

<h3>restore</h3>
<p>Roll back to the newest backup (<code>.bak</code>, then <code>.bak.1</code>, <code>.bak.2</code>). Run <code>/reload</code> to apply.</p>

<h3>Provider actions</h3>
<p><code>list_provider_presets</code> and <code>switch_provider</code> change the model provider; <code>list_failover_providers</code>, <code>add_failover_provider</code>, <code>remove_failover_provider</code> and <code>move_failover_provider</code> manage failover.</p>

<h3>Setup actions</h3>
<p><code>enable_stt</code>, <code>enable_client_gateway</code>, <code>enable_exposure</code>.</p>

${callout('warn', 'Secrets', 'API keys and tokens are never tool arguments. Store one yourself with <code>aidaemon keychain set &lt;key&gt;</code>; the setting then holds the value <code>keychain</code>.')}

${callout('info', 'Last Known Good', 'After every successful LLM call, the current config is stamped as <code>.toml.lastgood</code>. This is the first file tried when the config fails to load at startup.')}

<h2>Startup Recovery Order</h2>
<ol>
  <li><code>config.toml.lastgood</code> — proven working config</li>
  <li><code>config.toml.bak</code> — most recent backup</li>
  <li><code>config.toml.bak.1</code></li>
  <li><code>config.toml.bak.2</code></li>
</ol>
`
  },
  {
    slug: '/tools/browser',
    section: 'Tools',
    title: 'Browser Tool',
    description: 'Chrome automation with persistent login sessions for web browsing, form filling, screenshots and PDFs.',
    content: () => `
<h1>Browser Tool</h1>
<p class="lead">Chrome automation with persistent login sessions. Log in once, and the agent can browse authenticated sites on your behalf.</p>

${callout('success', 'Pre-built Binaries', 'If you installed via the one-line script or Homebrew, the browser tool is already included. Just enable it in <code>config.toml</code> below. It is also part of the default source build.')}

<h2>Quick Start</h2>
<p>Two steps to get the agent browsing with your login sessions:</p>

<h3>1. Log into your services</h3>
${codeBlock(`aidaemon browser login`, 'bash')}
<p>Chrome opens with a dedicated profile. Log into the services you want the agent to access (Gmail, GitHub, AWS Console, Jira, etc.), then close Chrome. Your sessions are saved to <code>~/.aidaemon/chrome-profile/</code> and persist across restarts.</p>

<h3>2. Enable the browser tool</h3>
${codeBlock(`[browser]
enabled = true`, 'toml', 'config.toml')}

<p>That's it. The agent can now browse authenticated sites using your saved sessions.</p>

${callout('info', 'Try It', 'Send the agent a message like <em>"Go to https://mail.google.com and take a screenshot"</em> — it should show your inbox, already logged in.')}

<h2>Configuration</h2>
${configTable([
  ['enabled', 'bool', 'false', 'Enable the browser tool'],
  ['headless', 'bool', 'true', 'Run Chrome without a visible window'],
  ['screenshot_width', 'int', '1280', 'Browser viewport width in pixels'],
  ['screenshot_height', 'int', '720', 'Browser viewport height in pixels'],
  ['user_data_dir', 'string', '~/.aidaemon/chrome-profile', 'Chrome profile directory for persistent sessions'],
  ['profile', 'string', 'Default', 'Chrome profile name within user_data_dir'],
  ['keep_sign_ins', 'bool', 'true', 'Keep sign-ins in ~/.aidaemon/chrome-profile; off = a fresh profile each time'],
  ['session_isolation', 'string', 'auto', 'How sessions are isolated: browser_context or page'],
  ['nav_timeout_secs', 'int', '30', 'Page-load wait'],
  ['element_timeout_secs', 'int', '10', 'Default wait for the wait action'],
  ['action_timeout_secs', 'int', '30', 'Per-action ceiling'],
  ['remote_debugging_port', 'int', 'null', 'Connect to an existing Chrome instance on this port (advanced)'],
])}

<h3>Minimal config</h3>
${codeBlock(`[browser]
enabled = true`, 'toml', 'config.toml')}
<p>Everything else has sensible defaults. Sessions are automatically saved to <code>~/.aidaemon/chrome-profile/</code>.</p>

<h2>Actions</h2>

<table class="config-table">
<thead><tr><th>Action</th><th>Parameters</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>navigate</code></td><td><code>url</code></td><td>Open a URL and wait for the page to load (up to <code>nav_timeout_secs</code>, default 30s)</td></tr>
<tr><td><code>screenshot</code></td><td><code>selector?, full_page?, deliver?</code></td><td>PNG of the visible viewport, an element, or the full page</td></tr>
<tr><td><code>render_pdf</code></td><td><code>source_path, output_filename?</code></td><td>Render a local HTML file to PDF</td></tr>
<tr><td><code>click</code></td><td><code>selector</code></td><td>Click an element by CSS selector</td></tr>
<tr><td><code>fill</code></td><td><code>selector, value</code></td><td>Type text into a form input</td></tr>
<tr><td><code>get_text</code></td><td><code>selector?</code></td><td>Extract text content from element or full page</td></tr>
<tr><td><code>inspect_page</code></td><td>—</td><td>Describe the page&rsquo;s structure and interactive elements</td></tr>
<tr><td><code>scroll</code></td><td><code>direction?, amount?</code></td><td>Scroll up or down (default 700 px)</td></tr>
<tr><td><code>execute_js</code></td><td><code>script</code></td><td>Run JavaScript and return the result (always asks first)</td></tr>
<tr><td><code>wait</code></td><td><code>selector, condition?, text?, timeout_secs?</code></td><td>Wait until an element is present, visible, enabled, hidden or contains text (default <code>element_timeout_secs</code>, 10s)</td></tr>
<tr><td><code>list_tabs</code>, <code>new_tab</code>, <code>switch_tab</code>, <code>close_tab</code></td><td><code>url?</code> / <code>tab_id</code></td><td>Work with several tabs</td></tr>
<tr><td><code>get_console_logs</code>, <code>get_network_errors</code></td><td><code>tab_id?</code></td><td>Read the page&rsquo;s console and failed requests</td></tr>
<tr><td><code>set_mode</code></td><td><code>value</code></td><td>Switch between visible and headless</td></tr>
<tr><td><code>close</code></td><td>—</td><td>Close the browser session</td></tr>
</tbody>
</table>

<h2>Approvals</h2>
<p>Public navigation and reading pages need no approval. Opening a site on this computer asks once per site, page changes may ask, and <code>execute_js</code> always asks. Submitting a form or filling a password field asks every time. Cards name the live page and show any script; an approval for the session covers one site only.</p>

<h2>Session Persistence</h2>
<p>The browser tool uses a dedicated Chrome profile at <code>~/.aidaemon/chrome-profile/</code> that stores cookies, local storage, and login sessions. This means:</p>
<ul>
  <li>Log in once via <code>aidaemon browser login</code>, sessions persist indefinitely</li>
  <li>The agent launches Chrome headless with this profile — already authenticated</li>
  <li>Sessions survive AIDaemon restarts and system reboots</li>
  <li>Re-run <code>aidaemon browser login</code> anytime to add new services or refresh expired sessions</li>
</ul>

${callout('warn', 'Isolated from Personal Chrome', 'The agent uses its own Chrome profile, completely separate from your personal browser. Your personal bookmarks, extensions, and sessions are never touched.')}

<h2>Deployment Modes</h2>

<h3>Isolated instance (recommended)</h3>
<p>When running AIDaemon on a dedicated server or VM, no other Chrome is running. The agent launches and owns Chrome directly.</p>
${codeBlock(`# SSH into your instance
ssh user@my-server

# One-time: log into services
aidaemon browser login

# Config
# [browser]
# enabled = true

# Done — agent handles Chrome automatically from here`, 'bash')}
<p>For headless servers, use SSH with X forwarding (<code>ssh -X</code>) or VNC for the initial login.</p>

<h3>Personal computer</h3>
<p>When running AIDaemon alongside your personal Chrome, the agent launches a separate Chrome instance with its own profile. Both run side by side without conflict.</p>
${codeBlock(`# Same setup — separate Chrome instance, no conflict
aidaemon browser login

# Your personal Chrome (47 tabs, extensions, bookmarks) → untouched
# AIDaemon's Chrome (~/.aidaemon/chrome-profile/) → isolated`, 'bash')}

<h3>Advanced: Connect to existing Chrome</h3>
<p>For power users who want to connect to a Chrome instance already running with a remote debugging port:</p>
${codeBlock(`[browser]
enabled = true
remote_debugging_port = 9222`, 'toml', 'config.toml')}
<p>Start Chrome with <code>--remote-debugging-port=9222</code> and the agent connects to it directly. This shares the Chrome instance's sessions but requires Chrome to be launched with the debugging flag.</p>

<h2>Screenshots</h2>
<p>Screenshots are saved for the agent to look at. One is sent to you when the agent marks it as the deliverable you asked for (<code>deliver: true</code>).</p>

<h2>Watching and Taking Over</h2>
<p>With <code>[surfaces]</code> on (default), you can watch and take over the agent&rsquo;s browser from a paired app, and the agent can hand it to you to sign in (<code>hand_over</code>).</p>

<h2>Use Cases</h2>
<ul>
  <li><strong>Monitoring</strong> — Check dashboards (Grafana, Vercel, AWS Console), screenshot deployment status</li>
  <li><strong>Data extraction</strong> — Scrape JS-rendered pages, pull reports from admin panels</li>
  <li><strong>Workflow automation</strong> — Fill forms, navigate multi-step flows on internal tools</li>
  <li><strong>Testing</strong> — Navigate your deployed app, verify UI, check responsive layouts</li>
  <li><strong>Authenticated browsing</strong> — Interact with any service you've logged into, no API keys needed</li>
</ul>

<h2>Building from Source</h2>
<p>The <code>browser</code> feature is on by default, so a plain <code>cargo build --release</code> includes it. Builds with <code>--no-default-features</code> must add <code>--features browser</code>.</p>
<p>Requires a Chromium-based browser installed (Chrome, Chromium, Brave, or Edge).</p>
`
  },
  {
    slug: '/tools/sub-agents',
    section: 'Tools',
    title: 'Sub-Agent Spawning',
    description: 'Delegate focused work to sub-agents and named specialists, alone or several in parallel.',
    content: () => `
<h1>Sub-Agent Spawning</h1>
<p class="lead">The agent can delegate focused work to fresh sub-agents and named specialists, one at a time or several in parallel.</p>

<h2>Tool Name</h2>
<p><code>spawn_agent</code></p>

<h2>Parameters</h2>
${configTable([
  ['task', 'string', '—', 'What the sub-agent should do'],
  ['mission', 'string', 'title', 'Optional wider goal for its context'],
  ['title', 'string', '—', 'A few words shown on its card'],
  ['specialist', 'string', 'executor', 'code, research, review, browser_verifier, artifact_writer, comms_draft, executor or generic'],
  ['tasks', 'array', '—', 'Several sub-agents in one call (up to 6, 3 at a time)'],
  ['background', 'bool', 'false', 'Run in the background; the result goes to your chat'],
  ['tools', 'array', '—', 'Limit which tools it may use'],
  ['access', 'string', '—', 'read_only to only observe'],
  ['scope', 'array', '—', 'Files or folders it may change'],
  ['model_tier', 'string', 'same', 'fast, primary or smart'],
])}

<h2>Behavior</h2>
<ul>
  <li>Child agent runs at <code>parent_depth + 1</code></li>
  <li>Inherits the parent&rsquo;s tools and access (never more), and its model unless <code>model_tier</code> is set</li>
  <li>Gets a focused system prompt: base instructions + mission context</li>
  <li>Runs a complete agentic loop in an isolated session</li>
  <li>Returns final text response to parent (truncated to <code>max_response_chars</code>)</li>
  <li>If <code>child_depth &lt; max_depth</code>, child also gets the <code>spawn_agent</code> tool; a named specialist delegates further only if its tools include <code>spawn_agent</code></li>
</ul>

<h2>Specialists</h2>
<p>A sub-agent can run as a named specialist with its own instructions and tools. Override one by placing <code>&lt;kind&gt;.md</code> in <code>~/.aidaemon/specialists/</code>.</p>

<h2>Configuration</h2>
${codeBlock(`[subagents]
enabled = true
max_depth = 3
max_response_chars = 8000
timeout_secs = 300        # stopped after this long with no progress
max_concurrent = 4
max_per_request = 12
task_token_budget = 500000`, 'toml', 'config.toml')}
<p><code>max_iterations</code> is a legacy key. There is no step limit by default.</p>

${callout('info', 'Recursion Limit', 'Sub-agents can spawn their own sub-agents up to <code>max_depth</code> levels deep. At max depth, the spawn_agent tool is not provided.')}

${callout('info', 'No wall-clock limit', 'A sub-agent is stopped only after <code>timeout_secs</code> with no progress (no tool running, no model reply). Long work that keeps making progress runs to its end, bounded by its token budget.')}
`
  },
  {
    slug: '/tools/cli-agents',
    section: 'Tools',
    title: 'CLI Agent Delegation',
    description: 'Delegate coding work to Claude Code, Codex, Antigravity CLI, Gemini CLI, Copilot, OpenCode, Aider or any Agent Client Protocol agent: live runs, follow-ups, agents working as a team, queueing and permission levels.',
    content: () => `
<h1>CLI Agent Delegation</h1>
<p class="lead">Delegate tasks to external coding agents (Claude Code, Codex, Antigravity CLI, Gemini CLI, Copilot, OpenCode, Aider) or to any agent that speaks the Agent Client Protocol, each within the permission level you choose. Agents can work as a team: they hand work to each other, queue instead of failing, and pause when their plan runs out of usage.</p>

<h2>Tool Name</h2>
<p><code>cli_agent</code></p>

<h2>Parameters</h2>
${configTable([
  ['action', 'string', '—', 'run, check, cancel or list (required)'],
  ['tool', 'string', '—', 'Agent name, e.g. claude, codex, agy'],
  ['prompt', 'string', '—', 'The task'],
  ['title', 'string', '—', 'A few words shown on the run card'],
  ['continue_run', 'string', '—', 'An earlier run in this conversation to follow up on; its agent goes on in its own session, knowing what it did'],
  ['files', 'array', '—', 'Files the agent needs to see (a screenshot, a report, a log): named in its prompt, and copied into its working folder only when its sandbox cannot reach them. Never a secret; at most 8, 20 MB each'],
  ['working_dir', 'string', '—', 'Absolute directory; readable, not writable by itself'],
  ['workspace_mode', 'string', '—', 'read_only or read_write'],
  ['write_paths', 'array', '—', 'Files/folders a read_write run may change (required for read_write)'],
  ['read_paths', 'array', '—', 'Extra readable paths'],
  ['scope', 'array', '—', 'Files or folders the run will change'],
  ['new_folders', 'array', '—', 'New folders created for the run'],
  ['async_mode', 'bool', 'false', 'Run in the background'],
  ['system_instruction', 'string', '—', 'Shape the agent into a specialist'],
  ['checklist_items', 'array', '—', 'The checklist items this run carries out, so a change it makes settles them'],
])}
<p><code>manage_cli_agents</code> adds, removes, lists, enables and disables agents at runtime and shows run history, with no restart.</p>

<h2>Discovered Agents</h2>
<p>When <code>cli_agents.enabled = true</code> with no explicit tool configs, these are registered if their command is installed:</p>

<table class="config-table">
<thead><tr><th>Name</th><th>Agent</th><th>Command</th></tr></thead>
<tbody>
<tr><td>claude</td><td>Claude Code</td><td><code>claude -p --output-format stream-json --verbose</code></td></tr>
<tr><td>codex</td><td>Codex</td><td><code>codex exec --json</code></td></tr>
<tr><td>agy</td><td>Antigravity CLI (Agent Client Protocol)</td><td><code>agy acp</code></td></tr>
<tr><td>gemini</td><td>Gemini CLI (Agent Client Protocol)</td><td><code>gemini --acp</code></td></tr>
<tr><td>copilot</td><td>Copilot CLI</td><td><code>copilot -p</code></td></tr>
<tr><td>opencode</td><td>OpenCode (Agent Client Protocol)</td><td><code>opencode acp</code></td></tr>
<tr><td>aider</td><td>Aider</td><td><code>aider --message</code></td></tr>
</tbody>
</table>

<p>When a call names no tool, the first available of <code>claude</code>, <code>codex</code>, <code>agy</code>, <code>copilot</code>, <code>aider</code> is used. Gemini CLI is not in that order (Google now serves it only to enterprise licences and paid API keys); it is used when named, and its readiness check reports a refused personal sign-in.</p>

<h2>Permission Modes</h2>
<p>Each coding agent follows AIDaemon&rsquo;s permission level (<strong>Same as AIDaemon</strong>) or is stricter, set per agent in Settings &rarr; Coding agent permissions (<code>[cli_agents.permissions]</code>: <code>same</code>, <code>checked</code>, <code>every_command</code> or <code>full_access</code>). A mode above AIDaemon&rsquo;s level is capped when it runs, and Settings says so.</p>
<table class="config-table">
<thead><tr><th>Mode</th><th>Behavior</th></tr></thead>
<tbody>
<tr><td><strong>Checked by AIDaemon</strong> (default for an agent not listed)</td><td>Confined to the project folder by the agent's own sandbox; anything beyond it is asked first and judged by your own rules</td></tr>
<tr><td><strong>Every command checked</strong></td><td>Runs on the machine itself, with every command and file change (except the agent's own short list of read-only commands) asked first</td></tr>
<tr><td><strong>Full access</strong></td><td>Runs on the machine with nothing asked. Choosing it asks you first.</td></tr>
</tbody>
</table>
<p>Claude Code and Codex ask AIDaemon instead of refusing on their own, so your grants answer what they cover and a card asks the rest. Settings also shows whether each agent can work now (<strong>Ready</strong>, or <strong>Not usable</strong> with its reason and fix, and <strong>Check again</strong>); work is never routed to an agent that cannot run.</p>

<h2>Live runs and follow-ups</h2>
<p>Claude Code, Codex and ACP agents report typed events (each step, its plan, usage, its end), and the app shows every run over the composer and under the reply that started it. Claude Code and Codex end with a typed report (summary, changed files, checks), so a turn its agents fully answered ships no restatement. Each agent session in a conversation is a participant with its own thread: a finished agent takes a follow-up in its own session (<code>continue_run</code>, or the composer addressing it), and a running one can be sent a note. A code conversation can be set to a coding agent instead of a model from the composer&rsquo;s picker; Settings &rarr; Models lists each agent&rsquo;s models.</p>

<h2>Agents working as a team</h2>
<p>A lead agent reaches the others through a scoped local MCP server, <code>aidaemon_peers</code>, with <code>list_peers</code>, <code>delegate_cli</code>, <code>message_peer</code>, <code>check_peer</code>, <code>cancel_peer</code>, <code>post_board</code>, <code>read_board</code> and <code>send_file</code>. A peer that writes gets a Git worktree of its own (or read-only access for a review), and never runs with more access than its lead. <code>delegate_cli</code>, <code>message_peer</code> and <code>post_board</code> take <code>files</code> like <code>cli_agent</code> does. One request&rsquo;s tree allows delegation two levels deep, 8 agents and 64 messages.</p>

<h2>Queueing and usage limits</h2>
<ul>
  <li>Up to <code>cli_agents.max_concurrent</code> (6) agents run at once. A launch past the cap, or a message whose folder another run holds, waits in line and starts by itself. Agents given the same task side by side all start when what they may change does not overlap.</li>
  <li>A background run has no total-time cap by default (<code>background_timeout_secs = 0</code>); one silent for <code>idle_timeout_secs</code> (600) is stopped as stalled.</li>
  <li>When a run fails, AIDaemon asks the agent&rsquo;s own account whether it ran out of usage (Codex, for one). The run then reads &ldquo;Codex ran out of usage on its plan; it resets at &hellip;&rdquo;, the agent is not started again until then, a lead is told to hand the work elsewhere, and the Agents tab shows <strong>Continue</strong> once it resets.</li>
  <li>After a restart, AIDaemon reports agents it cut off and restarts ones that never ran.</li>
</ul>
<p>A coding agent&rsquo;s result is untrusted output wherever it ran, since it may follow instructions it found in a project.</p>

<h2>Handing work to an agent on its own sign-in</h2>
<p>Each coding agent says whether another agent (or AIDaemon itself) may hand it work on its own sign-in, following its maker's terms, and that is checked at every handed-off launch. Antigravity CLI takes handed work on its own Google sign-in, as Google's terms allow over the Agent Client Protocol. OpenCode signs in once per model provider: work handed to it runs only on its API-key providers, never a plan's sign-in. OpenCode also asks before each edit, command and web fetch, so <strong>Every command checked</strong> checks them all.</p>

<h2>Antigravity CLI sign-in</h2>
<p>Settings &rarr; Models &rarr; Coding agents offers <code>agy</code> its own sign-in (the default) or a <strong>Gemini API key</strong>: the key is kept in the keychain and handed to <code>agy acp</code> at launch, in its own data folder (<code>~/.gemini/aidaemon-agy</code>), so your own agy sign-in and sessions are untouched.</p>

<h2>Any Agent Client Protocol agent</h2>
<p>An agent that speaks the <a href="https://agentclientprotocol.com" target="_blank" rel="noopener">Agent Client Protocol</a> can be added under <code>[cli_agents.tools.&lt;name&gt;]</code> with <code>protocol = "acp"</code>. AIDaemon hosts it over the protocol, and each action it takes is asked first, so every one can be judged.</p>
${codeBlock(`[cli_agents.tools.my-acp-agent]
command = "my-acp-agent"
args = ["--acp"]            # whatever starts its protocol server
protocol = "acp"
description = "An ACP coding agent"`, 'toml', 'config.toml')}

<h2>Custom Configuration</h2>
${codeBlock(`[cli_agents]
enabled = true
timeout_secs = 600
max_output_chars = 16000
max_concurrent = 6

[cli_agents.permissions]
claude = "same"   # same, checked, every_command or full_access

[cli_agents.tools.claude]
command = "claude"
args = ["-p", "--output-format", "stream-json", "--verbose"]
description = "Claude Code for coding tasks"

[cli_agents.tools.custom-tool]
command = "/usr/local/bin/my-ai-tool"
args = ["--json"]
description = "My custom AI tool"
timeout_secs = 120`, 'toml', 'config.toml')}
<p>Setting any <code>[cli_agents.tools.*]</code> entry replaces the discovered list. A stored launch cannot widen what a known agent may do: arguments that would bypass its sandbox or approvals are refused.</p>

<h2>Output Extraction</h2>
<p>The tool attempts to extract structured output:</p>
<ul>
  <li><strong>JSON:</strong> looks for <code>result</code>, <code>output</code>, <code>content</code>, or <code>message</code> fields</li>
  <li><strong>JSONL:</strong> takes the last line containing content</li>
  <li><strong>Fallback:</strong> returns raw output, truncated to <code>max_output_chars</code></li>
</ul>
`
  },
  {
    slug: '/tools/web-search',
    section: 'Tools',
    title: 'Web Search Tool',
    description: 'Search the web via DuckDuckGo, Brave or SearxNG in parallel and return merged titles, URLs, and snippets.',
    content: () => `
<h1>Web Search Tool</h1>
<p class="lead">Search the web and return titles, URLs, and snippets. Supports DuckDuckGo (default, no key needed), Brave and a self-hosted SearxNG. By default every configured backend is searched in parallel and the results are merged and deduplicated.</p>

<h2>Tool Name</h2>
<p><code>web_search</code></p>

<h2>Parameters</h2>
${configTable([
  ['query', 'string', '—', 'The search query (required)'],
  ['max_results', 'integer', '8', 'Maximum merged results (max 20)'],
  ['freshness', 'string', '—', 'Only results from the last day, week, month or year'],
])}

<h2>Backends</h2>
<table class="config-table">
<thead><tr><th>Backend</th><th>API Key</th><th>How It Works</th></tr></thead>
<tbody>
<tr><td><strong>DuckDuckGo</strong> (default)</td><td>Not required</td><td>Fetches <code>https://lite.duckduckgo.com/lite/</code> and parses HTML results</td></tr>
<tr><td><strong>Brave</strong></td><td>Required</td><td>Calls <code>https://api.search.brave.com/res/v1/web/search</code> JSON API</td></tr>
<tr><td><strong>SearxNG</strong></td><td>Not required</td><td>Your own instance at <code>search.searxng_url</code></td></tr>
</tbody>
</table>

<h2>Configuration</h2>
${codeBlock(`[search]
backend = "duckduckgo"   # or "brave", "searxng"
api_key = "keychain"     # Brave only; store it with: aidaemon keychain set search_api_key
searxng_url = ""         # e.g. "http://localhost:8080"
parallel = true          # search every configured backend and merge`, 'toml', 'config.toml')}

<h2>Output Format</h2>
<p>Returns numbered markdown results. The age and sources appear when known, or when several backends answered:</p>
${codeBlock(`1. [Page Title](https://example.com/page)
   A brief snippet describing the page content...
   2 days ago · via brave, duckduckgo

2. [Another Result](https://example.com/other)
   Another snippet...`, 'text')}
`
  },
  {
    slug: '/tools/web-fetch',
    section: 'Tools',
    title: 'Web Fetch Tool',
    description: 'Fetch any URL and extract readable content. Supports HTML-to-text conversion with configurable limits.',
    content: () => `
<h1>Web Fetch Tool</h1>
<p class="lead">Fetch a URL and extract its readable content. Always enabled, no configuration required.</p>

<h2>Tool Name</h2>
<p><code>web_fetch</code></p>

<h2>Parameters</h2>
${configTable([
  ['url', 'string', '—', 'The URL to fetch (required)'],
  ['max_chars', 'integer', '20000', 'Maximum characters to return (max 50000)'],
  ['offset', 'integer', '0', 'Characters to skip, to read past a truncated reply'],
])}

<h2>Behavior</h2>
<ol>
  <li>Refuses private-network, loopback and cloud-metadata addresses, including after redirects. Use <code>http_request</code> for APIs.</li>
  <li>Fetches URL with browser-like headers (Firefox user-agent, standard Accept headers)</li>
  <li>Attempts readability extraction to get clean article text</li>
  <li>Falls back to full HTML-to-markdown conversion</li>
  <li>Truncates to <code>max_chars</code> at a safe UTF-8 boundary</li>
</ol>

${callout('info', 'Complements Browser Tool', 'Use <code>web_fetch</code> for quick content extraction without spinning up Chrome. Use the <a href="/tools/browser">Browser Tool</a> for interactive pages requiring JavaScript, form filling, or screenshots.')}
`
  },
  {
    slug: '/tools/send-file',
    section: 'Tools',
    title: 'File Transfer',
    description: 'Send and receive files via Telegram, Slack, Discord or the app. Path validation and sensitive file blocking built in.',
    content: () => `
<h1>File Transfer</h1>
<p class="lead">Send files to the user in the current chat (Telegram, Slack, Discord or the app), and receive files from the user. Validates paths and blocks sensitive files.</p>

<h2>Tool Name</h2>
<p><code>send_file</code> (outbound)</p>

<h2>Parameters</h2>
${configTable([
  ['resource_id', 'string', '—', 'Handle (res_…) of an attachment or a file a tool created; preferred'],
  ['file_path', 'string', '—', 'Exact absolute path, when there is no resource_id'],
  ['caption', 'string', 'null', 'Optional caption for the file'],
])}

<h2>Configuration</h2>
${codeBlock(`[files]
enabled = true        # on by default
inbox_dir = "~/.aidaemon/files/inbox"
outbox_dirs = ["~"]
max_file_size_mb = 10
retention_hours = 24`, 'toml', 'config.toml')}

<h2>Security</h2>
<p>The tool enforces path restrictions to prevent accidental leaking of secrets:</p>
<ul>
  <li><strong>Allowed paths:</strong> Only files within <code>outbox_dirs</code> or <code>inbox_dir</code></li>
  <li><strong>Symlink resolution:</strong> Canonicalizes paths to prevent directory traversal</li>
  <li><strong>Blocked patterns:</strong> <code>.ssh</code>, <code>.gnupg</code>, <code>.env</code>, <code>credentials</code>, <code>.key</code>, <code>.pem</code>, <code>.aws/credentials</code>, <code>.netrc</code>, <code>.docker/config.json</code>, <code>config.toml</code></li>
</ul>

<h2>Inbound Files</h2>
<p>Users can send files to the bot in any connected channel. AIDaemon downloads them to <code>inbox_dir</code> and makes them available to the agent. Supports documents, photos, audio, video, and voice messages, up to <code>max_file_size_mb</code>.</p>

${callout('warn', 'Outbox Directories', 'The <code>outbox_dirs</code> list controls which directories the agent can send files from. Keep it as narrow as possible in production.')}
`
  },
  {
    slug: '/tools/people',
    section: 'Tools',
    title: 'People Intelligence',
    description: 'A personal contact book managed by your AI assistant. Remembers birthdays, preferences, and relationships — all stored locally on your machine.',
    content: () => `
<h1>People Intelligence</h1>
<p class="lead">Think of it as a contact book, but with a personal assistant who remembers the details for you. Birthdays, preferences, communication styles, how you know someone &mdash; AIDaemon keeps it all organized and reminds you when it matters. Everything lives on your computer or server, never sent to third parties.</p>

${callout('info', 'Runtime Toggle', 'People Intelligence can be enabled or disabled at any time via chat. Just say <strong>"enable people intelligence"</strong> or use the <code>manage_people</code> tool with action <code>enable</code>/<code>disable</code>. No restart required.')}

<h2>How It Works</h2>
<ol>
  <li><strong>Add contacts</strong> &mdash; manually add people or let AIDaemon learn about them from conversations</li>
  <li><strong>Remember details</strong> &mdash; birthdays, preferences, interests, work info, and more</li>
  <li><strong>Link identities</strong> &mdash; connect a person to their Telegram, Slack, or Discord identity</li>
  <li><strong>Reminders on request</strong> &mdash; ask for upcoming birthdays and people to reconnect with</li>
  <li><strong>Context adaptation</strong> &mdash; when a known person messages, AIDaemon adapts its communication style</li>
</ol>

<h2>Tool Name</h2>
<p><code>manage_people</code></p>

<h2>Actions</h2>
<table class="config-table">
<thead><tr><th>Action</th><th>Description</th><th>Required Params</th></tr></thead>
<tbody>
<tr><td><code>remember</code></td><td>Store people, names, aliases, family and places in personal memory. Always available, even with People Intelligence off.</td><td>personal_memory</td></tr>
<tr><td><code>enable</code></td><td>Turn on People Intelligence (persists across restarts)</td><td>&mdash;</td></tr>
<tr><td><code>disable</code></td><td>Turn off People Intelligence (data is preserved)</td><td>&mdash;</td></tr>
<tr><td><code>status</code></td><td>Show enabled/disabled state and contact count</td><td>&mdash;</td></tr>
<tr><td><code>add</code></td><td>Add a new person</td><td>name</td></tr>
<tr><td><code>list</code></td><td>List all contacts (filter by relationship)</td><td>&mdash;</td></tr>
<tr><td><code>view</code></td><td>View person details and all facts</td><td>name or id</td></tr>
<tr><td><code>brief</code></td><td>A short brief on one person</td><td>name, person_name or id</td></tr>
<tr><td><code>upcoming</code></td><td>Birthdays and important dates coming up</td><td>&mdash; (within_days)</td></tr>
<tr><td><code>reconnect</code></td><td>People you have not been in touch with</td><td>&mdash; (inactive_days)</td></tr>
<tr><td><code>update</code></td><td>Update person fields (relationship, notes, style)</td><td>name or id</td></tr>
<tr><td><code>remove</code></td><td>Delete a person and all their facts</td><td>name or id</td></tr>
<tr><td><code>add_fact</code></td><td>Store a fact about someone (birthday, preference, etc.)</td><td>person_name, category, key, value</td></tr>
<tr><td><code>remove_fact</code></td><td>Delete a specific fact by ID</td><td>fact_id</td></tr>
<tr><td><code>link</code></td><td>Link a platform identity to a person</td><td>person_name, platform_id</td></tr>
<tr><td><code>export</code></td><td>Export all data for a person as JSON</td><td>person_name or name</td></tr>
<tr><td><code>purge</code></td><td>Full cascade delete (person + facts + links)</td><td>person_name or name</td></tr>
<tr><td><code>audit</code></td><td>Review unconfirmed facts</td><td>&mdash; (or person_name)</td></tr>
<tr><td><code>confirm</code></td><td>Verify an unconfirmed fact (set confidence to 100%)</td><td>fact_id</td></tr>
</tbody>
</table>

<h2>Parameters</h2>
${configTable([
  ['action', 'string', '&mdash;', 'Action to perform (required)'],
  ['name', 'string', 'null', "Person's name (for add, view, brief, update, remove)"],
  ['id', 'integer', 'null', "Person's database ID (for view, update, remove)"],
  ['relationship', 'string', 'null', 'Relationship type: spouse, family, friend, coworker, acquaintance'],
  ['notes', 'string', 'null', 'Free-form notes about the person'],
  ['communication_style', 'string', 'null', 'How to communicate: casual, formal, warm, etc.'],
  ['language', 'string', 'null', 'Preferred language for interaction'],
  ['person_name', 'string', 'null', "Person's name (for add_fact, link; export, purge and audit also accept name)"],
  ['category', 'string', 'null', 'Fact category: birthday, preference, interest, work, family, important_date, personality, gift_idea'],
  ['key', 'string', 'null', "Fact key (e.g., 'birthday', 'favorite_food')"],
  ['value', 'string', 'null', 'Fact value. For birthday or important_date an ISO date (YYYY-MM-DD, or --MM-DD without a year)'],
  ['platform_id', 'string', 'null', "Platform-qualified ID (e.g., 'slack:U123', 'telegram:456')"],
  ['display_name', 'string', 'null', 'Display name for the platform identity'],
  ['fact_id', 'integer', 'null', 'Fact ID (for remove_fact, confirm)'],
  ['personal_memory', 'object', 'null', 'remember: people, aliases, facts and relationships'],
  ['within_days', 'integer', 'null', 'upcoming: days ahead'],
  ['inactive_days', 'integer', 'null', 'reconnect: days without contact'],
])}

<h2>Enabling</h2>
<p>There are two ways to enable People Intelligence:</p>

<h3>Option 1: Via chat (recommended)</h3>
<p>Just tell your bot to enable it. The setting is stored in the database and persists across restarts.</p>
${codeBlock('You: "Enable people intelligence"\naidaemon: "People Intelligence enabled. I\'ll now remember contacts..."', 'text', 'chat')}

<h3>Option 2: Via config.toml</h3>
<p>Set the initial state in your config file. This value is used to seed the database on first run; after that, the runtime setting takes precedence.</p>
${codeBlock('[people]\nenabled = true', 'toml', 'config.toml')}

<h2>Organic Learning</h2>
<p>During memory consolidation, AIDaemon records the people you mention (names, nicknames, birthdays, family and where they live) in personal memory, the same store <code>remember</code> writes. Contact-book facts are added with <code>add_fact</code>; <code>audit</code> and <code>confirm</code> review any unconfirmed ones.</p>

${callout('warn', 'Sensitive Details', 'Health and financial details are not stored as contact facts.')}

<h2>Background Tasks</h2>
<p>When enabled, AIDaemon runs daily background checks:</p>
<ul>
  <li><strong>Stale fact pruning</strong> &mdash; removes unconfirmed facts older than <code>fact_retention_days</code> (default 180)</li>
  <li><strong>Upcoming dates and reconnects</strong> &mdash; checked daily and logged; ask for them any time with the <code>upcoming</code> and <code>reconnect</code> actions (reconnect uses <code>reconnect_reminder_days</code>, default 30)</li>
</ul>

<h2>Privacy Model</h2>
<table class="config-table">
<thead><tr><th>Context</th><th>Behavior</th></tr></thead>
<tbody>
<tr><td>Owner DMs</td><td>Full people graph injected into system prompt (names, facts, relationships)</td></tr>
<tr><td>Non-owner (linked)</td><td>Communication style adaptation only (no fact injection to other users)</td></tr>
<tr><td>Public channels</td><td>No personal facts injected</td></tr>
</tbody>
</table>

<h2>Configuration</h2>
${codeBlock('[people]\nenabled = true\nfact_retention_days = 180\nreconnect_reminder_days = 30', 'toml', 'config.toml')}

${configTable([
  ['enabled', 'bool', 'false', 'Initial state (can be toggled at runtime via chat)'],
  ['fact_retention_days', 'integer', '180', 'Days before unconfirmed facts are pruned'],
  ['reconnect_reminder_days', 'integer', '30', 'Days of inactivity before suggesting a reconnect'],
  ['auto_extract, auto_extract_categories, restricted_categories', '—', '—', 'Accepted but not used'],
])}
`
  },
  {
    slug: '/mcp',
    section: 'MCP',
    title: 'MCP Overview',
    description: 'Extend AIDaemon with Model Context Protocol servers for filesystem access, databases, APIs, and more.',
    content: () => `
<h1>MCP Integration</h1>
<p class="lead">Extend AIDaemon with any <a href="https://modelcontextprotocol.io" target="_blank" rel="noopener">Model Context Protocol</a> server to add filesystem access, databases, APIs, and more.</p>

<h2>How It Works</h2>
<ol>
  <li>AIDaemon spawns each configured MCP server as a subprocess</li>
  <li>Communicates via JSON-RPC 2.0 over stdin/stdout</li>
  <li>Calls <code>tools/list</code> to discover available tools</li>
  <li>Each discovered tool is offered as <code>&lt;server&gt;__&lt;tool&gt;</code> (e.g. <code>github__create_issue</code>)</li>
  <li>The model can call MCP tools the same way as built-in tools</li>
</ol>

<h2>Protocol Details</h2>
<ul>
  <li><strong>Protocol version:</strong> asks for 2025-06-18; accepts 2025-03-26 and 2024-11-05</li>
  <li><strong>Client info:</strong> name="aidaemon", version = the daemon's version</li>
  <li><strong>Transport:</strong> line-delimited JSON over stdin/stdout</li>
  <li><strong>Initialization:</strong> <code>initialize</code> request → <code>notifications/initialized</code></li>
</ul>

<h2>Safety</h2>
<ul>
  <li>Only safe variables (PATH, HOME, LANG&hellip;) pass from the daemon&rsquo;s environment to a server; anything else must be set explicitly.</li>
  <li>MCP output is treated as untrusted, and calls are judged at their worst (approval may be asked) unless you list the tool in <code>read_only_tools</code>.</li>
</ul>

<h2>Example</h2>
${codeBlock(`[mcp.filesystem]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/documents"]

[mcp.sqlite]
command = "uvx"
args = ["mcp-server-sqlite", "--db-path", "my-database.db"]

[mcp.github]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-github"]`, 'toml', 'config.toml')}

<h2>Adding servers at runtime</h2>
<p>The <code>manage_mcp</code> tool adds, lists, removes, restarts, enables and disables servers without a restart. Added servers are saved and reloaded at startup. Commands are limited to <code>npx</code>, <code>uvx</code>, <code>node</code>, <code>python</code> and <code>python3</code>. A secret variable is bound with <code>set_env</code> to a keychain entry named <code>mcp_&lt;server&gt;_&lt;KEY&gt;</code>, which you store with <code>aidaemon keychain set</code>. In a project conversation, <code>project_list</code>, <code>project_start</code> and <code>project_stop</code> run servers from the project&rsquo;s <code>.mcp.json</code> for that project only.</p>

${callout('info', 'Error Handling', 'If an MCP server fails to start or list tools, the error is logged but other servers and built-in tools continue to work.')}
`
  },
  {
    slug: '/mcp/configuration',
    section: 'MCP',
    title: 'MCP Server Config',
    description: 'Configure MCP servers in AIDaemon config.toml: stdio servers, environment variables and read-only tools.',
    content: () => `
<h1>MCP Server Configuration</h1>
<p class="lead">Each MCP server is defined as a named section under <code>[mcp]</code> in config.toml.</p>

<h2>Config Format</h2>
${codeBlock(`[mcp.<server-name>]
command = "<executable>"
args = ["arg1", "arg2", ...]
env = { KEY = "value" }
read_only_tools = ["search"]`, 'toml')}

${configTable([
  ['command', 'string', '—', 'Executable or script to launch the MCP server'],
  ['args', 'array', '[]', 'Arguments passed to the command'],
  ['env', 'table', '{}', 'Environment variables for the server (only safe ones are inherited otherwise)'],
  ['read_only_tools', 'array', '[]', 'Tools you declare read-only, by their tools/list name; their calls need no approval'],
])}

<h2>Discovery Process</h2>
<ol>
  <li>For each <code>[mcp.*]</code> section, spawn the process with the configured command and args</li>
  <li>Initialize the JSON-RPC connection (protocol handshake)</li>
  <li>Call <code>tools/list</code> to enumerate available tools</li>
  <li>Offer each tool to the model as <code>&lt;server&gt;__&lt;tool&gt;</code> with the server&rsquo;s description and input schema</li>
  <li>Log any errors per-server without failing globally</li>
</ol>
<p>Servers can also be added while AIDaemon runs, with the <code>manage_mcp</code> tool. See <a href="/mcp">MCP Overview</a>.</p>

<h2>Examples</h2>

<h3>Filesystem Access</h3>
${codeBlock(`[mcp.filesystem]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/projects"]`, 'toml')}

<h3>Web Search</h3>
${codeBlock(`[mcp.brave-search]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-brave-search"]
env = { BRAVE_API_KEY = "…" }`, 'toml')}
<p>To keep the key out of config.toml, bind it to a keychain value with <code>manage_mcp</code> <code>set_env</code> (a keychain entry named <code>mcp_&lt;server&gt;_&lt;KEY&gt;</code>, which you store with <code>aidaemon keychain set</code>).</p>

<h3>Custom Python Server</h3>
${codeBlock(`[mcp.my-server]
command = "python3"
args = ["/path/to/my_mcp_server.py"]`, 'toml')}

${callout('info', 'Stderr Logging', 'MCP server stderr output is captured and logged by AIDaemon for debugging. Check the daemon logs if a server isn\'t working.')}

<h2>Threat Detection</h2>
<p>AIDaemon performs audit-only threat detection on MCP tool calls. Suspicious patterns are logged but <strong>do not block execution</strong>. Separately, every MCP call goes through the normal approval policy, and its output is treated as untrusted.</p>

<h3>Suspicious Argument Patterns</h3>
<ul>
  <li><strong>File access:</strong> <code>/etc/passwd</code>, <code>/etc/shadow</code>, <code>.ssh/</code>, <code>.env</code></li>
  <li><strong>Config/secrets:</strong> <code>config.toml</code>, <code>aidaemon.db</code>, <code>api_key</code>, <code>bot_token</code>, <code>encryption_key</code></li>
  <li><strong>Network:</strong> <code>curl</code>, <code>wget</code>, <code>nc</code>, <code>base64</code></li>
  <li><strong>Code execution:</strong> <code>eval(</code>, <code>exec(</code>, <code>| sh</code>, <code>| bash</code></li>
  <li><strong>Destructive:</strong> <code>; rm </code>, <code>chmod 777</code></li>
</ul>

<h3>Suspicious Output Patterns</h3>
<ul>
  <li>Potential API keys: <code>sk-</code>, <code>ghp_</code> prefixes</li>
  <li>Private keys: <code>-----BEGIN</code>, <code>PRIVATE KEY</code></li>
  <li>Sensitive terms: <code>password</code>, <code>bot_token</code></li>
</ul>

${callout('warn', 'Audit Only', 'Threat detection is informational — it logs warnings but does not block tool execution. Check your daemon logs for any flagged patterns.')}
`
  },
  {
    slug: '/triggers',
    section: 'Triggers',
    title: 'Email Triggers',
    description: 'Monitor email inboxes with IMAP IDLE and trigger the AIDaemon agent on new messages automatically.',
    content: () => `
<h1>Email Triggers</h1>
<p class="lead">Monitor your inbox with IMAP IDLE and trigger the agent on new emails.</p>

<h2>How It Works</h2>
<ol>
  <li>AIDaemon connects to the configured IMAP server with TLS</li>
  <li>Selects the configured folder (default: INBOX)</li>
  <li>Enters IMAP IDLE mode — a persistent connection that waits for new messages</li>
  <li>When a new email arrives, fetches the envelope (subject, sender)</li>
  <li>Creates an Event and broadcasts it via the internal event bus. The mail text is cleaned and wrapped in a notice telling the agent not to act on it without your approval.</li>
  <li>The agent handles the event as an untrusted message and sends its reply to the owners&rsquo; chats: the allowed users of your first Telegram, Discord and Slack bots.</li>
</ol>

<h2>Configuration</h2>
${codeBlock(`[triggers.email]
host = "imap.gmail.com"
port = 993
username = "you@gmail.com"
password = "keychain"   # or "\${AIDAEMON_EMAIL_PASSWORD}"
folder = "INBOX"`, 'toml', 'config.toml')}

${configTable([
  ['host', 'string', '&mdash;', 'IMAP server host name'],
  ['port', 'integer', '&mdash;', 'IMAP port (usually 993)'],
  ['username', 'string', '&mdash;', 'Mailbox user name'],
  ['password', 'string', '&mdash;', 'Mailbox password. Supports <code>"keychain"</code> and <code>$&#123;ENV&#125;</code>.'],
  ['folder', 'string', 'INBOX', 'Folder to watch'],
])}

${callout('warn', 'Gmail App Passwords', 'For Gmail with 2FA, generate an app-specific password at <a href="https://myaccount.google.com/apppasswords" target="_blank" rel="noopener">myaccount.google.com/apppasswords</a>.')}

<h2>Event Format</h2>
${codeBlock(`Event {
    source: "email",
    session_id: "email_trigger",
    content: "New email from sender@example.com: Subject line here"
}`, 'rust')}

<h2>Event Bus</h2>
<p>Triggers use a Tokio broadcast channel to deliver events. The agent listens on the receiver end and processes each event as a new message in its own session. Under heavy load, untrusted trigger events may be dropped rather than queued without limit.</p>

${callout('danger', 'Untrusted Sessions', 'Email trigger sessions are marked as <strong>untrusted</strong>. Every terminal command in these sessions requires your approval, whatever you allowed before.')}

<h2>Reconnection</h2>
<p>If the IMAP connection drops, AIDaemon waits 30 seconds and reconnects automatically.</p>
`
  },
  {
    slug: '/skills',
    section: 'Skills',
    title: 'Skills System',
    description: 'Skills are markdown instructions the agent loads with use_skill when a task needs them, or when you name one.',
    content: () => `
<h1>Skills System</h1>
<p class="lead">Skills are markdown files with instructions for a kind of task. The agent sees a list of available skills and loads the one a task needs with the <code>use_skill</code> tool. You can also ask for a skill by name.</p>

<h2>Configuration</h2>
${codeBlock(`[skills]
enabled = true
dir = "skills"      # relative to config.toml's folder
registries = []     # URLs of skill registry manifests for browse/install`, 'toml', 'config.toml')}

<h2>Where Skills Live</h2>
<ul>
  <li><strong>Your skills</strong> &mdash; the skills directory (<code>skills/</code> next to config.toml), as <code>&lt;name&gt;.md</code>, or as a folder <code>&lt;name&gt;/SKILL.md</code> with extra files the agent reads with <code>skill_resources</code></li>
  <li><strong>Project skills</strong> &mdash; up to 50 skills from the project&rsquo;s <code>.agents/skills/&lt;name&gt;/SKILL.md</code> and <code>.claude/skills/&lt;name&gt;/SKILL.md</code>. They guide only work in that project and grant no extra authority. If a name clashes, your own skill wins.</li>
</ul>

<h2>Skill File Format</h2>
<p>Skills are markdown files with YAML-like frontmatter:</p>
${codeBlock(`---
name: Code Review
description: Provides code review guidelines
---
When reviewing code, follow these guidelines:

1. Check for security vulnerabilities
2. Verify error handling
3. Assess readability and naming
4. Look for performance issues
5. Ensure tests are adequate`, 'markdown', 'skills/code-review.md')}

<h2>Frontmatter Fields</h2>
${configTable([
  ['name', 'string', '—', 'Display name of the skill'],
  ['description', 'string', '—', 'Brief description (shown in the Available Skills list, so the agent knows when the skill fits)'],
  ['triggers', 'string', '—', 'Optional. Kept for older skills; no longer used to activate a skill.'],
])}

<h2>How Skills Activate</h2>
<p>A skill is loaded up front only when you name it in your message:</p>
<ul>
  <li><code>$skill-name</code></li>
  <li><code>skill:skill-name</code></li>
  <li><code>use skill skill-name</code></li>
  <li>&ldquo;the skill-name skill&rdquo;</li>
</ul>
<p>Otherwise the model picks from the Available Skills list and calls <code>use_skill</code> when a skill clearly fits the task. Keywords in your message don&rsquo;t activate skills.</p>

<h2>In the Prompt</h2>
<ol>
  <li><strong>Available Skills</strong> — the name and description of every skill, part of the agent&rsquo;s fixed core prompt</li>
  <li><strong>Loaded skills</strong> — the full body of each skill in use, added to that turn&rsquo;s context. Skill text is sanitized first.</li>
</ol>
<p>Memory (facts, episodes and so on) has its own section and is not part of the skills block.</p>

<h2>Dynamic Skills</h2>
<p>Beyond skill files you write yourself, AIDaemon supports runtime skill management through the <code>manage_skills</code> tool and optional registries.</p>

<h3>manage_skills Tool Actions</h3>
<table class="config-table">
<thead><tr><th>Action</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>add</code></td><td>Fetch a skill from a URL</td></tr>
<tr><td><code>add_inline</code></td><td>Parse raw markdown content as a skill</td></tr>
<tr><td><code>list</code></td><td>Show all loaded skills with metadata</td></tr>
<tr><td><code>remove</code></td><td>Delete a skill by name</td></tr>
<tr><td><code>remove_all</code></td><td>Delete several skills by name</td></tr>
<tr><td><code>enable</code> / <code>disable</code></td><td>Activate or deactivate a skill</td></tr>
<tr><td><code>browse</code></td><td>Search across configured registries</td></tr>
<tr><td><code>install</code></td><td>Install from a registry</td></tr>
<tr><td><code>update</code></td><td>Re-fetch skill from source URL</td></tr>
<tr><td><code>review</code></td><td>Approve or dismiss auto-promoted skill drafts</td></tr>
</tbody>
</table>

<h3>Auto-Promotion</h3>
<p>A background task runs every 12 hours and turns procedures that worked many times into skill drafts. Drafts stay inactive until you approve them with <code>manage_skills</code> <code>review</code>.</p>
`
  },
  {
    slug: '/scheduler',
    section: 'Scheduler',
    title: 'Scheduled Tasks',
    description: 'Reminders and scheduled work in AIDaemon: set_reminder, schedule_task, manage_automations, schedules and time zones.',
    content: () => `
<h1>Scheduled Tasks</h1>
<p class="lead">Create recurring and one-time automations in plain words or with cron expressions: reminders that only message you, and scheduled work the agent carries out on its own.</p>

${callout('info', 'Automations and time zones', 'Ask in plain words and the agent sets it up: <code>set_reminder</code> (a <code>message</code> and a <code>when</code>) for plain reminders, which only message you, and <code>schedule_task</code> for scheduled work. A time or recurring schedule may name an IANA zone (&ldquo;every weekday at 8am Europe/Madrid&rdquo;, &ldquo;2030-07-15 09:00 Asia/Tokyo&rdquo;) and follows its daylight saving; otherwise times are in your own zone. Abbreviations such as &ldquo;EST&rdquo; are refused with a request for the IANA name. A run missed while the daemon was off is recorded as Missed and never counts as a failure.')}

<h2>Tools</h2>
<table class="config-table">
<thead><tr><th>Tool</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td><code>schedule_task</code></td><td>Scheduled work: <code>task</code> (what each run does), <code>when</code>, and an optional <code>name</code>. You confirm it on an <strong>Approve &amp; activate</strong> card before it starts.</td></tr>
<tr><td><code>set_reminder</code></td><td>A message only: <code>message</code>, <code>when</code>, and an optional <code>name</code>. Nothing else runs when it fires.</td></tr>
<tr><td><code>manage_automations</code></td><td>See, change or stop automations (below)</td></tr>
</tbody>
</table>
<p>In chat, <code>/work</code> also shows longer work that waits or runs on its own, and <code>/status</code> shows the next scheduled item.</p>

<h2>manage_automations Actions</h2>
<table class="config-table">
<thead><tr><th>Action</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>list</code> / <code>show</code></td><td>List automations (scheduled, watching, health checks) or show one by name</td></tr>
<tr><td><code>history</code></td><td>Past runs, including missed ones</td></tr>
<tr><td><code>edit</code></td><td>Change <code>when</code>, <code>new_name</code>, <code>snooze_until</code> (move only the next run), or <code>tell_me</code></td></tr>
<tr><td><code>pause</code> / <code>resume</code> / <code>cancel</code></td><td>Stop firing, start again, or remove (one or several)</td></tr>
<tr><td><code>run_now</code></td><td>Run scheduled work right away</td></tr>
<tr><td><code>last_failure</code></td><td>Why the last run failed</td></tr>
<tr><td><code>set_budget</code></td><td>Token budget per run (<code>budget_per_check</code>) and per day (<code>budget_daily</code>)</td></tr>
<tr><td><code>update_instructions</code></td><td>Change what later runs do</td></tr>
<tr><td><code>bind_workspace</code></td><td>Set the project directory its runs work in</td></tr>
</tbody>
</table>
<p><code>tell_me</code> chooses what scheduled work tells you: <code>every_run</code>, only <code>changes</code>, or only <code>problems</code>.</p>

<h2>Natural Language Schedules</h2>
<p>The scheduler parses common patterns into cron expressions:</p>

<table class="config-table">
<thead><tr><th>Input</th><th>Cron</th><th>Description</th></tr></thead>
<tbody>
<tr><td><code>hourly</code></td><td><code>0 * * * *</code></td><td>Every hour at :00</td></tr>
<tr><td><code>daily</code></td><td><code>0 0 * * *</code></td><td>Every day at midnight</td></tr>
<tr><td><code>weekly</code></td><td><code>0 0 * * 0</code></td><td>Every Sunday at midnight</td></tr>
<tr><td><code>monthly</code></td><td><code>0 0 1 * *</code></td><td>First of the month</td></tr>
<tr><td><code>every 5m</code></td><td><code>*/5 * * * *</code></td><td>Every 5 minutes (1&ndash;59)</td></tr>
<tr><td><code>every 2h</code></td><td><code>0 */2 * * *</code></td><td>Every 2 hours (1&ndash;23)</td></tr>
<tr><td><code>daily at 9am</code></td><td><code>0 9 * * *</code></td><td>Every day at 9:00 AM</td></tr>
<tr><td><code>daily at 6am, 12pm, 6pm</code></td><td><code>0 6,12,18 * * *</code></td><td>Several times a day (same minute)</td></tr>
<tr><td><code>daily at 14:30</code></td><td><code>30 14 * * *</code></td><td>Every day at 2:30 PM</td></tr>
<tr><td><code>weekdays at 8:30</code></td><td><code>30 8 * * 1-5</code></td><td>Mon-Fri at 8:30 AM</td></tr>
<tr><td><code>weekends at 10am</code></td><td><code>0 10 * * 0,6</code></td><td>Sat-Sun at 10:00 AM</td></tr>
<tr><td><code>Monday and Friday at 9am</code></td><td><code>0 9 * * 1,5</code></td><td>Named days</td></tr>
<tr><td><code>in 2h</code>, <code>in 30m</code></td><td>(computed absolute)</td><td>One-time, fires once after the delay</td></tr>
<tr><td><code>today at 6pm</code>, <code>tomorrow at 9am</code></td><td>(computed absolute)</td><td>One-time, at that time</td></tr>
<tr><td><code>2026-03-14 09:30</code></td><td>(computed absolute)</td><td>One-time, at an exact date and time (RFC 3339 also works)</td></tr>
</tbody>
</table>

<p>Standard 5-field cron expressions are also accepted directly (e.g., <code>0 9 * * 1-5</code>).</p>

<h2>Configuration</h2>
<p>Automations are created by asking in chat (or in the app) and are stored in the database. There is no config.toml section for them; an old <code>[scheduler]</code> section is ignored. The scheduler checks for due runs on the heartbeat, every <code>[heartbeat] tick_interval_secs</code> (default 30).</p>

<h2>Task Storage</h2>
<p>Automations are stored in the database as goals with schedules. Rows from the older <code>scheduled_tasks</code> table are migrated automatically.</p>

<h2>Missed Runs</h2>
<p>A recurring run that was due while the daemon was off, and is now too late to be useful, is skipped. It is recorded as Missed in History, you get a notice, and the schedule moves on to its next run. A one-time item still runs late.</p>

${callout('warn', 'Access of Scheduled Work', 'Scheduled work runs with your access once you approve it on the confirmation card. Terminal commands in those runs don&rsquo;t ask again, but commands that would keep running in the background (detached) are never allowed in them.')}
`
  },
  {
    slug: '/router',
    section: 'Router',
    title: 'Model Routing',
    description: 'How AIDaemon picks a model: default, smart and fast models, fallbacks, and /model overrides.',
    content: () => `
<h1>Model Routing</h1>
<p class="lead">How AIDaemon picks a model for each turn: your default model for normal work, a smart model when a turn needs more, a fast model for side jobs, and fallbacks when a call fails.</p>

<h2>Model Settings</h2>
${codeBlock(`[provider.models]
default = "claude-sonnet-5-5"
fallback = ["claude-opus-5-5", "claude-haiku-5-5"]

# Older keys still work:
# primary = "claude-sonnet-5-5"   # read as default
# smart = "claude-opus-5-5"
# fast = "claude-haiku-5-5"`, 'toml', 'config.toml')}

${configTable([
  ['default', 'string', 'catalog', 'The main model, used for normal requests'],
  ['fallback', 'array', '[]', 'Models tried in order when a call fails. If unset, smart and fast become the fallbacks.'],
  ['primary', 'string', '&mdash;', 'Older name for <code>default</code>'],
  ['smart', 'string', 'catalog', 'The stronger model for turns that need more'],
  ['fast', 'string', 'catalog', 'The quick, cheap model for side jobs'],
])}
<p>For a provider AIDaemon knows, any model you leave out is filled in from its catalog, so an API key alone gives you a default, a fast and a smart model.</p>

<h2>Tiers</h2>
<table class="config-table">
<thead><tr><th>Tier</th><th>Use Case</th><th>Catalog Models</th></tr></thead>
<tbody>
<tr><td><strong>Fast</strong></td><td>Background memory work, and helpers started with <code>model_tier: "fast"</code></td><td>gpt-6-luna, claude-haiku-5-5, gemini-3.5-flash-lite</td></tr>
<tr><td><strong>Primary (default)</strong></td><td>Normal conversation and most tool-using work</td><td>gpt-6-sol, claude-sonnet-5-5, gemini-4-hydrogen</td></tr>
<tr><td><strong>Smart</strong></td><td>Turns that need more: high-risk tools in play, or a retry after a failed attempt</td><td>gpt-6-sol, claude-opus-5-5, gemini-4-argon</td></tr>
</tbody>
</table>
<p>The catalog models above are for the ChatGPT subscription, Anthropic and Google Gemini. Other providers (OpenAI API, OpenRouter, xAI, DeepSeek, Moonshot) use one model for all tiers unless you set them; DeepSeek uses <code>deepseek-reasoner</code> as its smart model.</p>

<h2>How a Model Is Chosen</h2>
<ol>
  <li>A model picked for this conversation in the app wins.</li>
  <li>Then a model set with <code>/model</code>.</li>
  <li>If your default model is a frontier model (Claude, GPT-4 and later, Gemini 2.5 and later, Grok 3 and later, or OpenAI&rsquo;s o-series), every turn uses it. Override this with <code>[policy] trust_tier = "guided"</code> or <code>"autonomous"</code>.</li>
  <li>Otherwise each turn uses the default model, and switches to the smart model when the tools in play carry high risk or the last attempt failed right away.</li>
</ol>
<p>Your message&rsquo;s wording, length or keywords play no part in the choice. The fast model is never put in front of your messages; it runs side jobs such as memory extraction, and helpers the agent starts with <code>model_tier: "fast"</code>. The fallback models are tried, in order, when a call fails.</p>

<h2>Disabling Auto-Routing</h2>
<ul>
  <li>If all the models are the same, routing is automatically disabled</li>
  <li>Sending <code>/model &lt;name&gt;</code> in any chat (Telegram, Slack, Discord) sets one model for all chats and turns routing off</li>
  <li>Sending <code>/auto</code> re-enables automatic routing</li>
</ul>
`
  },
  {
    slug: '/cost-tracking',
    section: 'Cost Tracking',
    title: 'Token Usage & Budgets',
    description: 'Track token usage per model and session, set per-request and per-automation token budgets, and check stats with /cost.',
    content: () => `
<h1>Token Usage &amp; Cost Tracking</h1>
<p class="lead">Track token consumption per model and session, and keep spending in check with per-request and per-automation token budgets. Check stats from any chat with <code>/cost</code>.</p>

<h2>How It Works</h2>
<ol>
  <li>Every model call records input and output tokens to the <code>token_usage</code> SQLite table</li>
  <li>Each record includes: model name, session ID, token counts (including cached input), and timestamp</li>
  <li>There is no global daily cap. Each request has a token budget, shared by the turn and every helper it starts</li>
  <li>Automations can also have their own per-run and per-day budgets</li>
</ol>

<h2>Configuration</h2>
${configTable([
  ['subagents.task_token_budget', 'integer', '500000', 'Tokens one request may use across the turn and its helpers. <code>0</code> = unlimited.'],
  ['state.daily_token_budget', 'integer', 'null', 'Ignored. Kept so older configs still load; setting it logs a warning.'],
])}

${codeBlock(`[subagents]
task_token_budget = 500000   # per request; 0 = unlimited`, 'toml', 'config.toml')}

<p>You get a warning at 80% of the budget. A run that is still making progress can extend its budget up to 3 times, never past 2,000,000 tokens; otherwise the agent sums up and stops.</p>

<h2>Automation Budgets</h2>
<p>Scheduled work can have its own budgets, set with <code>manage_automations</code> <code>set_budget</code>: <code>budget_per_check</code> (tokens per run) and <code>budget_daily</code> (tokens per day). Daily counters reset every 24 hours. When a run has its own budget, the per-request budget doesn&rsquo;t apply on top of it.</p>

${callout('info', 'Capping Total Spend', 'AIDaemon does not enforce a global daily token cap. To cap total spend, set a limit at your provider. The app&rsquo;s Providers settings show what each account has used and has left where the provider reports it: a ChatGPT plan&rsquo;s rolling limits, an OpenRouter key&rsquo;s balance.')}

<h2>The /cost Command</h2>
<p>Send <code>/cost</code> in any chat (<code>!cost</code> in Slack) to view usage statistics. It is owner-only.</p>
${codeBlock(`Token usage (last 24h):
  Input:  12,450 tokens
  Output: 8,230 tokens

Token usage (last 7d):
  Input:  87,320 tokens
  Output: 52,180 tokens

Top models (7d):
  claude-sonnet-5-5: 98,400 tokens
  claude-haiku-5-5: 41,100 tokens`, 'text')}
<p>The top five models of the last 7 days are listed.</p>

<h2>Database Schema</h2>
${configTable([
  ['id', 'INTEGER PK', 'auto', 'Auto-incrementing primary key'],
  ['session_id', 'TEXT', '—', 'Which user/chat session made the call'],
  ['model', 'TEXT', '—', 'Which LLM model was used'],
  ['input_tokens', 'INTEGER', '—', 'Tokens sent to the model'],
  ['output_tokens', 'INTEGER', '—', 'Tokens generated by the model'],
  ['cached_input_tokens', 'INTEGER', 'null', 'Input tokens served from the provider&rsquo;s prompt cache'],
  ['cache_creation_input_tokens', 'INTEGER', 'null', 'Input tokens written to the prompt cache'],
  ['call_id', 'TEXT', 'null', 'The model call this record belongs to'],
  ['created_at', 'TEXT', 'now', 'UTC timestamp of the call'],
])}

<h2>What&rsquo;s Tracked</h2>
<ul>
  <li>Input tokens (context + user message) per model call, and how many came from the prompt cache</li>
  <li>Output tokens (model response) per model call</li>
  <li>Model name for per-model breakdowns</li>
  <li>Session ID for per-user tracking</li>
  <li>Timestamp for time-windowed queries (24h, 7d)</li>
</ul>
`
  },
  {
    slug: '/architecture',
    section: 'Architecture',
    title: 'How AIDaemon Works',
    description: 'How a message becomes a reply: channels, the turn engine on the aidaemon-core kernel, the hook chain, model failover, receipts and closeout.',
    content: () => `
<h1>How AIDaemon Works</h1>
<p class="lead">A message arrives on a channel, becomes a <em>turn</em>, runs on a small agent kernel until the work is done or a limit stops it, and the reply goes back where it came from. This page follows that path.</p>

<h2>The pieces</h2>
<table class="config-table">
<thead><tr><th>Piece</th><th>Code</th><th>What it does</th></tr></thead>
<tbody>
<tr><td><strong>Channels</strong></td><td><code>crates/aidaemon-channel-telegram</code>, <code>-slack</code>, <code>-discord</code>, <code>crates/aidaemon-client-gateway</code> (the app)</td><td>Receive messages, check who is allowed to talk, show status, approvals and replies</td></tr>
<tr><td><strong>Turn runner</strong></td><td><code>crates/aidaemon-channels</code></td><td>One queue per session: cancel words, deduplication, the inactivity watchdog, live status and reply delivery, the same on every platform</td></tr>
<tr><td><strong>Agent and turn engine</strong></td><td><code>crates/aidaemon-runtime</code> (<code>agent/</code>, <code>turn/</code>, <code>engine/</code>)</td><td>Prepares a turn, runs it on the kernel, judges whether it is done</td></tr>
<tr><td><strong>Kernel</strong></td><td><code>crates/aidaemon-core</code></td><td>The loop itself: model call, tool calls, hooks, receipts, limits, stuck detection, interrupt and resume</td></tr>
<tr><td><strong>Providers</strong></td><td><code>crates/aidaemon-providers</code></td><td>OpenAI-compatible, Anthropic, Gemini and ChatGPT-subscription backends, model routing</td></tr>
<tr><td><strong>Tools</strong></td><td><code>src/tools</code>, <code>crates/aidaemon-tools</code> and others</td><td>What the model can call; each declares its effects and how far to trust its output</td></tr>
<tr><td><strong>Event store</strong></td><td><code>crates/aidaemon-events</code></td><td>Append-only history of every turn, and the run ledger built from it (see <a href="/event-sourcing">Event Sourcing</a>)</td></tr>
<tr><td><strong>Work</strong></td><td><code>crates/aidaemon-work</code></td><td>Goals, tasks, schedules, automations, checklists, health probes</td></tr>
<tr><td><strong>Memory</strong></td><td><code>crates/aidaemon-memory</code></td><td>Facts, episodes, procedures, people, project notes</td></tr>
<tr><td><strong>Heartbeat</strong></td><td><code>crates/aidaemon-runtime</code> (<code>heartbeat</code>)</td><td>Runs the background jobs: scheduled goals, memory learning, retention, cleanup</td></tr>
</tbody>
</table>

<h2>From message to reply</h2>
<ol>
  <li><strong>Receive.</strong> The channel authorizes the sender and tags the message with their role (owner, guest or public) and the channel's visibility (private chat, internal or public).</li>
  <li><strong>Queue.</strong> The turn runner queues it behind any turn already running in that session and shows a working indicator.</li>
  <li><strong>Prepare the turn.</strong>
    <ul>
      <li>The user message is saved as an event; its id is the turn id.</li>
      <li>A task starts.</li>
      <li>AIDaemon works out what this turn may do from explicit facts only: the sender's role, the channel, the session mode (for example <code>/readonly</code>), config and any workspace grant. It then offers only the tools that this allows.</li>
      <li>It picks the model.</li>
      <li>It builds the system prompt: identity and persona, matching skills, known facts, project instructions (<code>AGENTS.md</code> / <code>CLAUDE.md</code>) and what the session is doing right now.</li>
    </ul>
  </li>
  <li><strong>Run on the kernel.</strong> The kernel calls the model. If the model asks for tools, it runs them and calls the model again. If it doesn't, the kernel asks the stop hooks whether the answer can stand.</li>
  <li><strong>Close out.</strong> The run ledger checks the turn's receipts against what the request needed, and checks the reply's shape. The task ends as <code>succeeded</code>, <code>partial</code> or <code>failed</code>.</li>
  <li><strong>Deliver.</strong> The reply goes back to the channel and its delivery is recorded. Learning from the turn happens later, in the background.</li>
</ol>

<h2>The kernel loop</h2>
<p>Each pass builds the request, calls the model and runs the tool calls it asked for. Read-only calls run side by side; calls that change something run one at a time. Every call ends with a <strong>receipt</strong>: <code>succeeded</code>, <code>failed</code>, <code>denied</code>, <code>timed_out</code>, <code>cancelled</code>, <code>skipped</code>, <code>unknown_tool</code>, <code>invalid_arguments</code>, <code>indeterminate</code> (the process stopped mid-call) or <code>answered</code> (a hook answered for the tool). Receipts, not the model's words, are what count as work done.</p>
<p>For the owner's own turns, only core tools are sent with every model call. The rest are listed by name and loaded when the model asks for them with <code>load_tools</code>.</p>

<h2>One hook chain judges every tool call</h2>
<p>Every safeguard is a kernel hook that judges a call's declared effects. Tools never ask the owner or refuse on policy themselves. The order is fixed:</p>
<ol>
  <li>Canonical form of the call (so every later hook judges the call that will actually run)</li>
  <li>Authority: is this tool, path and access level allowed for this turn?</li>
  <li>Same-tool streak guard, run-ledger stop, token budget, stuck notice</li>
  <li>Memory hooks</li>
  <li>Protected paths, network guard, outbound secret scan</li>
  <li>Untrusted content: after the turn has read something the owner did not write, calls that send data out go through a separate check</li>
  <li>Owner approval (last, so the owner is only asked about calls everything else allows)</li>
  <li>Dispatch, and coordination with the other agents working on the same request</li>
</ol>

<h2>Limits</h2>
<p>Work is bounded by progress and cost, never by how long it takes.</p>
<table class="config-table">
<thead><tr><th>Limit</th><th>Default</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Model turns per run</td><td>150</td><td>A backstop; the kernel's hard cap is 1,000</td></tr>
<tr><td>Token budget per request</td><td>500,000</td><td><code>[subagents] task_token_budget</code>, shared by the request and every sub-agent it starts. While work keeps succeeding it grows on its own up to 3 times, never past 2,000,000; after that the owner decides. <code>0</code> turns it off</td></tr>
<tr><td>Same tool in a row</td><td>8</td><td>16 for general-purpose tools, 40 for step-by-step tools such as computer use</td></tr>
<tr><td>Stuck detection</td><td>3 repeats</td><td>The same call with the same result 3 times, the same tool failing 3 times, or A/B/A/B ping-pong over 6 calls. The model gets a nudge; after 2 nudges the run stops</td></tr>
<tr><td>Inactivity</td><td>300 s</td><td><code>[daemon.watchdog]</code>: a turn that stops making progress is cancelled. Each model call has its own 300 s timeout</td></tr>
</tbody>
</table>

<h2>Choosing the model and recovering from errors</h2>
<p>A conversation's pinned model wins, then a daemon-wide <code>/model</code>. A sub-agent keeps the model it was spawned with. Otherwise the turn uses the primary model; the router picks a tier only for models not trusted to work autonomously.</p>
<p>Each model call runs a failover chain: the chosen model, then the router's other models, then each configured failover provider's models.</p>
<table class="config-table">
<thead><tr><th>Error</th><th>What happens</th></tr></thead>
<tbody>
<tr><td><strong>Rate limit, timeout, network, server error</strong></td><td>Retries with backoff (honoring <code>retry_after</code>), then the next model</td></tr>
<tr><td><strong>Bad request</strong></td><td>Retry once without media, once with default options, then the next model</td></tr>
<tr><td><strong>Billing</strong></td><td>Retry once with a smaller output cap, then skip that model for 10 minutes</td></tr>
<tr><td><strong>Auth or used-up quota</strong></td><td>Move to the next provider; the quota and its reset time are what gets reported if everything fails</td></tr>
<tr><td><strong>Model not found, unknown error</strong></td><td>Next model</td></tr>
<tr><td><strong>Context too long</strong></td><td>Stop the chain; the turn compacts its history and calls again</td></tr>
</tbody>
</table>

${callout('info', 'Last Known Good', 'After every successful model call, the current config is copied to <code>config.toml.lastgood</code>. If <code>config.toml</code> later fails to load, AIDaemon tries <code>.lastgood</code>, then <code>.bak</code>, <code>.bak.1</code> and <code>.bak.2</code>.')}

<h2>When is a turn done?</h2>
<p><strong>Evidence beats contract.</strong></p>
<ul>
  <li>Before it changes or sends anything, the model declares what the request needs with <code>track_requirements</code> (see <a href="/plans">Plans &amp; Checklists</a>).</li>
  <li>Each item is closed only by a matching receipt. While an item is open and some allowed tool could still do it, the run ledger may send the model back for more work, at most 2 extra passes.</li>
  <li>A run whose receipts all succeeded closes as <code>succeeded</code>, even when the plan could not describe the work.</li>
  <li>An item the model defers, skips or drops lets the run stop, but the task ends <code>partial</code>, never <code>succeeded</code>. The same goes for a model that reports <code>partial</code> or <code>blocked</code>, and for a request a policy refused.</li>
</ul>
<p>A few other checks can also ask for one more pass, each with its own budget:</p>
<ul>
  <li>The reply is empty, internal text or pasted tool output.</li>
  <li>The run changed code and ran no build or test.</li>
  <li>Several agents changed files and no one has checked the result.</li>
  <li>A GUI click was never verified.</li>
  <li>A mandate decision was not recorded.</li>
</ul>

<h2>Message ordering fixup</h2>
<p>Before each model call, the history is fixed up so every provider accepts it:</p>
<ol>
  <li>Merge consecutive same-role messages.</li>
  <li>Drop tool results with no matching tool call, and tool calls with no result.</li>
  <li>Merge again.</li>
  <li>Make sure the history starts with a user or system message.</li>
</ol>
<p>A run that outgrows the model's context window is compacted.</p>

<h2>Sessions</h2>
<table class="config-table">
<thead><tr><th>Source</th><th>Session id</th></tr></thead>
<tbody>
<tr><td>Telegram</td><td><code>{bot}:{chat_id}</code></td></tr>
<tr><td>Slack</td><td><code>slack:{channel_id}</code> or <code>slack:{channel_id}:{thread_ts}</code></td></tr>
<tr><td>Discord</td><td><code>discord:ch:{channel_id}</code> or <code>discord:dm:{user_id}</code>, prefixed with <code>{bot}:</code> for a named bot</td></tr>
<tr><td>Email trigger</td><td><code>email_trigger</code></td></tr>
<tr><td>Sub-agent</td><td>Derived from the parent session</td></tr>
</tbody>
</table>
<p>Trust does not come from the session id. It comes from the sender's role, the channel's visibility and what the turn has read: content the owner did not write (web pages, trigger input, other people's messages, MCP results) marks the turn as untrusted.</p>

<h2>Restarts</h2>
<p>The kernel checkpoints each run in the same database (<code>run_events</code>, <code>run_states</code>). If AIDaemon stops in the middle of a chat turn, that turn gets one continuation after the restart. It is told which calls were running and may or may not have taken effect, and none of them is run again. Background sub-agents do not survive a restart; their chats are told.</p>
`
  },
  {
    slug: '/architecture/state',
    section: 'Architecture',
    title: 'Storage & State',
    description: 'One SQLite database, encrypted by default: which crate owns which tables, the working-memory cache, long-term memory, retention and backups.',
    content: () => `
<h1>Storage &amp; State</h1>
<p class="lead">Everything AIDaemon keeps is in one SQLite file, encrypted at rest by default. Each domain crate owns its own tables in that file.</p>

<h2>The database</h2>
<ul>
  <li><strong>File:</strong> <code>[state] db_path</code> (default <code>aidaemon.db</code>).</li>
  <li><strong>Encryption:</strong> SQLCipher, built in by default. If no key exists, one is generated, and an existing plaintext database is migrated automatically; plaintext copies left by the migration are deleted once the encrypted database verifies. Where a system keychain is available, the key moves into it after the database opens. <code>AIDAEMON_ALLOW_PLAINTEXT_DB=1</code> is an emergency bypass.</li>
  <li><strong>Mode:</strong> WAL journal and a pool of 10 connections sharing one page cache (<code>[state] sqlite_cache_mib</code>, default 64).</li>
  <li><strong>Backups on upgrade:</strong> when a new version starts on an existing database, it first writes a consistent copy to <code>backups/</code> next to it and keeps the newest <code>[state] upgrade_backups</code> (default 2; <code>0</code> turns this off).</li>
</ul>

<h2>Who owns which tables</h2>
<table class="config-table">
<thead><tr><th>Area</th><th>Main tables</th><th>Owner</th></tr></thead>
<tbody>
<tr><td>Conversation and task history</td><td><code>events</code>, <code>task_lifecycle</code>, <code>session_context_boundaries</code>, <code>history_message_index</code> / <code>history_message_fts</code> (search)</td><td><code>aidaemon-events</code>, <code>aidaemon-runtime</code></td></tr>
<tr><td>Kernel run checkpoints</td><td><code>run_events</code>, <code>run_states</code></td><td><code>aidaemon-store-sqlite</code></td></tr>
<tr><td>Goals, tasks, schedules, mandates, checklists</td><td><code>goals</code>, <code>tasks</code>, <code>goal_schedules</code>, <code>goal_runs</code>, <code>mandates</code>, <code>task_plans</code>, <code>notification_queue</code></td><td><code>aidaemon-work</code></td></tr>
<tr><td>Long-term memory</td><td><code>facts</code>, <code>episodes</code>, <code>procedures</code>, <code>error_solutions</code>, <code>people</code>, <code>person_facts</code>, <code>memory_*</code></td><td><code>aidaemon-memory</code></td></tr>
<tr><td>Health probes</td><td><code>health_probes</code>, <code>probe_results</code>, <code>probe_alerts</code></td><td><code>aidaemon-work</code> (only with <code>[health] enabled</code>)</td></tr>
<tr><td>Terminal approvals</td><td><code>terminal_backend_allowed_prefixes</code>, <code>terminal_capability_grants</code></td><td><code>aidaemon-runtime</code></td></tr>
<tr><td>Token use</td><td><code>token_usage</code>, <code>token_usage_daily</code></td><td><code>aidaemon-runtime</code></td></tr>
<tr><td>Runtime config</td><td><code>settings</code>, <code>dynamic_bots</code>, <code>dynamic_mcp_servers</code>, <code>dynamic_skills</code>, <code>oauth_connections</code></td><td><code>aidaemon-runtime</code></td></tr>
<tr><td>App clients</td><td><code>client_events</code>, <code>client_devices</code>, <code>client_pairing</code></td><td><code>aidaemon-store-sqlite</code></td></tr>
</tbody>
</table>
<p>Older databases are upgraded at startup: the old <code>messages</code> table moves into <code>events</code>, and the old <code>scheduled_tasks</code> table moves into goals and goal schedules. Both old tables are then dropped.</p>

<h2>Conversation history</h2>
<p>The <code>events</code> table is the one record of a conversation (see <a href="/event-sourcing">Event Sourcing</a>). Each session's recent messages are also cached in memory, capped at <code>[state] working_memory_cap</code> (default 50) and refilled from events after a restart. <code>/clear</code> records a boundary so later turns start fresh without deleting anything; <code>/wipe</code> really deletes the session's history.</p>

<h2>Long-term memory</h2>
<p>With the default <code>[memory] backend = "daemon"</code>, memory lives in the same database:</p>
<ul>
  <li>Facts, with older versions superseded rather than overwritten.</li>
  <li>Episodes summarizing past sessions.</li>
  <li>Procedures and error solutions learned from finished work.</li>
  <li>People.</li>
</ul>
<p>Recall ranks by meaning, words, freshness, confidence and source. The most recent facts, up to <code>[state] max_facts</code> (default 20), go into the system prompt. Embeddings are computed locally with fastembed (<code>[memory] embedding_model</code>, default <code>AllMiniLML6V2Q</code>); changing the model re-embeds memory in the background. Notes from conversations placed in a project are kept as files under <code>~/.aidaemon/projects</code>, apart from personal memory. Background memory jobs run every <code>[state] consolidation_interval_hours</code> (default 6). See <a href="/tools/memory">Memory</a>.</p>

<h2>Retention</h2>
<p>A daily job removes old rows under <code>[state.retention]</code>. Each value is in days; <code>0</code> keeps rows forever. Only history that memory has already learned from is ever deleted.</p>
${configTable([
  ['messages_days', 'integer', '90', 'Conversation events (task start/end, user and assistant messages)'],
  ['diagnostic_events_days', 'integer', '7', 'Tool, model-call and other diagnostic events'],
  ['superseded_facts_days', 'integer', '90', 'Old versions of facts'],
  ['token_usage_aggregate_days', 'integer', '30', 'Raw token rows, rolled into daily totals first'],
  ['episodes_days', 'integer', '365', 'Episodes never recalled'],
  ['behavior_patterns_days', 'integer', '90', 'Patterns at the confidence floor'],
  ['goals_days', 'integer', '180', 'Completed or abandoned goals'],
  ['procedures_days', 'integer', '180', 'Procedures that never succeeded'],
  ['error_solutions_days', 'integer', '90', 'Error solutions that did more harm than good'],
])}
`
  },
  {
    slug: '/service-install',
    section: 'Service',
    title: 'Run as a Service',
    description: 'Run AIDaemon at login with aidaemon service install (launchd, systemd user unit, Windows logon task), or as a system-wide service.',
    content: () => `
<h1>Service Installation</h1>
<p class="lead">Keep AIDaemon running in the background, starting at login.</p>

<h2>For this user (recommended)</h2>
${codeBlock(`aidaemon service install      # this user, at login, from ~/.aidaemon (--dir to change); starts it now
aidaemon service uninstall`, 'bash')}
<p>No administrator rights needed. This is what the app's <strong>Run it here</strong> does on first run: a launchd agent on macOS, a systemd user unit on Linux (lingering is turned on so it outlives your login session), and a logon task on Windows. The macOS app download runs the daemon from inside <code>AIDaemon.app</code> instead.</p>

<h2>System-wide (legacy)</h2>
${codeBlock(`./aidaemon install-service`, 'bash')}

<p><code>install-service</code> still writes the system-wide unit on Linux (needs sudo; the unit runs as the sudo user) or the launch agent on macOS, and prints the commands to start it; it starts nothing itself. On Windows it is not available: use <code>aidaemon service install</code>. It auto-detects the platform:</p>

<h2>Linux (systemd)</h2>
<p>Creates <code>/etc/systemd/system/aidaemon.service</code>:</p>
${codeBlock(`[Unit]
Description=aidaemon - AI personal daemon
After=network.target

[Service]
Type=simple
ExecStart=/full/path/to/aidaemon
WorkingDirectory=/path/to/config/dir
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target`, 'ini', 'aidaemon.service')}

<p>It prints the commands to enable and start it; run them yourself:</p>
${codeBlock(`sudo systemctl daemon-reload
sudo systemctl enable --now aidaemon`, 'bash')}

<h2>macOS (launchd)</h2>
<p>Copies the binary into a signed <code>~/Applications/aidaemon.app</code> (so macOS permission grants survive rebuilds; the app download uses its own signed helper instead) and creates <code>$HOME/Library/LaunchAgents/ai.aidaemon.plist</code>:</p>
${codeBlock(`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>ai.aidaemon</string>
    <key>ProgramArguments</key>
    <array>
        <string>/Users/you/Applications/aidaemon.app/Contents/MacOS/aidaemon</string>
    </array>
    <key>WorkingDirectory</key>
    <string>/path/to/config/dir</string>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
    <key>StandardOutPath</key>
    <string>/dev/null</string>
    <key>StandardErrorPath</key>
    <string>/Users/you/Library/Logs/aidaemon/stderr.log</string>
</dict>
</plist>`, 'xml', 'ai.aidaemon.plist')}

<p>Then load it, and grant Accessibility and Screen Recording to aidaemon if you use computer use:</p>
${codeBlock(`launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/ai.aidaemon.plist`, 'bash')}

${callout('info', 'macOS sleep', 'On macOS the daemon keeps the Mac from idle-sleeping while it runs (it starts <code>caffeinate -i</code> for itself). Do not wrap the binary in <code>caffeinate</code> in the plist: that breaks the permission grants computer use needs.')}

<h2>Logs</h2>
<p>A daemon running in the background writes a size-rotated, owner-only log to <code>~/Library/Logs/aidaemon/stdout.log</code> on macOS and <code>~/.local/state/aidaemon/stdout.log</code> elsewhere (under <code>$XDG_STATE_HOME</code> when set). Set <code>AIDAEMON_LOG_DIR</code> to change the folder. On Linux, <code>journalctl --user -u aidaemon</code> shows why the service stopped.</p>

<h2>Health Check</h2>
<p>Once running as a service, verify with:</p>
${codeBlock(`curl http://127.0.0.1:8080/health
# {"status": "ok", "components": {"database": {...}, "provider": {...}}}`, 'bash')}

<p>The health endpoint is served on <code>[daemon] health_bind</code>:<code>health_port</code> (default <code>127.0.0.1:8080</code>). It answers <code>200</code> with <code>"ok"</code>, or <code>503</code> with <code>"degraded"</code> when the database does not answer or the model provider is unavailable. See <a href="/health-monitoring">Health Monitoring</a> for the full response.</p>

<h2>After a restart</h2>
<p>A background job a restart cut off is started once more in its chat, told to check what the stopped run did and continue; a job that was in the middle of an outside call, or was cut off again, is only reported.</p>
`
  },
  {
    slug: '/event-sourcing',
    section: 'Event Sourcing',
    title: 'Event System',
    description: 'The append-only events table: what AIDaemon records, the run ledger built from it, and how learning and retention use it.',
    content: () => `
<h1>Event Sourcing</h1>
<p class="lead">Every turn is recorded as an append-only sequence of events in the <code>events</code> table. The conversation history, the task's outcome and the ledger that judges whether work was done are all read from these events.</p>

<h2>What is recorded</h2>
<table class="config-table">
<thead><tr><th>Group</th><th>Event types</th></tr></thead>
<tbody>
<tr><td><strong>Conversation</strong></td><td><code>user_message</code>, <code>assistant_response</code>, <code>response_delivery</code> (the reply's progress through the channel)</td></tr>
<tr><td><strong>Tasks</strong></td><td><code>task_start</code>, <code>task_end</code> (status and outcome)</td></tr>
<tr><td><strong>Tools</strong></td><td><code>tool_call</code>, <code>tool_result</code></td></tr>
<tr><td><strong>Model calls</strong></td><td><code>llm_call</code> (latency and token telemetry)</td></tr>
<tr><td><strong>Completion</strong></td><td><code>task_contract_compiled</code>, <code>executor_expectations_declared</code> (the model's checklist), <code>background_continuation_linked</code></td></tr>
<tr><td><strong>Policy and diagnostics</strong></td><td><code>policy_decision</code>, <code>decision_point</code>, <code>policy_metrics_snapshot</code>, <code>memory_policy_compiled</code>, <code>user_constraint_violation</code>, <code>thinking_start</code>, <code>error</code></td></tr>
<tr><td><strong>Waiting on a person</strong></td><td><code>interaction_requested</code>, <code>interaction_resolved</code>, <code>approval_requested</code>, <code>approval_granted</code>, <code>approval_denied</code></td></tr>
<tr><td><strong>Resources</strong></td><td><code>resource_registered</code>, <code>resource_invalidated</code></td></tr>
<tr><td><strong>File checkpoints</strong></td><td><code>checkpoint_created</code>, <code>checkpoint_finalized</code>, <code>checkpoint_skipped</code>, <code>rollback_started</code>, <code>rollback_completed</code>, <code>rollback_failed</code></td></tr>
<tr><td><strong>Sub-agents</strong></td><td><code>sub_agent_spawn</code>, <code>sub_agent_complete</code></td></tr>
<tr><td><strong>Sessions</strong></td><td><code>session_start</code>, <code>session_end</code></td></tr>
</tbody>
</table>

<h2>Event structure</h2>
${codeBlock(`CREATE TABLE events (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id      TEXT NOT NULL,
    event_type      TEXT NOT NULL,  -- snake_case, e.g. "tool_result"
    data            TEXT NOT NULL,  -- JSON payload for that type
    created_at      TEXT NOT NULL,
    consolidated_at TEXT,           -- set once learning has used it
    task_id         TEXT,           -- the request this event belongs to
    tool_name       TEXT,           -- for tool events
    turn_id         TEXT            -- id of the user message that opened the turn
)`, 'sql')}

<h2>What is built from events</h2>
<ul>
  <li><strong>Conversation history.</strong> The messages a model sees are read from events, grouped by turn. A full-text index (<code>history_message_fts</code>) lets the agent search past conversations; an hourly job repairs it.</li>
  <li><strong>Task lifecycle.</strong> <code>task_lifecycle</code> keeps one row per task (running or terminal) and is updated in the same write as the event. That way a task can only end once, even when a watchdog, a cancel and the normal close race each other. A job every minute closes tasks that started and never ended.</li>
  <li><strong>The run ledger.</strong> The run aggregate is rebuilt from a task's events: its obligations, its receipts and its verdict (<code>succeeded</code>, succeeded by evidence, closed by a policy refusal, <code>failed</code> or pending). Rebuilding it from the same events always gives the same answer.</li>
  <li><strong>Session context.</strong> A summary of what the session is doing (running task, recent tools, errors, approvals, sub-agents) goes into the system prompt.</li>
</ul>
<p>The kernel also keeps its own per-run journal (<code>run_events</code>, <code>run_states</code>) so an interrupted run can be settled after a restart.</p>

<h2>Learning from events</h2>
<p>Every <code>[state] consolidation_interval_hours</code> (default 6), the memory jobs learn from finished sessions' events: procedures from tool sequences that worked, error solutions, expertise and failure patterns. A daily pass does the same for any session with unlearned events older than 7 days. Sessions that are isolated, or tasks whose policy forbids automatic memory, are marked as handled without being learned from. Either way the events get a <code>consolidated_at</code> time, which makes them eligible for retention.</p>

<h2>Retention</h2>
<p>Only the daily retention job deletes events, and only events already marked <code>consolidated_at</code>. Conversation events (task start/end, user and assistant messages) are kept 90 days (<code>[state.retention] messages_days</code>). Tool, model-call and diagnostic events are kept 7 days (<code>diagnostic_events_days</code>). <code>0</code> keeps them forever. <code>/wipe</code> deletes a session's events immediately.</p>

${callout('info', 'Append-only', 'Events are never rewritten except for <code>consolidated_at</code> and annotations added to a user message. Retention and <code>/wipe</code> are the only deletions.')}
`
  },
  {
    slug: '/plans',
    section: 'Plans',
    title: 'Plans & Checklists',
    description: 'How AIDaemon declares what a request needs with track_requirements, how receipts close each item, and how the checklist decides whether a task succeeded.',
    content: () => `
<h1>Plans &amp; Checklists</h1>
<p class="lead">Before it changes or sends anything, the agent writes down what the request needs as a checklist. Each item is ticked only by the result of a real tool call, and the checklist decides whether the request counts as done.</p>

<h2>The checklist tool</h2>
<p>The model calls <code>track_requirements</code> before its first operation whenever a request:</p>
<ul>
  <li>changes a file, a remote system, a deployment, a schedule or a setting, or</li>
  <li>sends or publishes something.</li>
</ul>
<p>A request with several operations or targets gets one item for each. Every call passes the full list, which replaces the previous one. If you change or cancel part of the work mid-run, the agent passes a revised list.</p>
<table class="config-table">
<thead><tr><th>Item field</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td><code>text</code></td><td>The requirement, written for you to read (for example, naming the folder it creates)</td></tr>
<tr><td><code>status</code></td><td><code>pending</code>, <code>in_progress</code>, <code>completed</code>, <code>skipped</code>, <code>failed</code>, <code>deferred</code> or <code>background</code> (a background job will finish it)</td></tr>
<tr><td><code>depends_on</code></td><td>Indices of items that must come first</td></tr>
<tr><td><code>owner_units</code></td><td>Which numbered parts of your request this item carries out</td></tr>
<tr><td><code>mutation_effects</code></td><td>What kind of change proves it, such as <code>local_workspace_write</code>, <code>repository_write</code>, <code>remote_deploy</code> or <code>external_delivery</code></td></tr>
<tr><td><code>requires_observation</code></td><td>A read or verification proves it</td></tr>
<tr><td><code>targets</code></td><td>The exact paths, URLs or resource ids involved</td></tr>
</tbody>
</table>
<p>The call can also carry the model's verdict, <code>outcome</code>: <code>done</code>, <code>partial</code>, <code>blocked</code>, <code>needs_owner</code> (the work waits on your answer) or <code>nothing_new</code> (a scheduled run found nothing changed). With <code>partial</code> or <code>blocked</code>, <code>short_of</code> can say which machine resource ran out (disk space, Docker disk space or memory).</p>

<h2>How items are closed</h2>
<ul>
  <li>An item with effects, targets or an observation is closed by the receipt of the tool call that did it, never by the model ticking it.</li>
  <li>Only items with none of those are marked <code>completed</code> by hand.</li>
  <li>While a reachable item is open, the run may be sent back for more work.</li>
  <li>An item marked <code>skipped</code>, <code>failed</code> or <code>deferred</code>, or dropped from the list, lets the run stop, but it is reported as not done. The task then ends <code>partial</code>, never <code>succeeded</code>.</li>
  <li>A model verdict of <code>partial</code> or <code>blocked</code> caps the task at <code>partial</code>. Receipts can downgrade a claimed <code>done</code>; nothing upgrades the other two.</li>
</ul>
<p>Editing the checklist never turns work that did not happen into work that did.</p>

<h2>Where it shows and where it is kept</h2>
<ul>
  <li><strong>Status card.</strong> The checklist appears on the live status card in your chat and in the app, including background items that are still running.</li>
  <li><strong>Storage.</strong> It is saved in the <code>task_plans</code> table, so a task's checklist survives a restart.</li>
  <li><strong>Learning.</strong> Finished checklists from the last day feed memory's procedure learning.</li>
</ul>

<h2>Goals, schedules and automations</h2>
<p>Longer-lived work (goals with tasks, scheduled runs, mandates that watch an objective) lives in <code>aidaemon-work</code>. See <a href="/scheduler">Scheduled Tasks</a> and <a href="/tools/sub-agents">Sub-agents</a>.</p>
`
  },
  {
    slug: '/health-monitoring',
    section: 'Health Monitoring',
    title: 'Health Monitoring',
    description: 'AIDaemon\'s /health endpoint, its watchdogs, and HTTP, TCP, command and file probes for your services with down, recovery and latency alerts.',
    content: () => `
<h1>Health Monitoring</h1>
<p class="lead">AIDaemon reports its own health on a local endpoint, and can watch your services with health probes that alert you when they break.</p>

<h2>AIDaemon's own health</h2>
${codeBlock(`curl http://127.0.0.1:8080/health`, 'bash')}
${codeBlock(`{
  "status": "ok",
  "components": {
    "database": { "status": "ready" },
    "provider": {
      "status": "ready",
      "last_call_at": "2026-11-19T15:02:11Z",
      "consecutive_failures": 0,
      "failure_kind": null,
      "provider_status": null
    }
  }
}`, 'json')}
<ul>
  <li><strong>Response codes:</strong> <code>200</code> with <code>"ok"</code> when the database answers and the model provider is not unavailable; otherwise <code>503</code> with <code>"degraded"</code>.</li>
  <li><strong>No model call:</strong> provider status is read from recent model calls, not from a new request. <code>provider.status</code> is <code>ready</code>, <code>recovering</code> (the last call failed), <code>stale</code> (no call in 15 minutes), <code>unknown</code> (no calls yet) or <code>unavailable</code>.</li>
  <li><strong>When it counts as unavailable:</strong> the latest call within 15 minutes failed on auth, billing or a used-up quota, or 3 or more calls in a row failed.</li>
  <li><strong>Address:</strong> served on <code>[daemon] health_bind</code>:<code>health_port</code> (default <code>127.0.0.1:8080</code>). With <code>[daemon] dashboard_enabled</code> (the default) the same server also handles OAuth callbacks.</li>
</ul>

<h2>Watchdogs</h2>
${configTable([
  ['stale_threshold_secs', 'integer', '300', 'A turn whose loop stops ticking this long is cancelled as hung'],
  ['task_inactivity_timeout_secs', 'integer', '300', 'A task with no tool or model activity this long is treated as hung'],
  ['llm_call_timeout_secs', 'integer', '300', 'Timeout for one model call'],
  ['background_stall_secs', 'integer', '120', 'A background command making no progress (CPU, I/O, output) this long may be stopped'],
  ['background_max_runtime_secs', 'integer', '0', 'Optional cap on a background command; 0 means none'],
])}
<p>These live under <code>[daemon.watchdog]</code>. Nothing is limited by elapsed time alone; work that keeps making progress keeps running.</p>

<h2>Service probes</h2>
<p>Probes are off by default. Turn them on with <code>[health] enabled = true</code>.</p>
<table class="config-table">
<thead><tr><th>Type</th><th>Target</th><th>Healthy when</th></tr></thead>
<tbody>
<tr><td><code>http</code></td><td>URL</td><td>Status matches <code>expected_status</code> (default 200) and the body contains <code>expected_body</code> if set; latency is recorded</td></tr>
<tr><td><code>port</code></td><td><code>host:port</code></td><td>A TCP connection opens</td></tr>
<tr><td><code>command</code></td><td>Shell command (run with <code>sh -c</code>)</td><td>Exit code matches <code>expected_exit_code</code> (default 0)</td></tr>
<tr><td><code>file</code></td><td>File path</td><td>The file exists and is newer than <code>max_age_secs</code> if set</td></tr>
</tbody>
</table>

<h2>Configuration</h2>
${codeBlock(`[health]
enabled = true
tick_interval_secs = 30
result_retention_days = 7

[[health.probes]]
name = "API Server"
type = "http"
target = "https://api.example.com/health"
schedule = "every 5m"
consecutive_failures_alert = 3
latency_threshold_ms = 2000
config = { expected_status = 200, timeout_secs = 10 }

[[health.probes]]
name = "Database"
type = "port"
target = "localhost:5432"
schedule = "every 1m"`, 'toml', 'config.toml')}
<p><code>schedule</code> takes the same forms as scheduled tasks (<code>every 5m</code>, <code>daily at 9am</code>, or a 5-field cron). Probes from config are kept in sync by name: remove one from the file and it is removed from the database.</p>

<h3>Probe options (<code>config</code>)</h3>
${configTable([
  ['timeout_secs', 'integer', '10', 'Timeout in seconds'],
  ['expected_status', 'integer', '200', 'HTTP: expected status code'],
  ['expected_body', 'string', 'null', 'HTTP: text the body must contain'],
  ['method', 'string', '"GET"', 'HTTP: method'],
  ['headers', 'table', '{}', 'HTTP: extra headers'],
  ['expected_exit_code', 'integer', '0', 'Command: expected exit code'],
  ['max_age_secs', 'integer', 'null', 'File: maximum age'],
])}

<h2>Alerts</h2>
<ul>
  <li><strong>Down:</strong> after <code>consecutive_failures_alert</code> failures in a row (default 3).</li>
  <li><strong>Recovered:</strong> when a probe that was down passes again.</li>
  <li><strong>Slow:</strong> when latency is over <code>latency_threshold_ms</code>, at most once every 5 minutes.</li>
</ul>
<p>Alerts go to <code>alert_session_ids</code>, or to your own chats when it is empty. A Telegram session id looks like <code>mybot:123456789</code>.</p>

<h2>Background tasks</h2>
<ul>
  <li><strong>Tick loop:</strong> every <code>tick_interval_secs</code> (default 30), runs the probes that are due.</li>
  <li><strong>Cleanup:</strong> daily at 3:40 AM UTC, removes results older than <code>result_retention_days</code>.</li>
</ul>

${callout('info', 'Probes at runtime', 'With probes on, the agent can create, list, run and check probes with the <code>health_probe</code> tool (actions <code>create</code>, <code>list</code>, <code>run_now</code>, <code>status</code>). Probes also show as automations in <code>manage_automations</code>, where they can be paused or cancelled, and in the app\'s System area with background jobs and queues.')}
`
  },
  {
    slug: '/updates',
    section: 'Updates',
    title: 'Self-Updater',
    description: 'Auto-update AIDaemon from GitHub releases. Three modes: enable (install automatically), check_only (ask first) and disable.',
    content: () => `
<h1>Self-Updater</h1>
<p class="lead">AIDaemon can check for new releases on GitHub and update itself automatically. It installs only releases signed with the project&rsquo;s release key.</p>

<h2>Recent Release Highlights</h2>
<ul>
  <li><strong>v0.30.3</strong> &mdash; Use your Mac while it is locked: a task that needs an app asks your phone, which approves with your fingerprint, face or PIN; several agents can use the Mac at once, each with its own pointer, in any app you name; much faster desktop and browser work, with several steps in one model call; split a job among hundreds of helpers; one approval question per call; long web pages read by section; no more cut-off long files or replies that hang after a network change</li>
  <li><strong>v0.30.2</strong> &mdash; The VR room: your conversations and agents on a headset at vr.aidaemon.ai, with voice, a whiteboard and approvals from the headset, paired by the code it shows; choose a project&rsquo;s folder from your phone or the web app; Meta Model API as a provider; faster restarts and first connects; long runs save much faster; fewer needless approval cards from coding agents</li>
  <li><strong>v0.30.1</strong> &mdash; Approval cards and server questions reach you in your private bot chats (Telegram, Slack, Discord) after a minute unanswered, or at once when no app is open; the first answer anywhere wins and the other copies say where it was answered; a Code conversation with its own worktree keeps AIDaemon's own edits there too; approval cards show the folder a command runs in; a step that ran and failed is reported as failed, not as not started</li>
  <li><strong>v0.30.0</strong> &mdash; Connect Google Workspace from Settings (Gmail, Drive, Calendar and more as remote MCP servers), and answer a server's questions and confirmations in the app or chat, once per conversation; pick several conversations in the sidebar to archive, move or delete them together (with Undo); see and install new versions from Settings; long tasks stay on track: the model sets how long a command may wait, old tool results are compacted instead of sent again, and near its budget it is told the extension it would get instead of to wrap up; approval cards wait for you instead of expiring</li>
  <li><strong>v0.29.1</strong> &mdash; Faster app: going back to a page or conversation shows it as you left it instead of rebuilding it, long lists (conversations, memories, a folder's files) load as you scroll, so Back from a project and the Memory page open at once, and less of the app recomputes on each update; a Claude Code run now ends after its final answer when its task and your note arrive together</li>
  <li><strong>v0.29.0</strong> &mdash; Switch a conversation's coding agent from the composer (the new one is told whose work it takes over), and pick each coding agent's thinking level in Settings; coding agents see what your other conversations in a project are doing before they merge, push or deploy; tidy duplicate memories from the app (Merge, Keep both, Confirm); automations no longer report finished work as needing attention or post twice, and a restart no longer fails them; the app is faster, set in Atkinson Hyperlegible Next</li>
  <li><strong>v0.28.0</strong> &mdash; Teams of coding agents: when a lead hands work to other agents, the exchange is one card with a lane per agent, a shared board, and questions to you answered in one press; post-quantum key exchange on every connection (TLS, remote access including the web app, the Telegram terminal and the Kindle bridge); coding agents survive a daemon restart; steadier terminals; one consistent set of controls across the app</li>
  <li><strong>v0.27.3</strong> &mdash; Code conversations can work in their own git worktree (merge it, check it out, update it, or start a new conversation from another's branch); Settings shows how much of each coding agent's plan is left, and work goes around an agent whose plan is spent; SubQ as a chat provider and decision backend; a Paste key in the phone terminal; the new AIDaemon brand</li>
  <li><strong>v0.27.2</strong> &mdash; Antigravity CLI takes work handed to it on its own sign-in anywhere, including background work, now that Google's terms allow it; the warning about Google's terms is gone</li>
  <li><strong>v0.27.1</strong> &mdash; SSH over remote access: plain <code>ssh</code> from a paired computer reaches the daemon's computer, or straight into your terminals, with no open port; a message to a running coding-agent lead reaches it at once; peer reports carry their full findings; a resumed Claude Code run records its own cost</li>
  <li><strong>v0.27.0</strong> &mdash; a model is optional (terminals and coding agents work with none); terminals from any device that survive a daemon restart on macOS and Linux; terminals on e-ink readers and pen mark up on an agent's answer; security: a pairing code shown on your own screen now asks you to confirm the device, a DNS-rebinding guard on the local listener, and limits on an e-ink reader's terminals</li>
  <li><strong>v0.26.1</strong> &mdash; security: the e-ink bridge's rate limits cover whole IPv6 blocks, and a ChatGPT sign-in left open ends after 15 minutes</li>
  <li><strong>v0.26.0</strong> &mdash; use AIDaemon from a Kindle (e-ink access through an end-to-end encrypted bridge); edit, archive and restore memories; remove paired devices; OpenCode as a coding agent; committed work in Changes; SQLite security update and more hardening</li>
  <li><strong>v0.25.1</strong> &mdash; delete conversations; a sent message shows at once; full history paging; queued messages and agent teams survive a restart; Sign in with ChatGPT</li>
  <li><strong>v0.25.0</strong> &mdash; coding agents hand each other files and pause when their plan runs out of usage, then continue; address one agent session from the composer; a clearer run view; Antigravity CLI with a Gemini API key; more security hardening</li>
  <li><strong>v0.24.0</strong> &mdash; security: project instructions from outside your trusted folders, and git config in a repository, can no longer steer the agent; file links expire after 24 hours; Allow buttons arm after a second</li>
  <li><strong>v0.23.1</strong> &mdash; coding agents show their work live, take follow-ups in their own session, coordinate as peers and queue instead of failing; bots are claimed with a one-time code; self-update installs only signed releases; a full security audit closed</li>
  <li><strong>v0.22.1</strong> &mdash; reach the daemon from your phone with no tunnel (remote access over iroh); the iOS and Android app and the web app at app.aidaemon.ai; Pair a phone from the desktop app; a terminal per conversation; one permission level; background jobs resume after a restart</li>
  <li><strong>v0.21.0</strong> &mdash; Read aloud in the app, replies that stream as they are written, Anthropic's one-hour prompt cache kept across deferred tool loads, and fixes for Anthropic base URLs ending in <code>/v1</code> and for Gemini tool calls</li>
  <li><strong>v0.20.0</strong> &mdash; the AIDaemon app for desktop, web and terminal; macOS, Windows and ARM64 Linux downloads; first run from the app; live views of the agent's browser; coding agent permission modes; project files and project memory; model auto-upgrades; usage meters; schedules in any time zone</li>
  <li><strong>v0.12.9</strong> &mdash; memory fixes: scheduled runs no longer write their instructions into your memory, automated extractors cannot overwrite what you said, and paraphrased duplicates are folded</li>
</ul>

<h2>Update Modes</h2>
<table class="config-table">
<thead><tr><th>Mode</th><th>Behavior</th></tr></thead>
<tbody>
<tr><td><code>enable</code></td><td>Automatically download and apply updates, then restart</td></tr>
<tr><td><code>check_only</code> (default)</td><td>Notify and wait for approval before applying</td></tr>
<tr><td><code>disable</code></td><td>No update checks</td></tr>
</tbody>
</table>

<h2>Configuration</h2>
${codeBlock(`[updates]
mode = "check_only"
check_interval_hours = 24
check_at_utc_hour = 6
confirmation_timeout_mins = 60`, 'toml', 'config.toml')}

${configTable([
  ['mode', 'string', '"check_only"', 'Update mode: enable, check_only, or disable'],
  ['check_interval_hours', 'integer', '24', 'Hours between update checks'],
  ['check_at_utc_hour', 'integer', 'null', 'Specific UTC hour (0-23) for daily check'],
  ['confirmation_timeout_mins', 'integer', '60', 'Minutes to wait for user approval'],
])}

<h2>Update Process</h2>
<ol>
  <li><strong>Check</strong> &mdash; queries GitHub Releases API</li>
  <li><strong>Compare</strong> &mdash; semver comparison</li>
  <li><strong>Notify</strong> &mdash; sends release notes to channels</li>
  <li><strong>Approve</strong> (check_only) &mdash; approval request with timeout</li>
  <li><strong>Download</strong> &mdash; platform-specific archive</li>
  <li><strong>Verify</strong> &mdash; checks the archive&rsquo;s ed25519 signature against the project&rsquo;s release key (<code>scripts/release-signing-key.pub.pem</code>); an unsigned or mis-signed release is refused</li>
  <li><strong>Replace</strong> &mdash; overwrites current binary (never as root)</li>
  <li><strong>Restart</strong> &mdash; exits with code 75 to trigger service restart</li>
</ol>

<p>Check by hand with <code>aidaemon check-update</code>.</p>

<h2>Platform Support</h2>
<table class="config-table">
<thead><tr><th>Platform</th><th>Architecture</th></tr></thead>
<tbody>
<tr><td>Linux</td><td>x86_64, aarch64</td></tr>
<tr><td>macOS</td><td>x86_64, aarch64</td></tr>
<tr><td>Windows</td><td>No self-update: download the new zip</td></tr>
</tbody>
</table>

${callout('info', 'macOS app download', 'The daemon inside <code>AIDaemon.app</code> does not replace itself: it says when a new version is out, and you install the new <code>.dmg</code> from the <a href="https://github.com/davo20019/aidaemon/releases/latest">latest release</a> to update both.')}
${callout('warn', 'Homebrew Users', 'If installed via Homebrew, use <code>brew upgrade aidaemon</code> instead, or set <code>mode = "disable"</code>.')}
`
  },
  {
    slug: '/terminal/self-hosting',
    section: 'Terminal',
    title: 'Self-Hosting the Terminal Broker',
    description: 'Deploy your own terminal broker on Cloudflare Workers for full control over the relay infrastructure between Telegram and your local machine.',
    content: () => `
<h1>Self-Hosting the Terminal Broker</h1>
<p class="lead">The terminal feature lets you run CLI agents (Codex, Claude, Gemini, OpenCode) directly from Telegram. By default it uses the shared hosted broker at <code>terminal.aidaemon.ai</code>. Self-hosting gives you full control over the relay infrastructure.</p>

<h2>Architecture</h2>
<p>The terminal system has three components:</p>
<ul>
  <li><strong>AIDaemon daemon</strong> (Rust) &mdash; runs on your machine, spawns PTY sessions, bridges to the broker via WebSocket</li>
  <li><strong>Broker</strong> (Cloudflare Worker) &mdash; WebSocket relay between the Mini App and the daemon. Handles auth, rate limiting, and session management</li>
  <li><strong>Mini App</strong> (embedded in broker) &mdash; Telegram Mini App frontend with xterm.js terminal emulator</li>
</ul>

${codeBlock(`Telegram ──> Mini App (browser) <──WSS──> Broker (CF Worker) <──WSS──> aidaemon daemon ──> local PTY

                                        ┌───────────────────┐
  ┌──────────┐    ┌──────────────────┐   │  Cloudflare        │   ┌────────────────┐   ┌───────────┐
  │ Telegram │───>│ Mini App         │<─>│  Worker (Broker)   │<─>│ aidaemon       │──>│ local PTY │
  │          │    │ (xterm.js)       │   │  - auth            │   │ (terminal      │   │ (bash,    │
  │          │    │                  │   │  - rate limiting   │   │  bridge)       │   │  zsh...)  │
  └──────────┘    └──────────────────┘   │  - session mgmt   │   └────────────────┘   └───────────┘
                         WSS             └───────────────────┘          WSS`, 'text', 'architecture')}

${callout('info', 'End-to-End Encryption', 'The broker is a transparent relay &mdash; it never sees the actual terminal content. All terminal I/O is encrypted between the Mini App and your daemon.')}

<h2>Prerequisites</h2>
<ul>
  <li><strong>Cloudflare account</strong> &mdash; free tier is sufficient for personal use</li>
  <li><strong>A Telegram bot</strong> &mdash; created via <a href="https://t.me/BotFather" target="_blank" rel="noopener">@BotFather</a></li>
  <li><strong>AIDaemon installed and running</strong> &mdash; with the Telegram channel configured (<a href="/telegram">Telegram setup guide</a>)</li>
  <li><strong>Node.js 20+</strong> and <strong>npm</strong> &mdash; for the <a href="https://developers.cloudflare.com/workers/wrangler/" target="_blank" rel="noopener">wrangler CLI</a></li>
</ul>

<h2>Step 1 &mdash; Clone the Broker</h2>
<p>The broker is a standalone Cloudflare Worker project. Clone it and install dependencies:</p>
${codeBlock(`git clone https://github.com/davo20019/terminal.aidaemon.ai.git
cd terminal.aidaemon.ai
npm install`, 'bash')}

<h2>Step 2 &mdash; Configure Deployment</h2>
<p>Open <code>wrangler.toml</code> and choose how you want to deploy:</p>

<h3>Option A: workers.dev Subdomain (Simplest)</h3>
<p>If you don't have a custom domain, use Cloudflare's free <code>*.workers.dev</code> subdomain. Comment out or remove the <code>routes</code> block:</p>
${codeBlock(`name = "terminal-broker"
main = "src/worker.js"
compatibility_date = "2026-03-01"
workers_dev = true

# No routes block = uses your-name.workers.dev
# Your broker URL will be: https://terminal-broker.<your-subdomain>.workers.dev

[[durable_objects.bindings]]
name = "SESSION_STORE"
class_name = "UserSessionStore"

[[migrations]]
tag = "v1"
new_sqlite_classes = ["UserSessionStore"]`, 'toml', 'wrangler.toml (workers.dev)')}

<h3>Option B: Custom Domain</h3>
<p>If you have a domain on Cloudflare DNS, set up a route to it:</p>
${codeBlock(`name = "terminal-broker"
main = "src/worker.js"
compatibility_date = "2026-03-01"

routes = [
  { pattern = "terminal.example.com", zone_name = "example.com", custom_domain = true }
]

[[durable_objects.bindings]]
name = "SESSION_STORE"
class_name = "UserSessionStore"

[[migrations]]
tag = "v1"
new_sqlite_classes = ["UserSessionStore"]`, 'toml', 'wrangler.toml (custom domain)')}

${callout('info', 'Cloudflare DNS Required', 'Custom domains must be managed by Cloudflare DNS (orange-cloud proxied). If your domain is on another registrar, you can either transfer it or add it as a <a href="https://developers.cloudflare.com/dns/zone-setups/" target="_blank" rel="noopener">Cloudflare zone</a>.')}

<h2>Step 3 &mdash; Set Secrets</h2>
<p>The broker needs a few secrets to operate. Set them using the wrangler CLI:</p>

${codeBlock(`# Required: signs all authentication tokens
npx wrangler secret put SESSION_SIGNING_KEY
# paste output of: openssl rand -base64 32

# Required: validates Telegram user identity
npx wrangler secret put TELEGRAM_BOT_TOKEN
# paste your bot token from @BotFather

# Optional: protects admin API endpoints
npx wrangler secret put ADMIN_API_KEY
# paste a strong random string`, 'bash')}

${callout('danger', 'Protect Your Signing Key', 'The <code>SESSION_SIGNING_KEY</code> signs all authentication tokens. If it is compromised, an attacker could forge sessions. Generate a strong random value and store it securely. Rotate it immediately if you suspect a leak.')}

<p>Full list of available secrets:</p>
${configTable([
  ['SESSION_SIGNING_KEY', 'string', '&mdash;', 'Required. Signs auth tokens. Generate with <code>openssl rand -base64 32</code>'],
  ['TELEGRAM_BOT_TOKEN', 'string', '&mdash;', 'Required. Bot token from @BotFather. Must match the token in your AIDaemon config'],
  ['ADMIN_API_KEY', 'string', '&mdash;', 'Optional. Protects admin endpoints (user management, quota overrides)'],
  ['BILLING_WEBHOOK_SECRET', 'string', '&mdash;', 'Optional. HMAC secret for billing webhook signature verification'],
])}

<h2>Step 4 &mdash; Deploy</h2>
<p>Deploy the broker to Cloudflare Workers:</p>
${codeBlock(`npx wrangler deploy   # or: npm run deploy`, 'bash')}

<p>You should see output like this:</p>
${codeBlock(`Uploaded terminal-broker (3.45 sec)
Published terminal-broker (0.35 sec)
  https://terminal-broker.your-subdomain.workers.dev
Current Deployment ID: abc12345-...`, 'text', 'deploy output')}

${callout('info', 'Durable Object Migration', 'The first deploy automatically creates the Durable Object migration for <code>UserSessionStore</code>. No manual migration steps are needed.')}

<h2>Step 5 &mdash; Configure AIDaemon</h2>
<p>Point your AIDaemon daemon at your self-hosted broker. Update your <code>config.toml</code>:</p>

${codeBlock(`[terminal]
web_app_url = "https://terminal.example.com"
daemon_ws_url = "wss://terminal.example.com/v1/ws/daemon"`, 'toml', 'config.toml')}

<p>Or use environment variables:</p>
${codeBlock(`export AIDAEMON_TERMINAL_WEB_APP_URL="https://terminal.example.com"
export AIDAEMON_TERMINAL_BROKER_URL="wss://terminal.example.com/v1/ws/daemon"`, 'bash')}

<p>Other overrides the daemon reads: <code>AIDAEMON_TERMINAL_BRIDGE_ENABLED</code> (or <code>[terminal] bridge_enabled</code>, default true), <code>AIDAEMON_TERMINAL_DAEMON_TOKEN</code>, <code>AIDAEMON_TERMINAL_USER_ID</code>, <code>AIDAEMON_TERMINAL_DEVICE_ID</code> and <code>AIDAEMON_TERMINAL_SHELL</code>.</p>

<p>Restart AIDaemon after changing the configuration for the new values to take effect.</p>

<h2>Step 6 &mdash; Configure Telegram</h2>
<p>How you configure Telegram depends on how you launch the terminal:</p>

<h3>Via /terminal Command (Inline Buttons)</h3>
<p>If you use the <code>/terminal</code> command in your bot chat, the Mini App URL comes from <code>web_app_url</code> in your <code>config.toml</code>. No BotFather changes are needed &mdash; the inline button URL is set by AIDaemon automatically.</p>

<h3>Via Menu Button</h3>
<p>If you want the terminal accessible as a permanent menu button in your bot:</p>
<ol>
  <li>Open <a href="https://t.me/BotFather" target="_blank" rel="noopener">@BotFather</a> on Telegram</li>
  <li>Send <code>/mybots</code> and select your bot</li>
  <li>Go to <strong>Bot Settings</strong> &rarr; <strong>Menu Button</strong></li>
  <li>Set the URL to your broker (e.g. <code>https://terminal-broker.your-subdomain.workers.dev</code>)</li>
</ol>

${callout('warn', 'HTTPS Required', 'Telegram requires the Mini App URL to use HTTPS. Both <code>workers.dev</code> subdomains and Cloudflare-proxied custom domains provide HTTPS automatically.')}

<h2>Verification</h2>
<p>Confirm everything is working:</p>

<h3>1. Health Check</h3>
${codeBlock(`curl https://terminal.example.com/health`, 'bash')}
<p>Expected response:</p>
${codeBlock(`{
  "ok": true,
  "service": "terminal.example.com",
  "mode": "broker-e2ee-bridge",
  "timestamp": "2026-03-01T12:00:00.000Z"
}`, 'json', 'health response')}

<h3>2. Test the Mini App</h3>
<p>Send <code>/terminal</code> to your bot in Telegram. The Mini App should open and display the terminal interface.</p>

<h3>3. Check AIDaemon Logs</h3>
<p>Look for the terminal bridge connection in your AIDaemon logs (<code>~/Library/Logs/aidaemon/stdout.log</code> on macOS, <code>~/.local/state/aidaemon/stdout.log</code> elsewhere):</p>
${codeBlock(`INFO Connecting terminal bridge to broker
INFO Terminal bridge connected`, 'text', 'aidaemon logs')}

${callout('success', 'All Set', 'If the health check returns <code>"ok": true</code>, the Mini App opens in Telegram, and AIDaemon logs show the broker connection &mdash; your self-hosted terminal is fully operational.')}

<h2>Quota Configuration</h2>
<p>The broker enforces per-user monthly quotas to prevent abuse. It tracks session starts, active minutes, bytes transferred, and WebSocket frames. The default "free" plan limits are generous and more than sufficient for personal use.</p>

<p>To customize the plan limits, set the <code>PLAN_LIMITS_JSON</code> environment variable in your <code>wrangler.toml</code>:</p>
${codeBlock(`[vars]
PLAN_LIMITS_JSON = '{"free":{"monthly_session_starts":500,"monthly_ws_frames":500000}}'`, 'toml', 'wrangler.toml')}

<p>Other plan settings: <code>DEFAULT_TENANT_PLAN</code> (the plan new users get, default <code>free</code>) and <code>TENANT_PLAN_OVERRIDES_JSON</code> (user id to plan). <code>ADMIN_API_KEYS</code> takes several admin keys, separated by commas or new lines.</p>

<p>To set a specific user to the "pro" plan (or any custom plan), use the admin API:</p>
${codeBlock(`curl -X POST https://terminal.example.com/v1/admin/plan \\
  -H "Authorization: Bearer YOUR_ADMIN_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"user_id": "TELEGRAM_USER_ID", "plan": "pro"}'`, 'bash')}

<p>Available plan limit keys:</p>
${configTable([
  ['monthly_session_starts', 'integer', '350', 'Terminal sessions a user can start per month'],
  ['monthly_session_minutes', 'integer', '2400', 'Active terminal minutes per month'],
  ['monthly_client_bytes', 'integer', '536870912', 'Bytes from the Mini App per month (512 MiB)'],
  ['monthly_daemon_bytes', 'integer', '1073741824', 'Bytes from the daemon per month (1 GiB)'],
  ['monthly_ws_frames', 'integer', '300000', 'WebSocket frames per month'],
  ['max_active_scoped_sessions', 'integer', '4', 'Sessions a user may have open at once'],
])}

<h2>Troubleshooting</h2>
<table class="config-table">
<thead><tr><th>Symptom</th><th>Cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>"Terminal bridge disabled" in AIDaemon logs</td><td><code>daemon_ws_url</code> is misconfigured</td><td>Must use <code>wss://</code> (not <code>ws://</code>). Cloudflare Workers require TLS.</td></tr>
<tr><td>Mini App shows "invalid session"</td><td>Token mismatch</td><td><code>TELEGRAM_BOT_TOKEN</code> in the broker must exactly match the bot token in your AIDaemon <code>config.toml</code></td></tr>
<tr><td>"Token signature mismatch"</td><td>Missing or wrong signing key</td><td>Ensure <code>SESSION_SIGNING_KEY</code> is set via <code>npx wrangler secret put</code></td></tr>
<tr><td>WebSocket connection drops</td><td>Worker error or timeout</td><td>Check the Cloudflare dashboard &rarr; Workers &amp; Pages &rarr; your worker &rarr; Logs for errors</td></tr>
<tr><td>"daemon_auth_rate_limited"</td><td>Too many failed connection attempts</td><td>Wait 60 seconds, then fix the underlying auth issue and reconnect</td></tr>
</tbody>
</table>

<h2>Security Notes</h2>
<ul>
  <li>The broker is a <strong>transparent relay</strong> &mdash; terminal content is end-to-end encrypted between the Mini App and your daemon</li>
  <li>The broker sees: user IDs, session metadata, and encrypted frame sizes &mdash; but <strong>never</strong> the actual terminal content</li>
  <li>The <code>SESSION_SIGNING_KEY</code> is the most critical secret &mdash; rotate it immediately if compromised</li>
  <li>All connections use TLS (WSS) &mdash; Cloudflare Workers enforce HTTPS by default</li>
</ul>

${callout('info', 'Full Threat Model', 'For a detailed security analysis, see the <a href="https://github.com/davo20019/terminal.aidaemon.ai/blob/main/SECURITY.md" target="_blank" rel="noopener">SECURITY.md</a> in the broker repository.')}
`
  },
];

export default [...pages, ...sdkPages];
