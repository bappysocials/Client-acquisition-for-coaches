// Builds the 3 quizzes as standalone, single-file HTML pages (for hosting outside the main site).
// Run:  npm run quizzes      Output: quiz-pages/<slug>.html
// Content comes from src/data/quizzes.ts (same as the site's /quiz/ pages), CSS is real Tailwind,
// compiled and inlined. Fonts come from the main site's /fonts/ folder (public/fonts).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile, optimize } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';
import { quizzes } from '../src/data/quizzes.ts';
import { site } from '../src/data/site.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'quiz-pages');

// Where links point from these standalone pages.
const SITE = 'https://bappysocials.com'; // TODO: confirm your live domain
const BOOK_URL = `${SITE}${site.bookUrl}`;
const PRIVACY_URL = `${SITE}/privacy-policy/`;
// Links between quizzes: each one is hosted in its own folder (e.g. bappysocials.com/content-gap/).
const quizHref = (href) => href.replace(/^\/quiz\//, '/');

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const tailwindInput = `
@layer theme, base, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import 'tailwindcss/utilities.css' layer(utilities);
@theme {
  --color-forest-950: #0f2a1e; --color-forest: #173d2b; --color-forest-700: #245239;
  --color-lime: #c7f36b; --color-lime-dark: #b5e64f; --color-lime-light: #e3f9b5; --color-lime-100: #f1fbdc;
  --color-mist: #f5f3eb; --color-line: #d9d9d9; --color-line-soft: #e8e5dc;
  --color-ink: #202420; --color-ink-soft: #4b514b; --color-ink-faint: #6b6b6b;
  --color-on-dark: #f5f3eb; --color-on-dark-soft: #c3d1c7;
  --font-heading: 'Bricolage Grotesque', ui-sans-serif, system-ui, sans-serif;
  --font-sans: 'DM Sans', ui-sans-serif, system-ui, sans-serif;
  --radius-card: 26px;
  --shadow-lift: 0 2px 6px rgba(15, 42, 30, .07), 0 22px 50px rgba(15, 42, 30, .11);
  --shadow-glow: 0 14px 38px rgba(143, 196, 46, .28);
}
@layer base { body { @apply bg-mist font-sans text-ink antialiased; } }
`;

const btnLime =
  'inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-lime px-7 py-4 text-base font-bold text-forest-950 shadow-glow transition hover:-translate-y-0.5 hover:bg-lime-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-forest';
const input =
  'block w-full rounded-xl border-[1.5px] border-line bg-white px-4 py-3.5 text-base text-ink outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/10';
// Classes the script adds at runtime (listed here so Tailwind generates them).
const runtimeClasses =
  'w-full cursor-pointer rounded-xl border-[1.5px] border-line bg-white px-4.5 py-3.5 text-left text-[0.98rem] leading-snug text-ink transition hover:border-forest hover:bg-lime-100 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-forest border-forest bg-lime-100 font-semibold bg-lime bg-forest bg-line-soft invisible';

function page(quiz) {
  const config = {
    questions: quiz.questions,
    results: quiz.results,
    form: site.quizForms[quiz.slug] ?? null,
    slug: quiz.slug,
    dmUrl: `https://ig.me/m/${site.instagramHandle.replace(/^@/, '')}`,
    next: quiz.next ? { ...quiz.next, href: quizHref(quiz.next.href) } : null,
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<meta name="robots" content="noindex, nofollow">
<title>${esc(quiz.metaTitle)}</title>
<meta name="description" content="${esc(quiz.description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(quiz.heading)}">
<meta property="og:description" content="${esc(quiz.description)}">
<meta property="og:url" content="${SITE}/${quiz.slug}/">
<meta property="og:image" content="${SITE}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Bricolage Grotesque';font-weight:200 800;font-display:swap;src:url(/fonts/bricolage-grotesque.woff2) format('woff2')}
@font-face{font-family:'DM Sans';font-weight:100 1000;font-display:swap;src:url(/fonts/dm-sans.woff2) format('woff2')}
/*__CSS__*/</style>
</head>
<body>
<header class="bg-forest-950">
  <div class="mx-auto flex max-w-6xl items-center px-5 py-4 sm:px-8">
    <a href="${SITE}/" class="flex items-center gap-3 no-underline">
      <span class="grid size-10 place-items-center rounded-xl bg-lime font-heading text-xl font-extrabold text-forest-950">b</span>
      <span class="leading-tight">
        <span class="block font-heading text-lg font-bold text-white">BappySocials</span>
        <span class="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-on-dark-soft">Client acquisition for coaches</span>
      </span>
    </a>
  </div>
</header>

<main class="min-h-[calc(100vh-4.5rem)] px-4 py-12 sm:py-16" data-quiz>
  <div class="mx-auto w-full max-w-2xl">
    <div class="mb-8 text-center">
      <p class="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-forest">Free 2-minute quiz</p>
      <h1 class="font-heading text-[clamp(1.9rem,5vw,2.75rem)] leading-[1.1] font-bold tracking-tight text-ink">${esc(quiz.heading)}</h1>
      <p class="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">${esc(quiz.intro)}</p>
    </div>

    <div class="rounded-card border border-line-soft bg-white p-6 shadow-lift sm:p-10">
      <div data-screen="quiz">
        <div class="mb-7 flex gap-1.5" data-progress aria-hidden="true">
          ${quiz.questions.map(() => '<span class="h-1.5 flex-1 rounded-full bg-line-soft transition-colors duration-300"></span>').join('')}
        </div>
        <div aria-live="polite">
          <p class="mb-1.5 text-sm font-semibold text-ink-faint" data-count></p>
          <h2 class="mb-6 font-heading text-xl leading-snug font-semibold text-ink sm:text-2xl" data-question></h2>
        </div>
        <div class="grid gap-2.5" data-options></div>
        <div class="mt-5 min-h-6">
          <button type="button" class="invisible cursor-pointer text-sm font-semibold text-ink-faint hover:text-forest" data-back>&larr; Back</button>
        </div>
      </div>

      <div data-screen="gate" hidden>
        <p class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">Almost there</p>
        <h2 class="font-heading text-2xl font-bold text-ink">${esc(quiz.gateHeading)}</h2>
        <p class="mt-2 text-[0.95rem] text-ink-soft">${esc(quiz.gateText)}</p>
        <form class="mt-6 grid gap-4" data-gate>
          <div class="grid gap-1.5">
            <label for="q-name" class="text-sm font-semibold text-ink">First name</label>
            <input id="q-name" name="name" required autocomplete="given-name" placeholder="Your name" class="${input}">
          </div>
          <div class="grid gap-1.5">
            <label for="q-email" class="text-sm font-semibold text-ink">Email</label>
            <input id="q-email" name="email" type="email" required autocomplete="email" placeholder="you@email.com" class="${input}">
          </div>
          <button type="submit" class="${btnLime} mt-2">Show my result &rarr;</button>
        </form>
        <p class="mt-4 text-[0.82rem] leading-relaxed text-ink-faint">${esc(quiz.gateNote)} See the <a href="${PRIVACY_URL}" class="font-semibold text-forest underline">privacy policy</a>.</p>
      </div>

      <div data-screen="result" hidden tabindex="-1" class="outline-none">
        <span class="mb-4 inline-block rounded-full bg-lime px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-forest-950">Your result</span>
        <h2 class="font-heading text-[1.65rem] leading-tight font-bold text-ink" data-r-title></h2>
        <p class="mt-4 leading-relaxed text-ink-soft" data-r-body></p>
        <div class="mt-5 rounded-2xl border border-[#ecdfb8] bg-[#fbf7ec] p-5" data-r-watch-box hidden>
          <h3 class="font-heading text-base font-bold text-[#7a5f12]">Watch out for</h3>
          <p class="mt-1.5 text-[0.95rem] leading-relaxed text-ink" data-r-watch></p>
        </div>
        <div class="mt-5 rounded-2xl border border-lime-light bg-lime-100 p-5">
          <h3 class="font-heading text-base font-bold text-forest" data-r-fix-title></h3>
          <p class="mt-1.5 text-[0.95rem] leading-relaxed text-ink" data-r-fix></p>
        </div>
        <p class="mt-4 font-semibold text-forest" data-r-note hidden></p>
        <div class="mt-6 rounded-2xl bg-forest p-6 text-center sm:p-7">
          <p class="text-[0.95rem] text-on-dark" data-r-lead></p>
          <div data-r-dm hidden>
            <a class="mt-3 inline-block rounded-lg bg-lime/15 px-4 py-2 font-heading text-lg font-bold text-lime no-underline ring-1 ring-lime/40 hover:bg-lime/25" target="_blank" rel="noopener noreferrer" data-r-dm-link></a>
            <p class="mt-3 text-sm text-on-dark-soft">or skip straight to a call:</p>
          </div>
          <a href="${BOOK_URL}" class="mt-4 inline-flex items-center gap-2 rounded-xl bg-lime px-6 py-3.5 font-bold text-forest-950 no-underline transition hover:bg-lime-dark">${esc(site.cta)} &rarr;</a>
        </div>
        <p class="mt-5 text-center text-sm text-ink-faint" data-r-next hidden>
          <span data-r-next-text></span>
          <a class="font-semibold text-forest underline" data-r-next-link></a>
        </p>
      </div>
    </div>
  </div>
</main>

<footer class="px-5 pb-8 text-center text-xs text-ink-faint">
  &copy; ${new Date().getFullYear()} bappysocials. Results vary. No guarantee of followers, leads or clients.
</footer>
<template data-runtime-classes class="${runtimeClasses}"></template>

<script type="application/json" id="quiz-config">${JSON.stringify(config).replace(/</g, '\\u003c')}</script>
<script>
(function () {
  var root = document.querySelector('[data-quiz]');
  var cfg = JSON.parse(document.getElementById('quiz-config').textContent);
  var $ = function (s) { return root.querySelector(s); };
  var screens = { quiz: $('[data-screen="quiz"]'), gate: $('[data-screen="gate"]'), result: $('[data-screen="result"]') };
  var segs = Array.prototype.slice.call(root.querySelectorAll('[data-progress] span'));
  var back = $('[data-back]');
  var answers = [];
  var current = 0;
  var optionClass = 'w-full cursor-pointer rounded-xl border-[1.5px] border-line bg-white px-4.5 py-3.5 text-left text-[0.98rem] leading-snug text-ink transition hover:border-forest hover:bg-lime-100 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-forest';

  function show(name) { Object.keys(screens).forEach(function (k) { screens[k].hidden = k !== name; }); }

  // current question = lime, answered = forest, still to come = light
  function paintProgress() {
    segs.forEach(function (s, i) {
      var state = i === current ? 'bg-lime' : answers[i] ? 'bg-forest' : 'bg-line-soft';
      ['bg-lime', 'bg-forest', 'bg-line-soft'].forEach(function (c) { s.classList.toggle(c, c === state); });
    });
  }

  function render() {
    var q = cfg.questions[current];
    $('[data-count]').textContent = 'Question ' + (current + 1) + ' of ' + cfg.questions.length;
    $('[data-question]').textContent = q.q;
    var wrap = $('[data-options]');
    wrap.innerHTML = '';
    q.options.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = optionClass;
      if (answers[current] === o.key) b.classList.add('border-forest', 'bg-lime-100', 'font-semibold');
      b.textContent = o.text;
      b.addEventListener('click', function () { pick(o.key); });
      wrap.appendChild(b);
    });
    back.classList.toggle('invisible', current === 0);
    paintProgress();
  }

  function pick(key) {
    answers[current] = key;
    paintProgress();
    setTimeout(function () {
      if (current < cfg.questions.length - 1) { current++; render(); }
      else { show('gate'); $('input[name="name"]').focus(); }
    }, 180);
  }

  back.addEventListener('click', function () { if (current > 0) { current--; render(); } });

  // Most picked key wins; on a tie, the key picked first.
  function tally() {
    var counts = {};
    answers.forEach(function (a) { counts[a] = (counts[a] || 0) + 1; });
    var top = answers[0];
    answers.forEach(function (a) { if (counts[a] > counts[top]) top = a; });
    return top;
  }

  function fill(sel, text) { var el = $(sel); el.textContent = text || ''; return el; }

  $('[data-gate]').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = e.target.elements.name.value.trim();
    var email = e.target.elements.email.value.trim();
    var key = tally();
    var r = cfg.results[key];

    if (cfg.form) {
      // Fire-and-forget to Kit; the result shows either way.
      var lead = new URLSearchParams({ email_address: email, 'fields[first_name]': name });
      lead.set('fields[' + cfg.form.resultField + ']', r.title);
      fetch(cfg.form.action, {
        method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: lead
      }).catch(function () {});
    }

    fill('[data-r-title]', r.title);
    fill('[data-r-body]', (name ? name + ', ' : '') + r.body.charAt(0).toLowerCase() + r.body.slice(1));
    $('[data-r-watch-box]').hidden = !r.watch;
    fill('[data-r-watch]', r.watch);
    fill('[data-r-fix-title]', r.fixTitle);
    fill('[data-r-fix]', r.fix);
    fill('[data-r-note]', r.note).hidden = !r.note;
    fill('[data-r-lead]', r.ctaLead);
    $('[data-r-dm]').hidden = !r.dmWord;
    if (r.dmWord) fill('[data-r-dm-link]', 'DM me "' + r.dmWord + '" on Instagram').href = cfg.dmUrl;
    $('[data-r-next]').hidden = !cfg.next;
    if (cfg.next) {
      fill('[data-r-next-text]', cfg.next.text + ' ');
      fill('[data-r-next-link]', cfg.next.label + ' \\u2192').href = cfg.next.href;
    }
    show('result');
    screens.result.focus();
    screens.result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  render();
})();
</script>
</body>
</html>
`;
}

mkdirSync(outDir, { recursive: true });
const pages = quizzes.map((q) => ({ quiz: q, html: page(q) }));

// Compile Tailwind once for the classes used across all three pages.
const scanner = new Scanner({});
const candidates = scanner.scanFiles(pages.map((p) => ({ content: p.html, extension: 'html' })));
const compiler = await compile(tailwindInput, { base: root, onDependency: () => {} });
const css = optimize(compiler.build(candidates), { minify: true }).code;

for (const { quiz, html } of pages) {
  const file = join(outDir, `${quiz.slug}.html`);
  writeFileSync(file, html.replace('/*__CSS__*/', css));
  console.log(`wrote ${file}`);
}
console.log(`css: ${(css.length / 1024).toFixed(1)} KB, ${candidates.length} candidates`);
