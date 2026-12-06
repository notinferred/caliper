#!/usr/bin/env bash
# Writes a small documentation site: a docs home and three pages that share a header, a guide menu and a footer.
set -euo pipefail

top() {
  cat <<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>$1</title>
<style>
  body { margin: 0; font: 16px/1.6 system-ui, sans-serif; color: #202124; background: #fff; }
  a { color: #0b57d0; }
  .skip { position: absolute; left: -999px; top: 0; background: #fff; padding: 0.5rem; }
  .skip:focus { left: 0.5rem; }
  header { display: flex; align-items: center; gap: 2rem; padding: 0.75rem 2rem; background: #f3f4f6; }
  header .brand { font-weight: 700; color: #202124; text-decoration: none; }
  header ul, footer ul { list-style: none; display: flex; gap: 1.25rem; margin: 0; padding: 0; }
  .layout { display: grid; grid-template-columns: 14rem 1fr; gap: 2rem; max-width: 64rem; margin: 0 auto; padding: 1.5rem 1rem; }
  .guides ul { list-style: none; padding: 0; margin: 0; }
  .guides li { margin: 0.4rem 0; }
  .crumbs ol { list-style: none; display: flex; gap: 0.5rem; padding: 0; margin: 0 0 1rem; font-size: 0.9rem; }
  .crumbs li + li::before { content: "/"; margin-right: 0.5rem; color: #5f6368; }
  pre { background: #f3f4f6; padding: 0.75rem; overflow-x: auto; }
  table { border-collapse: collapse; }
  th, td { border: 1px solid #ccc; padding: 0.4rem 0.75rem; text-align: left; }
  .pager ul { list-style: none; display: flex; justify-content: space-between; padding: 0; margin-top: 2rem; }
  footer { border-top: 1px solid #ddd; padding: 1rem 2rem; font-size: 0.9rem; }
</style>
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<header>
  <a class="brand" href="index.html">Quillmark docs</a>
  <nav aria-label="Site">
    <ul>
      <li><a href="index.html">Guides</a></li>
      <li><a href="support.html">Support</a></li>
    </ul>
  </nav>
</header>
<div class="layout">
  <nav class="guides" aria-label="Guides">
    <h2>Guides</h2>
    <ul>
      <li><a href="install.html">Install</a></li>
      <li><a href="configure.html">Configure</a></li>
      <li><a href="support.html">Get support</a></li>
    </ul>
  </nav>
  <main id="main">
HTML
}

bottom() {
  cat <<'HTML'
  </main>
</div>
<footer>
  <nav aria-label="Footer">
    <ul>
      <li><a href="support.html">Report a problem</a></li>
      <li><a href="index.html">All guides</a></li>
    </ul>
  </nav>
</footer>
</body>
</html>
HTML
}

{
  top "Quillmark documentation"
  cat <<'HTML'
    <h1>Quillmark documentation</h1>
    <p>Quillmark turns a folder of Markdown notes into a searchable static site. Start with the install guide.</p>
    <h2>All guides</h2>
    <ul>
      <li><a href="install.html">Install Quillmark</a>: get the command-line tool on your computer.</li>
      <li><a href="configure.html">Configure a site</a>: set the title, theme and which folders to publish.</li>
      <li><a href="support.html">Get support</a>: where to ask questions and report problems.</li>
    </ul>
HTML
  bottom
} > index.html

{
  top "Install Quillmark | Quillmark docs"
  cat <<'HTML'
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="index.html">Guides</a></li>
        <li><a href="install.html" aria-current="page">Install</a></li>
      </ol>
    </nav>
    <h1>Install Quillmark</h1>
    <p>Quillmark is a command-line tool. Installing it takes a few minutes.</p>
    <h2>Requirements</h2>
    <table>
      <caption>Supported systems</caption>
      <thead>
        <tr><th scope="col">Operating system</th><th scope="col">Minimum version</th><th scope="col">Package manager</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">macOS</th><td>14</td><td>Homebrew</td></tr>
        <tr><th scope="row">Windows</th><td>11</td><td>winget</td></tr>
        <tr><th scope="row">Linux</th><td>Kernel 5.15</td><td>apt or dnf</td></tr>
      </tbody>
    </table>
    <h2>Install with a package manager</h2>
    <ol>
      <li>Open a terminal.</li>
      <li>Run the command for your system, for example <code>brew install quillmark</code> on macOS.</li>
      <li>Close the terminal and open a new one, so it finds the new command.</li>
    </ol>
    <h2>Check the install</h2>
    <p>Run this command. It prints the version number when Quillmark is installed.</p>
    <pre><code>quillmark --version</code></pre>
    <nav class="pager" aria-label="Next and previous guide">
      <ul>
        <li><a href="index.html">Previous: All guides</a></li>
        <li><a href="configure.html">Next: Configure a site</a></li>
      </ul>
    </nav>
HTML
  bottom
} > install.html

{
  top "Configure a site | Quillmark docs"
  cat <<'HTML'
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="index.html">Guides</a></li>
        <li><a href="configure.html" aria-current="page">Configure</a></li>
      </ol>
    </nav>
    <h1>Configure a site</h1>
    <p>Quillmark reads its settings from <code>quillmark.toml</code> in the folder you publish.</p>
    <h2>Settings</h2>
    <dl>
      <dt><code>title</code></dt><dd>The name shown at the top of every page.</dd>
      <dt><code>theme</code></dt><dd>Either light or dark.</dd>
      <dt><code>include</code></dt><dd>The folders to publish.</dd>
    </dl>
    <nav class="pager" aria-label="Next and previous guide">
      <ul>
        <li><a href="install.html">Previous: Install Quillmark</a></li>
        <li><a href="support.html">Next: Get support</a></li>
      </ul>
    </nav>
HTML
  bottom
} > configure.html

{
  top "Get support | Quillmark docs"
  cat <<'HTML'
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href="index.html">Guides</a></li>
        <li><a href="support.html" aria-current="page">Get support</a></li>
      </ol>
    </nav>
    <h1>Get support</h1>
    <p>Ask a question on the community forum, or email the maintainers at <a href="mailto:help@quillmark.example">help@quillmark.example</a>. We answer within two working days.</p>
    <h2>Before you write</h2>
    <ul>
      <li>Say which version you run, from <code>quillmark --version</code>.</li>
      <li>Include the full error message.</li>
    </ul>
HTML
  bottom
} > support.html
