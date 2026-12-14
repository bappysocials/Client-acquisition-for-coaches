<?php
// Shared code for the links page (index.php) and its editor (edit.php).
// Links, text and the password are stored OUTSIDE public_html, in a "links-data" folder next to it,
// so nobody can open them in a browser and re-uploading the website never overwrites them.
declare(strict_types=1);

const DATA_DIR = __DIR__ . '/../../links-data';
const SETUP_HASH = '9805ac70a502f657aa8e763b1103ab391a39544d8c6a964f68222dd865a1bff1'; // sha256 of the one-time setup code
const SOCIALS = ['instagram' => 'Instagram', 'threads' => 'Threads', 'linkedin' => 'LinkedIn', 'facebook' => 'Facebook', 'youtube' => 'YouTube', 'email' => 'Email'];

// Shown until the first save in the editor.
function default_data(): array
{
    return [
        'name' => 'Alamgir | Client Acquisition & Organic Growth Strategist',
        'bio' => "🎯 Helping Coaches Build a Client Pipeline\n📈 Client Acquisition + Lead Generation\n🔄 Visibility → Leads → Bookings\n👇 Book a Free 30-Min Clarity Call",
        'socials' => [
            'instagram' => 'https://www.instagram.com/ahbsocials/',
            'threads' => 'https://www.threads.com/@ahbsocials',
            'linkedin' => '', 'facebook' => '', 'youtube' => '',
            'email' => 'hello@bappysocials.com',
        ],
        'links' => [
            ['title' => 'Book a Free Clarity Call', 'url' => '/book/', 'icon' => '📅', 'featured' => true, 'visible' => true],
            ['title' => "Free Quiz: What's Blocking Your Next 10 Clients?", 'url' => '/client-blocker/', 'icon' => '🎯', 'featured' => false, 'visible' => true],
            ['title' => 'Free Quiz: What Type of Coach Brand Are You?', 'url' => '/coach-brand-type/', 'icon' => '✨', 'featured' => false, 'visible' => true],
            ['title' => "Free Quiz: What's Missing From Your Content Strategy?", 'url' => '/content-gap/', 'icon' => '🧩', 'featured' => false, 'visible' => true],
            ['title' => 'See My Work and Client Reviews', 'url' => '/work/', 'icon' => '⭐', 'featured' => false, 'visible' => true],
            ['title' => 'How I Can Help You', 'url' => '/services/', 'icon' => '🤝', 'featured' => false, 'visible' => true],
        ],
    ];
}

function h(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function read_json(string $file): ?array
{
    $path = DATA_DIR . '/' . $file;
    if (!is_file($path)) return null;
    $data = json_decode((string) file_get_contents($path), true);
    return is_array($data) ? $data : null;
}

// Writes to a temporary file first, so a failed save can never leave a half-written file.
function write_json(string $file, array $data): bool
{
    if (!is_dir(DATA_DIR) && !@mkdir(DATA_DIR, 0700, true) && !is_dir(DATA_DIR)) return false;
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    if ($json === false) return false;
    $path = DATA_DIR . '/' . $file;
    $tmp = $path . '.' . bin2hex(random_bytes(6)) . '.tmp';
    if (@file_put_contents($tmp, $json) !== strlen($json)) { @unlink($tmp); return false; }
    @chmod($tmp, 0600);
    return @rename($tmp, $path);
}

function load_data(): array
{
    // links.backup.json is the version before the last save; used only if the main file is damaged.
    return read_json('links.json') ?? read_json('links.backup.json') ?? default_data();
}

// Only normal web, email, phone and same-site links. Blocks things like "javascript:" links.
function clean_url(string $url): ?string
{
    $url = trim($url);
    if ($url === '' || strlen($url) > 2000 || preg_match('/[\x00-\x20\x7F"<>\\\\]/', $url)) return null;
    if (preg_match('#^/(?!/)#', $url)) return $url;
    if (preg_match('#^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$#i', $url) || preg_match('#^tel:\+?[0-9().-]{5,25}$#i', $url)) return $url;
    if (!preg_match('#^[a-z][a-z0-9+.-]*:#i', $url)) $url = 'https://' . $url; // "example.com" -> "https://example.com"
    if (!preg_match('#^https?://#i', $url)) return null;
    $host = parse_url($url, PHP_URL_HOST);
    return is_string($host) && strpos($host, '.') !== false ? $url : null;
}

function clean_text($value, int $max, bool $lines = false): string
{
    $value = is_string($value) ? str_replace("\r\n", "\n", $value) : '';
    // Removes invisible control characters but keeps the joiner used inside some emoji.
    $value = (string) preg_replace($lines ? '/[^\P{C}\n\x{200D}]/u' : '/[^\P{C}\x{200D}]/u', '', $value);
    preg_match('/^.{0,' . $max . '}/us', trim($value), $m);
    return trim($m[0] ?? '');
}

// Returns [clean data, error message or null].
function validate_data(array $in): array
{
    $out = ['name' => clean_text($in['name'] ?? '', 100), 'bio' => clean_text($in['bio'] ?? '', 400, true), 'socials' => [], 'links' => []];
    if ($out['name'] === '') return [$out, 'Please add your name.'];

    foreach (SOCIALS as $key => $label) {
        $v = clean_text($in['socials'][$key] ?? '', 500);
        if ($v !== '' && $key === 'email') {
            if (!filter_var($v, FILTER_VALIDATE_EMAIL)) return [$out, 'The email address does not look right.'];
        } elseif ($v !== '') {
            $v = clean_url($v);
            if ($v === null || !preg_match('#^https?://#i', $v)) return [$out, "The $label link does not look right. Paste the full link, starting with https://"];
        }
        $out['socials'][$key] = $v;
    }

    $links = is_array($in['links'] ?? null) ? array_values($in['links']) : [];
    if (count($links) > 100) return [$out, 'You can add up to 100 links.'];
    foreach ($links as $i => $l) {
        $n = $i + 1;
        if (!is_array($l)) return [$out, "Link $n could not be read."];
        $title = clean_text($l['title'] ?? '', 120);
        if ($title === '') return [$out, "Link $n needs a title."];
        $url = clean_url(is_string($l['url'] ?? null) ? $l['url'] : '');
        if ($url === null) return [$out, "The address for \"$title\" does not look right. Paste the full link, starting with https://"];
        $out['links'][] = [
            'title' => $title, 'url' => $url, 'icon' => clean_text($l['icon'] ?? '', 8),
            'featured' => !empty($l['featured']), 'visible' => !empty($l['visible']),
        ];
    }
    return [$out, null];
}
