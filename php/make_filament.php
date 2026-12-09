
<?php

header('Content-Type: application/json; charset=utf-8');

// 接收前端参数
$data = json_decode(file_get_contents('php://input'), true);

$project  = $data['project'] ?? '';
$frontend = $data['frontend'] ?? '';
$backend  = $data['backend'] ?? '';
$model    = $data['model'] ?? '';

// 检查必要参数
if (empty($project) || empty($backend) || empty($model)) {
    echo json_encode([
        'success' => false,
        'message' => 'Missing required parameters.',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// 拼接 Laravel 后端目录
$fullBackend = rtrim($project, '/\\')
    . DIRECTORY_SEPARATOR
    . trim($backend, '/\\');

// 检查后端目录
if (!is_dir($fullBackend)) {
    echo json_encode([
        'success' => false,
        'message' => 'Backend directory not found: ' . $fullBackend,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// 检查 Artisan 文件
if (!file_exists($fullBackend . DIRECTORY_SEPARATOR . 'artisan')) {
    echo json_encode([
        'success' => false,
        'message' => 'Artisan file not found!',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// 检查模型名称
if (!preg_match('/^[A-Za-z][A-Za-z0-9_]*$/', $model)) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid model name.',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// 执行 Filament Resource 生成命令
$command = 'cd /d ' . escapeshellarg($fullBackend)
    . ' && php artisan make:filament-resource '
    . escapeshellarg($model)
    . ' --record-title-attribute=id'
    . ' --generate'
    . ' --no-interaction'
    . ' 2>&1';

// 执行命令
$output = [];
$returnCode = 0;

exec($command, $output, $returnCode);

// 整理执行结果
$result = implode("\n", $output);

// 返回 JSON
echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
    'backend' => $fullBackend,
    'returnCode' => $returnCode,
], JSON_UNESCAPED_UNICODE);
