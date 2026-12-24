<?php
declare(strict_types=1);

/**
 * Cloudflare Workers AI Image Generation Proxy (imagegen.php)
 *
 * Deployed alongside the built SPA in /public_html/imageblocks/imagegen.php.
 * Keeps CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN strictly on the server:
 *   1. Server environment variables: CLOUDFLARE_ACCOUNT_ID & CLOUDFLARE_API_TOKEN
 *   2. Config file placed safely ABOVE webroot (e.g. /home/<user>/cloudflare-config.php):
 *        <?php return ['account_id' => '...', 'api_token' => '...'];
 *   3. .env file placed safely ABOVE webroot (e.g. /home/<user>/.env)
 */

@ini_set('display_errors', '0');

header('X-Content-Type-Options: nosniff');

const MAX_REQUEST_BYTES = 65536;
const MAX_PROMPT_LENGTH = 4000;
const MAX_NEGATIVE_PROMPT_LENGTH = 1000;
const MAX_RESPONSE_BYTES = 20971520; // 20 MB
const REQUEST_TIMEOUT_SECONDS = 60;
const GALLERY_FILENAME_REGEX = '/^[a-zA-Z0-9_-]+\.(?:png|jpg|jpeg|webp)$/i';
const AUTH_TOKEN_TTL_MS = 43200000; // 12 hours

/**
 * Allowlisted Cloudflare Workers AI image model catalog.
 * Only models listed here may be invoked by clients.
 */
$MODEL_CATALOG = [
    '@cf/black-forest-labs/flux-1-schnell' => [
        'id' => '@cf/black-forest-labs/flux-1-schnell',
        'name' => 'FLUX.1 [schnell]',
        'provider' => 'Black Forest Labs',
        'description' => 'Fast 12B rectified flow model with strong prompt adherence.',
        'badge' => 'Fast',
        'inputFormat' => 'json',
        'supportsSteps' => true,
        'defaultSteps' => 4,
        'minSteps' => 1,
        'maxSteps' => 8,
        'supportsGuidance' => false,
        'defaultGuidance' => 3.5,
        'supportsNegativePrompt' => false,
        'supportsSeed' => false,
        'supportsDimensions' => false,
        'stepsParamName' => 'steps',
    ],
    '@cf/black-forest-labs/flux-2-dev' => [
        'id' => '@cf/black-forest-labs/flux-2-dev',
        'name' => 'FLUX.2 [dev]',
        'provider' => 'Black Forest Labs',
        'description' => 'High-detail flagship generator with realistic lighting and textures.',
        'badge' => 'Quality',
        'inputFormat' => 'multipart',
        'supportsSteps' => true,
        'defaultSteps' => 25,
        'minSteps' => 1,
        'maxSteps' => 50,
        'supportsGuidance' => false,
        'defaultGuidance' => 3.5,
        'supportsNegativePrompt' => false,
        'supportsSeed' => false,
        'supportsDimensions' => true,
        'stepsParamName' => 'steps',
    ],
    '@cf/black-forest-labs/flux-2-klein-4b' => [
        'id' => '@cf/black-forest-labs/flux-2-klein-4b',
        'name' => 'FLUX.2 [klein] 4B',
        'provider' => 'Black Forest Labs',
        'description' => 'Distilled ultra-fast model tuned for rapid previews (fixed 4 steps).',
        'badge' => 'Turbo',
        'inputFormat' => 'multipart',
        'supportsSteps' => false,
        'defaultSteps' => 4,
        'minSteps' => 4,
        'maxSteps' => 4,
        'supportsGuidance' => false,
        'defaultGuidance' => 3.5,
        'supportsNegativePrompt' => false,
        'supportsSeed' => false,
        'supportsDimensions' => true,
        'stepsParamName' => 'steps',
    ],
    '@cf/black-forest-labs/flux-2-klein-9b' => [
        'id' => '@cf/black-forest-labs/flux-2-klein-9b',
        'name' => 'FLUX.2 [klein] 9B',
        'provider' => 'Black Forest Labs',
        'description' => 'Larger distilled FLUX.2 balancing crisp quality and low latency.',
        'badge' => 'Balanced',
        'inputFormat' => 'multipart',
        'supportsSteps' => false,
        'defaultSteps' => 4,
        'minSteps' => 4,
        'maxSteps' => 4,
        'supportsGuidance' => false,
        'defaultGuidance' => 3.5,
        'supportsNegativePrompt' => false,
        'supportsSeed' => false,
        'supportsDimensions' => true,
        'stepsParamName' => 'steps',
    ],
    '@cf/leonardo/phoenix-1.0' => [
        'id' => '@cf/leonardo/phoenix-1.0',
        'name' => 'Leonardo Phoenix 1.0',
        'provider' => 'Leonardo.Ai',
        'description' => 'Strong prompt fidelity, creative styling, and accurate text rendering.',
        'badge' => 'Creative',
        'inputFormat' => 'json',
        'supportsSteps' => true,
        'defaultSteps' => 25,
        'minSteps' => 1,
        'maxSteps' => 50,
        'supportsGuidance' => true,
        'defaultGuidance' => 2.0,
        'supportsNegativePrompt' => true,
        'supportsSeed' => true,
        'supportsDimensions' => true,
        'stepsParamName' => 'num_steps',
    ],
    '@cf/leonardo/lucid-origin' => [
        'id' => '@cf/leonardo/lucid-origin',
        'name' => 'Leonardo Lucid Origin',
        'provider' => 'Leonardo.Ai',
        'description' => 'Clean photorealism and sharp graphic aesthetics with flexible sizing.',
        'badge' => 'Photoreal',
        'inputFormat' => 'json',
        'supportsSteps' => true,
        'defaultSteps' => 25,
        'minSteps' => 1,
        'maxSteps' => 40,
        'supportsGuidance' => true,
        'defaultGuidance' => 4.5,
        'supportsNegativePrompt' => false,
        'supportsSeed' => true,
        'supportsDimensions' => true,
        'stepsParamName' => 'num_steps',
    ],
    '@cf/stabilityai/stable-diffusion-xl-base-1.0' => [
        'id' => '@cf/stabilityai/stable-diffusion-xl-base-1.0',
        'name' => 'SDXL Base 1.0',
        'provider' => 'Stability AI',
        'description' => 'Versatile open-weights model with negative prompts and guidance control.',
        'badge' => 'Classic',
        'inputFormat' => 'json',
        'supportsSteps' => true,
        'defaultSteps' => 20,
        'minSteps' => 1,
        'maxSteps' => 20,
        'supportsGuidance' => true,
        'defaultGuidance' => 7.5,
        'supportsNegativePrompt' => true,
        'supportsSeed' => true,
        'supportsDimensions' => true,
        'stepsParamName' => 'num_steps',
    ],
    '@cf/bytedance/stable-diffusion-xl-lightning' => [
        'id' => '@cf/bytedance/stable-diffusion-xl-lightning',
        'name' => 'SDXL Lightning',
        'provider' => 'ByteDance',
        'description' => 'Distilled SDXL producing high-res renders in very few steps.',
        'badge' => 'Fast',
        'inputFormat' => 'json',
        'supportsSteps' => true,
        'defaultSteps' => 8,
        'minSteps' => 1,
        'maxSteps' => 20,
        'supportsGuidance' => true,
        'defaultGuidance' => 2.0,
        'supportsNegativePrompt' => true,
        'supportsSeed' => true,
        'supportsDimensions' => true,
        'stepsParamName' => 'num_steps',
    ],
    '@cf/lykon/dreamshaper-8-lcm' => [
        'id' => '@cf/lykon/dreamshaper-8-lcm',
        'name' => 'DreamShaper 8 LCM',
        'provider' => 'Lykon',
        'description' => 'Fast stylized model suited for illustrative and fantasy scenes.',
        'badge' => 'Artistic',
        'inputFormat' => 'json',
        'supportsSteps' => true,
        'defaultSteps' => 8,
        'minSteps' => 1,
        'maxSteps' => 20,
        'supportsGuidance' => true,
        'defaultGuidance' => 7.5,
        'supportsNegativePrompt' => true,
        'supportsSeed' => true,
        'supportsDimensions' => true,
        'stepsParamName' => 'num_steps',
    ],
];

