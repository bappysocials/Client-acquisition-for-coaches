<?php
// Private editor for the links page. First visit: enter the one-time setup code and choose a password.
// Forgot the password? Delete links-data/password.json in Hostinger's File Manager and set it up again.
require __DIR__ . '/_lib.php';

$host = explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
$local = in_array($host, ['localhost', '127.0.0.1'], true);
ini_set('session.use_strict_mode', '1');
session_name('links_editor');
session_set_cookie_params(['lifetime' => 0, 'path' => '/links/', 'secure' => !$local, 'httponly' => true, 'samesite' => 'Strict']);
session_start();

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

$_SESSION['csrf'] ??= bin2hex(random_bytes(32));
$csrf = $_SESSION['csrf'];
$hash = (read_json('password.json') ?? [])['hash'] ?? null;
// The session is tied to the current password, so resetting the password signs everyone out.
$signedIn = $hash !== null && hash_equals(hash('sha256', $hash), $_SESSION['auth'] ?? '');
$error = '';

// After 8 wrong attempts in 15 minutes, signing in pauses.
function recent_failures(): array
{
    return array_values(array_filter(read_json('attempts.json') ?? [], fn($t) => is_int($t) && $t > time() - 900));
}

function sign_in(string $hash): void
{
    session_regenerate_id(true);
    $_SESSION['auth'] = hash('sha256', $hash);
    $_SESSION['csrf'] = bin2hex(random_bytes(32));
    header('Location: edit.php', true, 303);
    exit;
}

