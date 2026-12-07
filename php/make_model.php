<?php
header('Content-Type: application/json; charset=utf-8');

$data = json_decode(file_get_contents('php://input'), true);

$project = $data['project'] ?? '';
$frontend = $data['frontend'] ?? '';
$backend = $data['backend'] ?? '';
$model = $data['model'] ?? '';

$fullBackend = $project.$backend;

// 执行 Artisan 命令
$command = 'cd ' . escapeshellarg($fullBackend)
    . ' && php artisan make:model '
    . escapeshellarg($model)
    . ' -m 2>&1';

$output = [];
$returnCode = 0;

exec($command, $output, $returnCode);

// 返回执行结果
$result = implode("\n", $output);

preg_match('/Model\s*\[(.*?)\]\s*created successfully/i', $result, $modelMatch);

preg_match('/Migration\s*\[(.*?)\]\s*created successfully/i', $result, $migrationMatch);


// 获取文件名（不包含路径）
$modelPath = $modelMatch[1] ?? '';
$migrationPath = $migrationMatch[1] ?? '';

$modelFile = basename($modelPath);
$migrationFile = basename($migrationPath);



echo json_encode([
    'success' => $returnCode === 0,
    'model_file' => $modelFile,
    'migration_file' => $migrationFile,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);