function sendJson(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    exit;
}

function readEnvValue(string $key): string
{
    $val = getenv($key);
    if (is_string($val) && trim($val) !== '') {
        return trim($val);
    }
    if (isset($_ENV[$key]) && is_string($_ENV[$key]) && trim($_ENV[$key]) !== '') {
        return trim($_ENV[$key]);
    }
    if (isset($_SERVER[$key]) && is_string($_SERVER[$key]) && trim($_SERVER[$key]) !== '') {
        return trim($_SERVER[$key]);
    }
    return '';
}

function parseSimpleEnvFile(string $filePath): array
{
    $result = [];
    if (!is_file($filePath) || !is_readable($filePath)) {
        return $result;
    }
    $lines = @file($filePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if (!is_array($lines)) {
        return $result;
    }
    foreach ($lines as $rawLine) {
        $line = trim($rawLine);
        if ($line === '' || substr($line, 0, 1) === '#') {
            continue;
        }
        $eqPos = strpos($line, '=');
        if ($eqPos === false || $eqPos === 0) {
            continue;
        }
        $key = trim(substr($line, 0, $eqPos));
        if (!preg_match('/^[A-Z0-9_]+$/', $key)) {
            continue;
        }
        $val = trim(substr($line, $eqPos + 1));
        $valLen = strlen($val);
        if (
            $valLen >= 2 &&
            (
                ($val[0] === '"' && $val[$valLen - 1] === '"') ||
                ($val[0] === "'" && $val[$valLen - 1] === "'")
            )
        ) {
            $val = substr($val, 1, -1);
        }
        $result[$key] = $val;
    }
    return $result;
}

function extractFirstString(array $sources, array $keys): string
{
    foreach ($keys as $key) {
        foreach ($sources as $src) {
            if (is_array($src) && isset($src[$key]) && is_string($src[$key])) {
                $trimmed = trim($src[$key]);
                if ($trimmed !== '') {
                    return $trimmed;
                }
            }
        }
        if (defined($key)) {
            $constVal = constant($key);
            if (is_string($constVal) && trim($constVal) !== '') {
                return trim($constVal);
            }
        }
    }
    return '';
}

function loadPhpConfigFile(string $filePath): array
{
    $loader = static function (string $__cfPath): array {
        ob_start();
        try {
            $returned = @include $__cfPath;
            return [
                'returned' => is_array($returned) ? $returned : [],
                'vars' => get_defined_vars(),
                'error' => null,
            ];
        } catch (\Throwable $e) {
            return [
                'returned' => [],
                'vars' => [],
                'error' => 'Config file has a PHP syntax error (check quotes, commas, and semicolons).',
            ];
        } finally {
            ob_end_clean();
        }
    };

    $loaded = $loader($filePath);
    if ($loaded['error'] !== null) {
        return [
            'accountId' => '',
            'apiToken' => '',
            'error' => $loaded['error'],
        ];
    }

    $sources = [
        $loaded['returned'],
        $loaded['vars'],
        isset($loaded['vars']['config']) && is_array($loaded['vars']['config']) ? $loaded['vars']['config'] : [],
        isset($loaded['vars']['cloudflare']) && is_array($loaded['vars']['cloudflare']) ? $loaded['vars']['cloudflare'] : [],
    ];

    $accountId = extractFirstString($sources, [
        'account_id',
        'CLOUDFLARE_ACCOUNT_ID',
        'accountId',
        'cf_account_id',
        'CF_ACCOUNT_ID',
    ]);
    if ($accountId === '') {
        $accountId = readEnvValue('CLOUDFLARE_ACCOUNT_ID');
    }

    $apiToken = extractFirstString($sources, [
        'api_token',
        'CLOUDFLARE_API_TOKEN',
        'apiToken',
        'cf_api_token',
        'CF_API_TOKEN',
        'token',
    ]);
    if ($apiToken === '') {
        $apiToken = readEnvValue('CLOUDFLARE_API_TOKEN');
    }

    $password = extractFirstString($sources, [
        'image_gen_password',
        'IMAGE_GEN_PASSWORD',
        'generation_password',
        'password',
    ]);
    if ($password === '') {
        $password = readEnvValue('IMAGE_GEN_PASSWORD');
    }

    return [
        'accountId' => $accountId,
        'apiToken' => $apiToken,
        'password' => $password,
        'error' => null,
    ];
}

function getCandidateDirs(): array
{
    $aboveWebroot = [];
    $inWebroot = [];

    if (isset($_SERVER['DOCUMENT_ROOT']) && is_string($_SERVER['DOCUMENT_ROOT']) && $_SERVER['DOCUMENT_ROOT'] !== '') {
        $docRoot = rtrim($_SERVER['DOCUMENT_ROOT'], "/\\");
        $parent1 = dirname($docRoot);
        if ($parent1 !== '' && $parent1 !== $docRoot) {
            $aboveWebroot[] = $parent1;
            $parent2 = dirname($parent1);
            if ($parent2 !== '' && $parent2 !== $parent1) {
                $aboveWebroot[] = $parent2;
            }
        }
    }

    foreach ([2, 3, 4] as $levelsUp) {
        $ancestor = dirname(__DIR__, $levelsUp);
        if ($ancestor !== '' && $ancestor !== '/' && $ancestor !== __DIR__) {
            $aboveWebroot[] = $ancestor;
        }
    }

    $home = readEnvValue('HOME');
    if ($home !== '') {
        $aboveWebroot[] = rtrim($home, "/\\");
    }

    $inWebroot[] = dirname(__DIR__);
    $inWebroot[] = __DIR__;

    return [
        'aboveWebroot' => array_values(array_unique($aboveWebroot)),
        'inWebroot' => array_values(array_unique($inWebroot)),
    ];
}

function resolveCloudflareConfig(): array
{
    $accountId = readEnvValue('CLOUDFLARE_ACCOUNT_ID');
    $apiToken = readEnvValue('CLOUDFLARE_API_TOKEN');
    $configPassword = readEnvValue('IMAGE_GEN_PASSWORD');
    $foundAnyFile = false;
    $foundFileName = null;
    $parseError = null;

    if ($accountId === '' || $apiToken === '' || $configPassword === '') {
        $accountId = $accountId !== '' ? $accountId : extractFirstString([], ['CLOUDFLARE_ACCOUNT_ID', 'CF_ACCOUNT_ID']);
        $apiToken = $apiToken !== '' ? $apiToken : extractFirstString([], ['CLOUDFLARE_API_TOKEN', 'CF_API_TOKEN']);
        $configPassword = $configPassword !== '' ? $configPassword : extractFirstString([], ['IMAGE_GEN_PASSWORD']);
    }

    if ($accountId === '' || $apiToken === '' || $configPassword === '') {
        $dirs = getCandidateDirs();
        $phpNames = ['cloudflare-config.php', 'cloudconfig.php', 'cloud-config.php', 'cloudflare.config.php'];

        foreach ($dirs['aboveWebroot'] as $dir) {
            foreach ($phpNames as $fileName) {
                $path = $dir . DIRECTORY_SEPARATOR . $fileName;
                if (@is_file($path) && @is_readable($path)) {
                    $foundAnyFile = true;
                    $foundFileName = $fileName;
                    $parsed = loadPhpConfigFile($path);
                    if ($parsed['error'] !== null && $parseError === null) {
                        $parseError = "{$fileName}: {$parsed['error']}";
                    }
                    if ($accountId === '' && $parsed['accountId'] !== '') {
                        $accountId = $parsed['accountId'];
                    }
                    if ($apiToken === '' && $parsed['apiToken'] !== '') {
                        $apiToken = $parsed['apiToken'];
                    }
                    if ($configPassword === '' && isset($parsed['password']) && $parsed['password'] !== '') {
                        $configPassword = $parsed['password'];
                    }
                    if ($accountId !== '' && $apiToken !== '' && $configPassword !== '') {
                        break 2;
                    }
                }
            }

            if ($accountId === '' || $apiToken === '' || $configPassword === '') {
                $envPath = $dir . DIRECTORY_SEPARATOR . '.env';
                if (@is_file($envPath) && @is_readable($envPath)) {
                    $foundAnyFile = true;
                    $foundFileName = '.env';
                    $parsedEnv = parseSimpleEnvFile($envPath);
                    if ($accountId === '' && isset($parsedEnv['CLOUDFLARE_ACCOUNT_ID'])) {
                        $accountId = trim($parsedEnv['CLOUDFLARE_ACCOUNT_ID']);
                    }
                    if ($apiToken === '' && isset($parsedEnv['CLOUDFLARE_API_TOKEN'])) {
                        $apiToken = trim($parsedEnv['CLOUDFLARE_API_TOKEN']);
                    }
                    if ($configPassword === '' && isset($parsedEnv['IMAGE_GEN_PASSWORD'])) {
                        $configPassword = trim($parsedEnv['IMAGE_GEN_PASSWORD']);
                    }
                    if ($accountId !== '' && $apiToken !== '' && $configPassword !== '') {
                        break;
                    }
                }
            }
        }

        if ($accountId === '' || $apiToken === '' || $configPassword === '') {
            foreach ($dirs['inWebroot'] as $dir) {
                foreach ($phpNames as $fileName) {
                    $path = $dir . DIRECTORY_SEPARATOR . $fileName;
                    if (@is_file($path) && @is_readable($path)) {
                        $foundAnyFile = true;
                        $foundFileName = $fileName;
                        $parsed = loadPhpConfigFile($path);
                        if ($parsed['error'] !== null && $parseError === null) {
                            $parseError = "{$fileName}: {$parsed['error']}";
                        }
                        if ($accountId === '' && $parsed['accountId'] !== '') {
                            $accountId = $parsed['accountId'];
                        }
                        if ($apiToken === '' && $parsed['apiToken'] !== '') {
                            $apiToken = $parsed['apiToken'];
                        }
                        if ($configPassword === '' && isset($parsed['password']) && $parsed['password'] !== '') {
                            $configPassword = $parsed['password'];
                        }
                        if ($accountId !== '' && $apiToken !== '' && $configPassword !== '') {
                            break 2;
                        }
                    }
                }
            }
        }
    }

    if ($accountId === '' || $apiToken === '') {
        $hint = $parseError;
        if ($hint === null) {
            $hint = $foundAnyFile
                ? "Found {$foundFileName}, but it is missing account_id or api_token (use return ['account_id' => '...', 'api_token' => '...']; or define CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN)."
                : 'No readable cloudflare-config.php or cloudconfig.php found above public_html or inside /imageblocks/ (and server env vars are not set).';
        }
        return [
            'creds' => null,
            'password' => $configPassword,
            'hint' => $hint,
        ];
    }

    if (!preg_match('/^[a-zA-Z0-9_-]{8,64}$/', $accountId)) {
        return [
            'creds' => null,
            'password' => $configPassword,
            'hint' => 'CLOUDFLARE_ACCOUNT_ID format looks invalid (expected your 32-character Cloudflare Account ID without spaces or quotes).',
        ];
    }

    return [
        'creds' => [
            'accountId' => $accountId,
            'apiToken' => $apiToken,
        ],
        'password' => $configPassword,
        'hint' => null,
    ];
}

function clampInt($value, int $min, int $max, int $fallback): int
{
    if (!is_numeric($value)) {
        return $fallback;
    }
    $num = (int) round((float) $value);
    return max($min, min($max, $num));
}

function clampFloat($value, float $min, float $max, float $fallback): float
{
    if (!is_numeric($value)) {
        return $fallback;
    }
    $num = round((float) $value, 2);
    return max($min, min($max, $num));
}

function sanitizeImageMime(string $contentType): ?string
{
    $normalized = strtolower(trim(explode(';', $contentType)[0]));
    if ($normalized === 'image/png' || $normalized === 'image/jpeg' || $normalized === 'image/webp') {
        return $normalized;
    }
    return null;
}

function detectImageMimeFromBase64(string $base64): string
{
    if (strpos($base64, '/9j/') === 0) {
        return 'image/jpeg';
    }
    if (strpos($base64, 'iVBORw0KGgo') === 0) {
        return 'image/png';
    }
    if (strpos($base64, 'UklGR') === 0) {
        return 'image/webp';
    }
    return 'image/png';
}

function buildMultipartBody(array $fields): array
{
    $boundary = '----PromptForgeCF' . bin2hex(random_bytes(16));
    $body = '';
    foreach ($fields as $name => $value) {
        $safeName = str_replace(["\r", "\n", '"'], '', (string) $name);
        $body .= "--{$boundary}\r\n";
        $body .= "Content-Disposition: form-data; name=\"{$safeName}\"\r\n\r\n";
        $body .= (string) $value . "\r\n";
    }
    $body .= "--{$boundary}--\r\n";
    return [
        'contentType' => "multipart/form-data; boundary={$boundary}",
        'body' => $body,
    ];
}

function getGalleryDir(): string
{
    return __DIR__ . DIRECTORY_SEPARATOR . 'gallery';
}

function ensureGalleryDir(): bool
{
    $dir = getGalleryDir();
    if (is_dir($dir)) {
        return is_writable($dir);
    }
    return @mkdir($dir, 0755, true);
}

function getMimeForFilename(string $filename): string
{
    $lower = strtolower($filename);
    if (substr($lower, -4) === '.jpg' || substr($lower, -5) === '.jpeg') {
        return 'image/jpeg';
    }
    if (substr($lower, -5) === '.webp') {
        return 'image/webp';
    }
    return 'image/png';
}

function getExtForMime(string $mime): string
{
    if ($mime === 'image/jpeg') {
        return 'jpg';
    }
    if ($mime === 'image/webp') {
        return 'webp';
    }
    return 'png';
}

function resolveSafeGalleryPath(string $filename): ?string
{
    if ($filename === '' || !preg_match(GALLERY_FILENAME_REGEX, $filename)) {
        return null;
    }
    $galleryDir = getGalleryDir();
    $realDir = realpath($galleryDir);
    if ($realDir === false) {
        return null;
    }
    $candidate = $realDir . DIRECTORY_SEPARATOR . $filename;
    $realFile = realpath($candidate);
    if ($realFile === false) {
        return null;
    }
    if (strpos($realFile, $realDir . DIRECTORY_SEPARATOR) !== 0) {
        return null;
    }
    return $realFile;
}

function buildGalleryUrls(string $filename): array
{
    $encoded = rawurlencode($filename);
    return [
        'url' => "imagegen.php?action=image&file={$encoded}",
        'downloadUrl' => "imagegen.php?action=image&file={$encoded}&download=1",
    ];
}

function saveImageToGallery(string $binaryBytes, string $mime, array $meta): ?array
{
    if (!ensureGalleryDir()) {
        return null;
    }
    $galleryDir = getGalleryDir();
    $nowMs = (int) round(microtime(true) * 1000);
    $stamp = gmdate('Ymd_His');
    $rand = bin2hex(random_bytes(3));
    $id = "img_{$stamp}_{$rand}";
    $ext = getExtForMime($mime);
    $filename = "{$id}.{$ext}";
    $imagePath = $galleryDir . DIRECTORY_SEPARATOR . $filename;
    $sidecarPath = $galleryDir . DIRECTORY_SEPARATOR . "{$id}.json";

    if (@file_put_contents($imagePath, $binaryBytes, LOCK_EX) === false) {
        return null;
    }

    $sidecar = [
        'id' => $id,
        'filename' => $filename,
        'mime' => $mime,
        'prompt' => (string) ($meta['prompt'] ?? ''),
        'negativePrompt' => isset($meta['negativePrompt']) && $meta['negativePrompt'] !== null ? (string) $meta['negativePrompt'] : null,
        'model' => isset($meta['model']) ? (string) $meta['model'] : null,
        'modelName' => isset($meta['modelName']) ? (string) $meta['modelName'] : null,
        'width' => isset($meta['width']) ? (int) $meta['width'] : null,
        'height' => isset($meta['height']) ? (int) $meta['height'] : null,
        'seed' => isset($meta['seed']) ? (int) $meta['seed'] : null,
        'durationMs' => isset($meta['durationMs']) ? (int) $meta['durationMs'] : null,
        'sizeBytes' => strlen($binaryBytes),
        'createdAt' => $nowMs,
    ];

    $cleanSidecar = array_filter($sidecar, static function ($v): bool {
        return $v !== null;
    });

    @file_put_contents($sidecarPath, json_encode($cleanSidecar, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), LOCK_EX);

    return array_merge($cleanSidecar, buildGalleryUrls($filename));
}

function listGalleryItems(): array
{
    if (!ensureGalleryDir()) {
        return [];
    }
    $galleryDir = getGalleryDir();
    $entries = @scandir($galleryDir);
    if (!is_array($entries)) {
        return [];
    }

    $items = [];
    foreach ($entries as $entry) {
        if ($entry === '.' || $entry === '..' || !preg_match(GALLERY_FILENAME_REGEX, $entry)) {
            continue;
        }
        $safePath = resolveSafeGalleryPath($entry);
        if ($safePath === null || !is_file($safePath)) {
            continue;
        }
        $id = preg_replace('/\.(?:png|jpe?g|webp)$/i', '', $entry);
        $sidecarPath = dirname($safePath) . DIRECTORY_SEPARATOR . "{$id}.json";
        $parsed = [];
        if (is_file($sidecarPath) && is_readable($sidecarPath)) {
            $rawMeta = @file_get_contents($sidecarPath);
            if (is_string($rawMeta)) {
                $decoded = json_decode($rawMeta, true);
                if (is_array($decoded)) {
                    $parsed = $decoded;
                }
            }
        }

        $mtime = @filemtime($safePath);
        $fsize = @filesize($safePath);

        $item = [
            'id' => (isset($parsed['id']) && is_string($parsed['id']) && $parsed['id'] !== '') ? $parsed['id'] : $id,
            'filename' => $entry,
            'mime' => (isset($parsed['mime']) && is_string($parsed['mime'])) ? $parsed['mime'] : getMimeForFilename($entry),
            'prompt' => (isset($parsed['prompt']) && is_string($parsed['prompt'])) ? $parsed['prompt'] : $entry,
            'sizeBytes' => (isset($parsed['sizeBytes']) && is_numeric($parsed['sizeBytes'])) ? (int) $parsed['sizeBytes'] : (is_int($fsize) ? $fsize : 0),
            'createdAt' => (isset($parsed['createdAt']) && is_numeric($parsed['createdAt'])) ? (int) $parsed['createdAt'] : (is_int($mtime) ? $mtime * 1000 : 0),
        ];

        foreach (['negativePrompt', 'model', 'modelName'] as $strKey) {
            if (isset($parsed[$strKey]) && is_string($parsed[$strKey]) && $parsed[$strKey] !== '') {
                $item[$strKey] = $parsed[$strKey];
            }
        }
        foreach (['width', 'height', 'seed', 'durationMs'] as $intKey) {
            if (isset($parsed[$intKey]) && is_numeric($parsed[$intKey])) {
                $item[$intKey] = (int) $parsed[$intKey];
            }
        }

        $items[] = array_merge($item, buildGalleryUrls($entry));
    }

    usort($items, static function (array $a, array $b): int {
        return ($b['createdAt'] ?? 0) <=> ($a['createdAt'] ?? 0);
    });

    return $items;
}

function resolveAuthFilePath(): string
{
    $dirs = getCandidateDirs();
    foreach ($dirs['aboveWebroot'] as $dir) {
        $candidate = $dir . DIRECTORY_SEPARATOR . '.imagegen-auth.php';
        if (@is_file($candidate) && @is_readable($candidate)) {
            return $candidate;
        }
        if (@is_dir($dir) && @is_writable($dir)) {
            return $candidate;
        }
    }
    return __DIR__ . DIRECTORY_SEPARATOR . '.imagegen-auth.php';
}

function readAuthStore(): array
{
    $dirs = getCandidateDirs();
    $paths = [];
    foreach ($dirs['aboveWebroot'] as $dir) {
        $paths[] = $dir . DIRECTORY_SEPARATOR . '.imagegen-auth.php';
    }
    $paths[] = __DIR__ . DIRECTORY_SEPARATOR . '.imagegen-auth.php';

    foreach (array_unique($paths) as $path) {
        if (@is_file($path) && @is_readable($path)) {
            ob_start();
            try {
                $data = @include $path;
                if (is_array($data)) {
                    return $data;
                }
            } catch (\Throwable $e) {
                // Ignore corrupted file
            } finally {
                ob_end_clean();
            }
        }
    }
    return [];
}

function writeAuthStore(array $data): bool
{
    $path = resolveAuthFilePath();
    $php = "<?php\nreturn " . var_export($data, true) . ";\n";
    return @file_put_contents($path, $php, LOCK_EX) !== false;
}

function getOrCreateHmacSecret(): string
{
    $envSecret = readEnvValue('SESSION_SECRET');
    if ($envSecret !== '') {
        return hash('sha256', $envSecret, true);
    }
    $store = readAuthStore();
    if (isset($store['hmacSecret']) && is_string($store['hmacSecret']) && strlen($store['hmacSecret']) >= 32) {
        return hash('sha256', $store['hmacSecret'], true);
    }
    $secretHex = bin2hex(random_bytes(32));
    $store['hmacSecret'] = $secretHex;
    writeAuthStore($store);
    return hash('sha256', $secretHex, true);
}

function isImageGenPasswordConfigured(array $resolvedConfig): bool
{
    if (isset($resolvedConfig['password']) && is_string($resolvedConfig['password']) && $resolvedConfig['password'] !== '') {
        return true;
    }
    $store = readAuthStore();
    return isset($store['passwordHash']) && is_string($store['passwordHash']) && $store['passwordHash'] !== '';
}

function verifyImageGenPassword(string $candidate, array $resolvedConfig): bool
{
    if (isset($resolvedConfig['password']) && is_string($resolvedConfig['password']) && $resolvedConfig['password'] !== '') {
        return hash_equals($resolvedConfig['password'], $candidate);
    }
    $store = readAuthStore();
    $hash = $store['passwordHash'] ?? '';
    if (!is_string($hash) || $hash === '') {
        return false;
    }
    return password_verify($candidate, $hash);
}

function createAuthToken(): string
{
    $exp = (int) round(microtime(true) * 1000) + AUTH_TOKEN_TTL_MS;
    $nonce = bin2hex(random_bytes(12));
    $payload = "{$exp}.{$nonce}";
    $sig = hash_hmac('sha256', $payload, getOrCreateHmacSecret());
    return "{$payload}.{$sig}";
}

function extractRequestToken(): string
{
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if (is_string($auth) && stripos($auth, 'Bearer ') === 0) {
        return trim(substr($auth, 7));
    }
    $alt = $_SERVER['HTTP_X_IMAGEGEN_TOKEN'] ?? '';
    if (is_string($alt) && trim($alt) !== '') {
        return trim($alt);
    }
    return '';
}

function verifyAuthToken(string $token): bool
{
    if ($token === '') {
        return false;
    }
    $parts = explode('.', $token);
    if (count($parts) !== 3) {
        return false;
    }
    [$expStr, $nonce, $sig] = $parts;
    if (!preg_match('/^\d+$/', $expStr) || !preg_match('/^[a-f0-9]+$/', $nonce) || !preg_match('/^[a-f0-9]{64}$/', $sig)) {
        return false;
    }
    $nowMs = (int) round(microtime(true) * 1000);
    if ((int) $expStr < $nowMs) {
        return false;
    }
    $expected = hash_hmac('sha256', "{$expStr}.{$nonce}", getOrCreateHmacSecret());
    return hash_equals($expected, $sig);
}

function requireImageGenAuth(): void
{
    if (!verifyAuthToken(extractRequestToken())) {
        sendJson(401, [
            'error' => 'Image generation is locked. Enter the password to unlock.',
            'code' => 'AUTH_REQUIRED',
        ]);
    }
}

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$action = isset($_GET['action']) && is_string($_GET['action']) ? $_GET['action'] : '';

if ($method === 'GET' && $action === 'auth_status') {
    $resolved = resolveCloudflareConfig();
    sendJson(200, [
        'hasPassword' => isImageGenPasswordConfigured($resolved),
        'unlocked' => verifyAuthToken(extractRequestToken()),
    ]);
}

if ($method === 'POST' && $action === 'auth_setup') {
    $resolved = resolveCloudflareConfig();
    if (isImageGenPasswordConfigured($resolved)) {
        sendJson(409, ['error' => 'Password is already configured. Please unlock instead.']);
    }
    $raw = file_get_contents('php://input', false, null, 0, 1024);
    $body = is_string($raw) ? json_decode($raw, true) : null;
    $pw = is_array($body) && isset($body['password']) && is_string($body['password']) ? trim($body['password']) : '';
    if (strlen($pw) < 4 || strlen($pw) > 128) {
        sendJson(400, ['error' => 'Password must be between 4 and 128 characters.']);
    }
    $store = readAuthStore();
    $store['passwordHash'] = password_hash($pw, PASSWORD_DEFAULT);
    if (!isset($store['hmacSecret']) || !is_string($store['hmacSecret']) || strlen($store['hmacSecret']) < 32) {
        $store['hmacSecret'] = bin2hex(random_bytes(32));
    }
    if (!writeAuthStore($store)) {
        sendJson(500, ['error' => 'Unable to persist password configuration on this server.']);
    }
    sendJson(200, [
        'unlocked' => true,
        'hasPassword' => true,
        'token' => createAuthToken(),
    ]);
}

if ($method === 'POST' && $action === 'unlock') {
    $resolved = resolveCloudflareConfig();
    if (!isImageGenPasswordConfigured($resolved)) {
        sendJson(409, ['error' => 'No password configured yet. Please set a password first.']);
    }
    $raw = file_get_contents('php://input', false, null, 0, 1024);
    $body = is_string($raw) ? json_decode($raw, true) : null;
    $pw = is_array($body) && isset($body['password']) && is_string($body['password']) ? trim($body['password']) : '';
    if ($pw === '') {
        sendJson(400, ['error' => 'Password is required.']);
    }
    if (!verifyImageGenPassword($pw, $resolved)) {
        sendJson(401, ['error' => 'Incorrect password.']);
    }
    sendJson(200, [
        'unlocked' => true,
        'hasPassword' => true,
        'token' => createAuthToken(),
    ]);
}

if ($method === 'GET' && ($action === 'models' || $action === '')) {
    $resolved = resolveCloudflareConfig();
    $payload = [
        'configured' => $resolved['creds'] !== null,
        'models' => array_values($MODEL_CATALOG),
        'hasPassword' => isImageGenPasswordConfigured($resolved),
        'runtime' => 'php',
    ];
    if ($resolved['hint'] !== null) {
        $payload['configHint'] = $resolved['hint'];
    }
    sendJson(200, $payload);
}

if ($method === 'GET' && $action === 'gallery') {
    requireImageGenAuth();
    $items = listGalleryItems();
    sendJson(200, [
        'items' => $items,
        'total' => count($items),
        'folder' => 'gallery',
    ]);
}

if ($method === 'GET' && $action === 'image') {
    requireImageGenAuth();
    $fileParam = isset($_GET['file']) && is_string($_GET['file']) ? $_GET['file'] : '';
    $safePath = resolveSafeGalleryPath($fileParam);
    if ($safePath === null || !is_file($safePath) || !is_readable($safePath)) {
        sendJson(404, ['error' => 'Image not found.']);
    }
    $mime = getMimeForFilename($fileParam);
    $size = @filesize($safePath);
    http_response_code(200);
    header('Content-Type: ' . $mime);
    header('Cache-Control: private, max-age=3600');
    if (is_int($size)) {
        header('Content-Length: ' . $size);
    }
    if (isset($_GET['download']) && $_GET['download'] === '1') {
        $safeDownloadName = basename($safePath);
        header('Content-Disposition: attachment; filename="' . $safeDownloadName . '"');
    }
    readfile($safePath);
    exit;
}

if (($method === 'DELETE') || ($method === 'POST' && $action === 'delete')) {
    requireImageGenAuth();
    $fileParam = isset($_GET['file']) && is_string($_GET['file']) ? $_GET['file'] : '';
    if ($fileParam === '' && $method === 'POST') {
        $delRaw = file_get_contents('php://input', false, null, 0, 4096);
        $delJson = is_string($delRaw) ? json_decode($delRaw, true) : null;
        if (is_array($delJson)) {
            $fileParam = (string) ($delJson['filename'] ?? $delJson['file'] ?? '');
        }
    }
    $safePath = resolveSafeGalleryPath($fileParam);
    if ($safePath === null || !is_file($safePath)) {
        sendJson(404, ['error' => 'Image not found.']);
    }
    if (!@unlink($safePath)) {
        sendJson(500, ['error' => 'Failed to delete image from gallery folder.']);
    }
    $id = preg_replace('/\.(?:png|jpe?g|webp)$/i', '', basename($safePath));
    $sidecarPath = dirname($safePath) . DIRECTORY_SEPARATOR . "{$id}.json";
    if (is_file($sidecarPath)) {
        @unlink($sidecarPath);
    }
    sendJson(200, ['deleted' => true, 'filename' => basename($safePath)]);
}

if ($method !== 'POST') {
    sendJson(405, ['error' => 'Method not allowed.']);
}

requireImageGenAuth();

if (!function_exists('curl_init')) {
    sendJson(500, ['error' => 'PHP cURL extension is required on this server.']);
}

$resolved = resolveCloudflareConfig();
$creds = $resolved['creds'];
if ($creds === null) {
    sendJson(503, [
        'error' => $resolved['hint'] ?: 'Cloudflare Workers AI is not configured on this PHP server.',
        'code' => 'NOT_CONFIGURED',
    ]);
}

$contentLength = isset($_SERVER['CONTENT_LENGTH']) ? (int) $_SERVER['CONTENT_LENGTH'] : 0;
if ($contentLength > MAX_REQUEST_BYTES) {
    sendJson(413, ['error' => 'Request payload too large.']);
}

$rawInput = file_get_contents('php://input', false, null, 0, MAX_REQUEST_BYTES + 1);
if (!is_string($rawInput) || strlen($rawInput) > MAX_REQUEST_BYTES) {
    sendJson(400, ['error' => 'Invalid or oversized request body.']);
}

$rawBody = json_decode($rawInput, true);
if (!is_array($rawBody)) {
    sendJson(400, ['error' => 'Request body must be valid JSON.']);
}

$model = $rawBody['model'] ?? null;
if (!is_string($model) || !isset($MODEL_CATALOG[$model])) {
    sendJson(400, ['error' => 'Selected model is not in the supported Cloudflare Workers AI catalog.']);
}
$modelDef = $MODEL_CATALOG[$model];

$prompt = $rawBody['prompt'] ?? null;
if (!is_string($prompt)) {
    sendJson(400, ['error' => 'Prompt must be a text string.']);
}
$cleanPrompt = trim($prompt);
if ($cleanPrompt === '') {
    sendJson(400, ['error' => 'Prompt cannot be empty.']);
}
if (strlen($cleanPrompt) > MAX_PROMPT_LENGTH) {
    sendJson(400, ['error' => 'Prompt exceeds maximum allowed length.']);
}

$cleanNegativePrompt = null;
if (isset($rawBody['negativePrompt']) && is_string($rawBody['negativePrompt'])) {
    $trimmedNeg = trim($rawBody['negativePrompt']);
    if ($trimmedNeg !== '') {
        $cleanNegativePrompt = substr($trimmedNeg, 0, MAX_NEGATIVE_PROMPT_LENGTH);
    }
}

$safeWidth = (int) (round(clampInt($rawBody['width'] ?? 1024, 256, 1536, 1024) / 16) * 16);
$safeHeight = (int) (round(clampInt($rawBody['height'] ?? 1024, 256, 1536, 1024) / 16) * 16);
$safeSteps = clampInt($rawBody['steps'] ?? $modelDef['defaultSteps'], $modelDef['minSteps'], $modelDef['maxSteps'], $modelDef['defaultSteps']);
$safeGuidance = clampFloat($rawBody['guidance'] ?? $modelDef['defaultGuidance'], 1.0, 20.0, (float) $modelDef['defaultGuidance']);

$safeSeed = null;
if (isset($rawBody['seed']) && $rawBody['seed'] !== '' && $rawBody['seed'] !== null) {
    if (!is_numeric($rawBody['seed'])) {
        sendJson(400, ['error' => 'Seed must be an integer between 0 and 4294967295.']);
    }
    $seedFloat = (float) $rawBody['seed'];
    $seedInt = (int) $seedFloat;
    if ((float) $seedInt !== $seedFloat || $seedInt < 0 || $seedInt > 4294967295) {
        sendJson(400, ['error' => 'Seed must be an integer between 0 and 4294967295.']);
    }
    $safeSeed = $seedInt;
}

$requestHeaders = [
    'Authorization: Bearer ' . $creds['apiToken'],
];

if ($modelDef['inputFormat'] === 'multipart') {
    $fields = ['prompt' => $cleanPrompt];
    if ($modelDef['supportsDimensions']) {
        $fields['width'] = (string) $safeWidth;
        $fields['height'] = (string) $safeHeight;
    }
    if ($modelDef['supportsSteps']) {
        $fields[$modelDef['stepsParamName']] = (string) $safeSteps;
    }
    $multipart = buildMultipartBody($fields);
    $requestBody = $multipart['body'];
    $requestHeaders[] = 'Content-Type: ' . $multipart['contentType'];
} else {
    $payload = ['prompt' => $cleanPrompt];
    if ($modelDef['supportsDimensions']) {
        $payload['width'] = $safeWidth;
        $payload['height'] = $safeHeight;
    }
    if ($modelDef['supportsSteps']) {
        $payload[$modelDef['stepsParamName']] = $safeSteps;
    }
    if ($modelDef['supportsGuidance']) {
        $payload['guidance'] = $safeGuidance;
    }
    if ($modelDef['supportsNegativePrompt'] && $cleanNegativePrompt !== null) {
        $payload['negative_prompt'] = $cleanNegativePrompt;
    }
    if ($modelDef['supportsSeed'] && $safeSeed !== null) {
        $payload['seed'] = $safeSeed;
    }
    $requestBody = json_encode($payload, JSON_UNESCAPED_SLASHES);
    if (!is_string($requestBody)) {
        sendJson(400, ['error' => 'Failed to encode generation request.']);
    }
    $requestHeaders[] = 'Content-Type: application/json';
}

$endpoint = sprintf(
    'https://api.cloudflare.com/client/v4/accounts/%s/ai/run/%s',
    rawurlencode($creds['accountId']),
    $modelDef['id']
);

$startedAt = microtime(true);
$ch = curl_init($endpoint);
if ($ch === false) {
    sendJson(500, ['error' => 'Failed to initialize HTTP client.']);
}

$responseSizeExceeded = false;
$responseChunks = '';

curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $requestBody,
    CURLOPT_HTTPHEADER => $requestHeaders,
    CURLOPT_RETURNTRANSFER => false,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => REQUEST_TIMEOUT_SECONDS,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_WRITEFUNCTION => function ($chHandle, string $chunk) use (&$responseChunks, &$responseSizeExceeded): int {
        $len = strlen($chunk);
        if (strlen($responseChunks) + $len > MAX_RESPONSE_BYTES) {
            $responseSizeExceeded = true;
            return 0;
        }
        $responseChunks .= $chunk;
        return $len;
    },
]);