function reply(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function post(string $key): string
{
    return is_string($_POST[$key] ?? null) ? $_POST[$key] : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $action = post('action');
    $okToken = hash_equals($csrf, post('csrf'));

    if ($action === 'save') {
        if (!$signedIn || !$okToken) reply(403, ['error' => 'You have been signed out. Copy any new text, then reload this page and sign in again.']);
        $in = json_decode(post('data'), true);
        if (!is_array($in)) reply(400, ['error' => 'The changes could not be read. Please try again.']);
        [$clean, $problem] = validate_data($in);
        if ($problem !== null) reply(422, ['error' => $problem]);
        $old = read_json('links.json');
        if ($old !== null) write_json('links.backup.json', $old);
        if (!write_json('links.json', $clean)) reply(500, ['error' => 'The server could not save your changes. Please try again.']);
        reply(200, ['data' => $clean]);
    }

    if (!$okToken) {
        $error = 'That page was open too long. Please try again.';
    } elseif ($action === 'logout') {
        $_SESSION = [];
        session_destroy();
        header('Location: edit.php', true, 303);
        exit;
    } elseif ($action === 'login' || $action === 'setup') {
        $fails = recent_failures();
        $password = post('password');
        if (count($fails) >= 8) {
            $error = 'Too many wrong attempts. Please wait 15 minutes and try again.';
        } elseif ($action === 'login' && $hash !== null) {
            if (password_verify($password, $hash)) sign_in($hash);
            $fails[] = time();
            write_json('attempts.json', $fails);
            $error = 'That password is not right.';
        } elseif ($action === 'setup' && $hash === null) {
            if (!hash_equals(SETUP_HASH, hash('sha256', strtoupper(trim(post('code')))))) {
                $fails[] = time();
                write_json('attempts.json', $fails);
                $error = 'That setup code is not right.';
            } elseif (strlen($password) < 10 || strlen($password) > 72) {
                $error = 'Please choose a password of 10 to 72 characters.';
            } elseif ($password !== post('password2')) {
                $error = 'The two passwords are not the same.';
            } else {
                $new = password_hash($password, PASSWORD_DEFAULT);
                if (write_json('password.json', ['hash' => $new])) sign_in($new);
                $error = 'The server could not save your password. Please try again.';
            }
        }
    }
}
$js = JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT;
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="only light">
<meta name="robots" content="noindex, nofollow">
<title>Edit my links</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
*{box-sizing:border-box}
body{margin:0;background:#f5f3eb;color:#202420;font:400 1rem/1.5 system-ui,sans-serif}
main{max-width:44rem;margin:0 auto;padding:1.5rem 1rem 8rem}
h1{font-size:1.5rem;margin:0}
h2{font-size:1.1rem;margin:0 0 .75rem}
.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75rem;margin-bottom:1.25rem}
.top div{display:flex;gap:.5rem}
.card{background:#fff;border:1px solid #e8e5dc;border-radius:16px;padding:1.1rem;margin-bottom:1rem}
label{display:block;font-size:.9rem;font-weight:600;margin-bottom:.75rem}
input[type=text],input[type=password],textarea{display:block;width:100%;margin-top:.25rem;padding:.65rem .75rem;border:1.5px solid #cfcfc8;border-radius:10px;background:#fff;color:inherit;font:400 1rem/1.5 system-ui,sans-serif}
input:focus,textarea:focus{outline:3px solid #c7f36b;border-color:#173d2b}
button,.btn{display:inline-flex;align-items:center;justify-content:center;min-height:2.75rem;padding:.5rem 1rem;border:1.5px solid #cfcfc8;border-radius:10px;background:#fff;color:#173d2b;font:600 1rem/1.5 system-ui,sans-serif;text-decoration:none;cursor:pointer}
button:hover,.btn:hover{border-color:#173d2b}
button:disabled{opacity:.4;cursor:default}
button:focus-visible,.btn:focus-visible{outline:3px solid #c7f36b;outline-offset:2px}
.main{background:#173d2b;border-color:#173d2b;color:#fff}
.add{width:100%;background:#c7f36b;border-color:#c7f36b;color:#0f2a1e;margin-bottom:1rem}
.row{display:grid;grid-template-columns:4.5rem 1fr;gap:0 .75rem}
.tools{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem}
.tools label{display:inline-flex;align-items:center;gap:.4rem;margin:0 .5rem 0 0;min-height:2.75rem;font-weight:500}
.tools input{width:1.2rem;height:1.2rem;accent-color:#173d2b}
.tools .del{margin-left:auto;color:#a32020}
.off{opacity:.6}
.bar{position:fixed;inset:auto 0 0;background:#fff;border-top:1px solid #e8e5dc;padding:.75rem 1rem}
.bar div{max-width:42rem;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:1rem}
.bar p{margin:0;font-size:.95rem}
.error{color:#a32020;font-weight:600}
.hint{color:#5d635d;font-size:.9rem;margin:0 0 1rem}
.login{max-width:25rem;margin:12vh auto 0}
</style>
</head>
<body>
<?php if (!$signedIn): ?>
<main class="login">
  <form class="card" method="post" action="edit.php">
    <input type="hidden" name="csrf" value="<?= h($csrf) ?>">
<?php if ($hash === null): ?>
    <h1>Set up your links editor</h1>
    <p class="hint">You only do this once. Choose a password you don't use anywhere else.</p>
    <input type="hidden" name="action" value="setup">
    <label>Setup code<input type="text" name="code" required autocomplete="off" autocapitalize="characters"></label>
    <label>Choose a password (at least 10 characters)<input type="password" name="password" required minlength="10" maxlength="72" autocomplete="new-password"></label>
    <label>Type the password again<input type="password" name="password2" required autocomplete="new-password"></label>
    <?php if ($error !== ''): ?><p class="error" role="alert"><?= h($error) ?></p><?php endif ?>
    <button class="main">Create password</button>
<?php else: ?>
    <h1>Edit my links</h1>
    <p class="hint">Sign in to change your links page.</p>
    <input type="hidden" name="action" value="login">
    <label>Password<input type="password" name="password" required autofocus autocomplete="current-password"></label>
    <?php if ($error !== ''): ?><p class="error" role="alert"><?= h($error) ?></p><?php endif ?>
    <button class="main">Sign in</button>
<?php endif ?>
  </form>
</main>
<?php else: ?>
<main>
  <div class="top">
    <h1>Edit my links</h1>
    <div>
      <a class="btn" href="./" target="_blank" rel="noopener">View page</a>
      <form method="post" action="edit.php"><input type="hidden" name="csrf" value="<?= h($csrf) ?>"><button name="action" value="logout">Sign out</button></form>
    </div>
  </div>
  <button type="button" class="add" id="add">+ Add a link</button>
  <div id="links"></div>
  <section class="card">
    <h2>Name and bio</h2>
    <label>Name<input type="text" id="name" maxlength="100"></label>
    <label>Bio<textarea id="bio" rows="5" maxlength="400"></textarea></label>
  </section>
  <section class="card">
    <h2>Social icons</h2>
    <p class="hint">Leave a box empty to hide that icon.</p>
    <div id="socials"></div>
  </section>
</main>
<div class="bar"><div><p id="status" role="status">No changes yet.</p><button type="button" class="main" id="save">Save</button></div></div>
<template id="row">
  <section class="card">
    <div class="row">
      <label>Emoji<input type="text" data-f="icon" maxlength="8"></label>
      <label>Title<input type="text" data-f="title" maxlength="120"></label>
    </div>
    <label>Link<input type="text" inputmode="url" data-f="url" placeholder="https://" autocapitalize="none" spellcheck="false"></label>
    <div class="tools">
      <label><input type="checkbox" data-f="visible">Show</label>
      <label><input type="checkbox" data-f="featured">Highlight</label>
      <button type="button" data-a="up" aria-label="Move up">↑</button>
      <button type="button" data-a="down" aria-label="Move down">↓</button>
      <button type="button" class="del" data-a="del">Delete</button>
    </div>
  </section>
</template>
<script>
(function () {
  var data = <?= json_encode(load_data(), $js) ?>;
  var labels = <?= json_encode(SOCIALS, $js) ?>;
  var csrf = <?= json_encode($csrf, $js) ?>;
  var $ = function (id) { return document.getElementById(id); };
  var list = $('links'), status = $('status'), dirty = false, version = 0;

  function say(text, bad) { status.textContent = text; status.className = bad ? 'error' : ''; }
  function changed(text) { dirty = true; version++; say(text || 'You have unsaved changes.'); }

  function draw() {
    list.textContent = '';
    data.links.forEach(function (link, i) {
      var card = $('row').content.cloneNode(true).querySelector('section');
      card.classList.toggle('off', !link.visible);
      card.querySelectorAll('[data-f]').forEach(function (el) {
        var f = el.dataset.f, box = el.type === 'checkbox';
        if (box) el.checked = !!link[f]; else el.value = link[f] || '';
        el.addEventListener('input', function () {
          link[f] = box ? el.checked : el.value;
          card.classList.toggle('off', !link.visible);
          changed();
        });
      });
      function act(name, fn) {
        var b = card.querySelector('[data-a=' + name + ']');
        b.addEventListener('click', fn);
        return b;
      }
      function move(to, name) {
        data.links.splice(to, 0, data.links.splice(i, 1)[0]);
        draw();
        changed();
        var b = list.children[to].querySelector('[data-a=' + name + ']');
        (b.disabled ? list.children[to].querySelector('[data-f=title]') : b).focus();
      }
      act('up', function () { move(i - 1, 'up'); }).disabled = i === 0;
      act('down', function () { move(i + 1, 'down'); }).disabled = i === data.links.length - 1;
      act('del', function () {
        data.links.splice(i, 1);
        draw();
        changed('Link deleted. Press Save to keep this, or reload the page to undo.');
      });
      list.appendChild(card);
    });
  }

  ['name', 'bio'].forEach(function (k) {
    $(k).value = data[k];
    $(k).addEventListener('input', function () { data[k] = $(k).value; changed(); });
  });

  data.socials = Object.assign({}, data.socials);
  Object.keys(labels).forEach(function (k) {
    var l = document.createElement('label'), i = document.createElement('input');
    i.type = 'text';
    i.value = data.socials[k] || '';
    i.autocapitalize = 'none';
    i.spellcheck = false;
    i.placeholder = k === 'email' ? 'you@example.com' : 'https://';
    i.addEventListener('input', function () { data.socials[k] = i.value; changed(); });
    l.append(labels[k], i);
    $('socials').appendChild(l);
  });

  $('add').addEventListener('click', function () {
    data.links.unshift({ title: '', url: '', icon: '', featured: false, visible: true });
    draw();
    changed();
    list.querySelector('[data-f=title]').focus();
  });

  $('save').addEventListener('click', function () {
    var btn = this, sent = version;
    btn.disabled = true;
    say('Saving…');
    fetch('edit.php', { method: 'POST', body: new URLSearchParams({ action: 'save', csrf: csrf, data: JSON.stringify(data) }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (r) {
        if (!r.ok) return say(r.j.error, true);
        if (version !== sent) return say('Saved. You have newer unsaved changes.');
        data.links = r.j.data.links;
        draw();
        dirty = false;
        say('Saved. Your page is updated.');
      })
      .catch(function () { say('Could not save. Check your internet connection and try again.', true); })
      .then(function () { btn.disabled = false; });
  });

  window.addEventListener('beforeunload', function (e) { if (dirty) e.preventDefault(); });
  draw();
})();
</script>
<?php endif ?>
</body>
</html>
