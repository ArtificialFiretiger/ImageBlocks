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

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

const MAX_REQUEST_BYTES = 65536;
const MAX_PROMPT_LENGTH = 4000;
const MAX_NEGATIVE_PROMPT_LENGTH = 1000;
const MAX_RESPONSE_BYTES = 20971520; // 20 MB
const REQUEST_TIMEOUT_SECONDS = 60;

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

    return [
        'accountId' => $accountId,
        'apiToken' => $apiToken,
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
    $foundAnyFile = false;
    $foundFileName = null;
    $parseError = null;

    if ($accountId === '' || $apiToken === '') {
        // Check well-known constants if defined globally
        $accountId = $accountId !== '' ? $accountId : extractFirstString([], ['CLOUDFLARE_ACCOUNT_ID', 'CF_ACCOUNT_ID']);
        $apiToken = $apiToken !== '' ? $apiToken : extractFirstString([], ['CLOUDFLARE_API_TOKEN', 'CF_API_TOKEN']);
    }

    if ($accountId === '' || $apiToken === '') {
        $dirs = getCandidateDirs();
        $phpNames = ['cloudflare-config.php', 'cloudconfig.php', 'cloud-config.php', 'cloudflare.config.php'];

        // 1. Prefer PHP config or .env safely ABOVE webroot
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
                    if ($accountId !== '' && $apiToken !== '') {
                        break 2;
                    }
                }
            }

            if ($accountId === '' || $apiToken === '') {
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
                    if ($accountId !== '' && $apiToken !== '') {
                        break;
                    }
                }
            }
        }

        // 2. If host enforces open_basedir inside webroot, also allow .php config files (never .env) in webroot
        if ($accountId === '' || $apiToken === '') {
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
                        if ($accountId !== '' && $apiToken !== '') {
                            break 2;
                        }
                    }
                }
            }
        }
    }

    if ($accountId === '' || $apiToken === '') {
        if ($parseError !== null) {
            return [
                'creds' => null,
                'hint' => $parseError,
            ];
        }
        if ($foundAnyFile) {
            return [
                'creds' => null,
                'hint' => "Found {$foundFileName}, but it is missing account_id or api_token (use return ['account_id' => '...', 'api_token' => '...']; or define CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN).",
            ];
        }
        return [
            'creds' => null,
            'hint' => 'No readable cloudflare-config.php or cloudconfig.php found above public_html or inside /imageblocks/ (and server env vars are not set).',
        ];
    }

    if (!preg_match('/^[a-zA-Z0-9_-]{8,64}$/', $accountId)) {
        return [
            'creds' => null,
            'hint' => 'CLOUDFLARE_ACCOUNT_ID format looks invalid (expected your 32-character Cloudflare Account ID without spaces or quotes).',
        ];
    }

    return [
        'creds' => [
            'accountId' => $accountId,
            'apiToken' => $apiToken,
        ],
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

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$action = isset($_GET['action']) && is_string($_GET['action']) ? $_GET['action'] : '';

if ($method === 'GET' && ($action === 'models' || $action === '')) {
    $resolved = resolveCloudflareConfig();
    $payload = [
        'configured' => $resolved['creds'] !== null,
        'models' => array_values($MODEL_CATALOG),
        'runtime' => 'php',
    ];
    if ($resolved['hint'] !== null) {
        $payload['configHint'] = $resolved['hint'];
    }
    sendJson(200, $payload);
}

if ($method !== 'POST') {
    sendJson(405, ['error' => 'Method not allowed.']);
}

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
sendJson(200, $resPayload);