$execOk = curl_exec($ch);
$curlErrno = curl_errno($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
$respContentType = (string) (curl_getinfo($ch, CURLINFO_CONTENT_TYPE) ?: '');
curl_close($ch);

if ($responseSizeExceeded) {
    sendJson(502, ['error' => 'Received oversized image payload from Cloudflare Workers AI.']);
}

if ($execOk === false) {
    if ($curlErrno === CURLE_OPERATION_TIMEDOUT) {
        sendJson(504, ['error' => 'Image generation timed out waiting for Cloudflare Workers AI.']);
    }
    sendJson(502, ['error' => 'Failed to connect to Cloudflare Workers AI.']);
}

if ($httpCode < 200 || $httpCode >= 300) {
    $friendly = "Cloudflare Workers AI returned HTTP {$httpCode}.";
    if (stripos($respContentType, 'application/json') !== false) {
        $errJson = json_decode($responseChunks, true);
        $apiMsg = is_array($errJson) ? ($errJson['errors'][0]['message'] ?? null) : null;
        if (is_string($apiMsg) && trim($apiMsg) !== '') {
            $friendly = substr(trim($apiMsg), 0, 300);
        }
    }
    $outStatus = ($httpCode >= 400 && $httpCode < 600) ? $httpCode : 502;
    sendJson($outStatus, ['error' => $friendly]);
}

$durationMs = (int) round((microtime(true) - $startedAt) * 1000);
$directMime = sanitizeImageMime($respContentType);

if ($directMime !== null) {
    if ($responseChunks === '') {
        sendJson(502, ['error' => 'Received empty image payload from Cloudflare Workers AI.']);
    }
    $base64 = base64_encode($responseChunks);
    $savedItem = saveImageToGallery($responseChunks, $directMime, [
        'prompt' => $cleanPrompt,
        'negativePrompt' => $cleanNegativePrompt,
        'model' => $modelDef['id'],
        'modelName' => $modelDef['name'],
        'width' => $modelDef['supportsDimensions'] ? $safeWidth : null,
        'height' => $modelDef['supportsDimensions'] ? $safeHeight : null,
        'seed' => $modelDef['supportsSeed'] ? $safeSeed : null,
        'durationMs' => $durationMs,
    ]);
    $resPayload = [
        'imageUrl' => "data:{$directMime};base64,{$base64}",
        'model' => $modelDef['id'],
        'modelName' => $modelDef['name'],
        'durationMs' => $durationMs,
    ];
    if ($modelDef['supportsDimensions']) {
        $resPayload['width'] = $safeWidth;
        $resPayload['height'] = $safeHeight;
    }
    if ($modelDef['supportsSeed'] && $safeSeed !== null) {
        $resPayload['seed'] = $safeSeed;
    }
    if ($savedItem !== null) {
        $resPayload['galleryItem'] = $savedItem;
    }
    sendJson(200, $resPayload);
}

$json = json_decode($responseChunks, true);
$rawImage = is_array($json) ? ($json['result']['image'] ?? null) : null;
if (!is_string($rawImage) || trim($rawImage) === '') {
    $apiMsg = is_array($json) ? ($json['errors'][0]['message'] ?? null) : null;
    sendJson(502, [
        'error' => (is_string($apiMsg) && trim($apiMsg) !== '')
            ? substr(trim($apiMsg), 0, 300)
            : 'Cloudflare Workers AI did not return an image payload.',
    ]);
}

$cleanedBase64 = trim((string) preg_replace('/^data:image\/(?:png|jpeg|webp);base64,/i', '', $rawImage));
if ($cleanedBase64 === '' || !preg_match('/^[A-Za-z0-9+\/=\r\n]+$/', $cleanedBase64)) {
    sendJson(502, ['error' => 'Received invalid image encoding from Cloudflare Workers AI.']);
}

$detectedMime = detectImageMimeFromBase64($cleanedBase64);
$decodedBytes = base64_decode($cleanedBase64, true);
$savedItem = is_string($decodedBytes) && $decodedBytes !== ''
    ? saveImageToGallery($decodedBytes, $detectedMime, [
        'prompt' => $cleanPrompt,
        'negativePrompt' => $cleanNegativePrompt,
        'model' => $modelDef['id'],
        'modelName' => $modelDef['name'],
        'width' => $modelDef['supportsDimensions'] ? $safeWidth : null,
        'height' => $modelDef['supportsDimensions'] ? $safeHeight : null,
        'seed' => $modelDef['supportsSeed'] ? $safeSeed : null,
        'durationMs' => $durationMs,
    ])
    : null;

$resPayload = [
    'imageUrl' => "data:{$detectedMime};base64,{$cleanedBase64}",
    'model' => $modelDef['id'],
    'modelName' => $modelDef['name'],
    'durationMs' => $durationMs,
];
if ($modelDef['supportsDimensions']) {
    $resPayload['width'] = $safeWidth;
    $resPayload['height'] = $safeHeight;
}
if ($modelDef['supportsSeed'] && $safeSeed !== null) {
    $resPayload['seed'] = $safeSeed;
}
if ($savedItem !== null) {
    $resPayload['galleryItem'] = $savedItem;
}
sendJson(200, $resPayload);
