<?php
// The public link-in-bio page: bappysocials.com/links/  (change the links at /links/edit.php)
require __DIR__ . '/_lib.php';
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache, no-store, must-revalidate'); // edits show straight away
header('X-Content-Type-Options: nosniff');

$d = load_data();
$links = array_filter($d['links'], fn($l) => $l['visible']);
$description = str_replace("\n", ' ', $d['bio']);
$icons = [
    'instagram' => '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
    'threads' => '<path d="M17.9 8.6C17.2 5.6 15.200 4 12.1 4 8 4 5.800 7 5.800 12s2.200 8 6.300 8c3.400 0 5.900-1.800 5.900-4.500 0-2.800-2.500-4.100-5.500-4.100-2.300 0-3.800 1-3.800 2.600 0 1.400 1.200 2.300 2.800 2.300 2.200 0 3.400-1.400 3.400-3.900 0-2.300-1-3.600-3-3.600-1.200 0-2.100.5-2.700 1.400"/>',
    'linkedin' => '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10.5V17M7.5 7.2v.1M11.5 17v-6.5M11.5 13.2c0-1.600 1-2.700 2.500-2.700s2.500 1 2.500 2.700V17"/>',
    'facebook' => '<circle cx="12" cy="12" r="9.2"/><path d="M15.200 7.5H14c-1.200 0-1.800.7-1.800 1.900V21M9.5 12.800h5"/>',
    'youtube' => '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.300 9.200 4.700 2.800-4.700 2.800z" fill="currentColor"/>',
    'email' => '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<meta name="theme-color" content="#0f2a1e">
<title><?= h($d['name']) ?></title>
<meta name="description" content="<?= h($description) ?>">
<link rel="canonical" href="https://bappysocials.com/links/">
<meta property="og:title" content="<?= h($d['name']) ?>">
<meta property="og:description" content="<?= h($description) ?>">
<meta property="og:image" content="https://bappysocials.com/og.jpg">
<meta property="og:url" content="https://bappysocials.com/links/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:'Bricolage Grotesque';font-weight:200 800;font-display:swap;src:url(/fonts/bricolage-grotesque.woff2) format('woff2')}
@font-face{font-family:'DM Sans';font-weight:100 1000;font-display:swap;src:url(/fonts/dm-sans.woff2) format('woff2')}
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#0f2a1e radial-gradient(70rem 34rem at 50% -8rem,#2a6143 0,transparent 70%) no-repeat;color:#f5f3eb;font:400 1rem/1.5 'DM Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:37rem;margin:0 auto;padding:3.25rem 1.25rem 2rem;text-align:center}
.photo{width:8rem;height:8rem;margin:0 auto 1.25rem;border-radius:50%;overflow:hidden;border:3px solid #c7f36b;box-shadow:0 0 0 6px rgba(199,243,107,.12)}
.photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 0}
h1{margin:0 auto;max-width:27rem;font:700 clamp(1.35rem,5.5vw,1.7rem)/1.2 'Bricolage Grotesque','DM Sans',sans-serif;letter-spacing:-.01em;text-wrap:balance}
.bio{margin:.85rem 0 0;color:#c3d1c7;white-space:pre-line}
.social{display:flex;flex-wrap:wrap;justify-content:center;gap:.35rem;margin:1.15rem 0 0}
.social a{display:grid;place-items:center;width:2.75rem;height:2.75rem;border-radius:50%;color:#f5f3eb;transition:background .2s,color .2s}
.social a:hover{background:rgba(199,243,107,.14);color:#c7f36b}
.social svg{width:1.6rem;height:1.6rem;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.links{display:grid;gap:.85rem;margin:1.75rem 0 0;padding:0;list-style:none}
.links a{display:grid;grid-template-columns:2rem 1fr 2rem;align-items:center;gap:.5rem;min-height:4rem;padding:.8rem 1rem;border-radius:16px;background:#fff;color:#202420;font-weight:600;line-height:1.3;text-decoration:none;transition:transform .2s,box-shadow .2s,background .2s}
.links a:hover{transform:translateY(-2px);background:#f1fbdc;box-shadow:0 12px 28px rgba(0,0,0,.28)}
.links a.featured{background:#c7f36b;color:#0f2a1e;font-weight:700}
.links a.featured:hover{background:#b5e64f}
.links span{overflow-wrap:anywhere}
.links span:first-child{font-size:1.35rem;line-height:1}
a:focus-visible{outline:3px solid #c7f36b;outline-offset:3px}
footer{margin-top:2.5rem;font-size:.85rem;color:#9fb3a6}
footer a{color:inherit}
@media (prefers-reduced-motion:reduce){*{transition:none!important}.links a:hover{transform:none}}
</style>
</head>
<body>
<main>
  <div class="photo"><img src="/alamgir.webp" alt="Alamgir Hossain" width="1080" height="1350"></div>
  <h1><?= h($d['name']) ?></h1>
<?php if ($d['bio'] !== ''): ?>
  <p class="bio"><?= h($d['bio']) ?></p>
<?php endif ?>
  <nav class="social" aria-label="Social profiles">
<?php foreach (SOCIALS as $key => $label): $v = $d['socials'][$key] ?? ''; if ($v === '') continue; ?>
    <a href="<?= h($key === 'email' ? "mailto:$v" : $v) ?>" aria-label="<?= h($label) ?>"<?= $key === 'email' ? '' : ' target="_blank" rel="noopener"' ?>><svg viewBox="0 0 24 24" aria-hidden="true"><?= $icons[$key] ?></svg></a>
<?php endforeach ?>
  </nav>
  <ul class="links">
<?php foreach ($links as $l): $external = preg_match('#^https?://#i', $l['url']) === 1; ?>
    <li><a href="<?= h($l['url']) ?>"<?= $l['featured'] ? ' class="featured"' : '' ?><?= $external ? ' target="_blank" rel="noopener"' : '' ?>><span aria-hidden="true"><?= h($l['icon']) ?></span><span><?= h($l['title']) ?></span></a></li>
<?php endforeach ?>
  </ul>
  <footer><a href="/">bappysocials.com</a> · <a href="/privacy-policy/">Privacy</a></footer>
</main>
</body>
</html>
