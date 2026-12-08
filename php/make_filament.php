<?php
header('Content-Type: application/json; charset=utf-8');

$data = json_decode(file_get_contents('php://input'), true);

$project = $data['project'] ?? '';
$frontend = $data['frontend'] ?? '';
$backend = $data['backend'] ?? '';
$model = $data['model'] ?? '';

$fullBackend = $project . $backend;

// 执行 Artisan 命令
$command = 'cd ' . escapeshellarg($fullBackend)
    . ' && php artisan make:filament-resource '
    . escapeshellarg($model)
    . ' 2>&1';

$output = [];
$returnCode = 0;

exec($command, $output, $returnCode);

// 返回执行结果
$result = implode("\n", $output);

echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);