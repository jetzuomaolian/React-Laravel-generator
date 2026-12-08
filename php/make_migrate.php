<?php
header('Content-Type: application/json; charset=utf-8');

$data = json_decode(file_get_contents('php://input'), true);

$project = $data['project'] ?? '';
$frontend = $data['frontend'] ?? '';
$backend = $data['backend'] ?? '';

$fullBackend = $project.$backend;


// 执行 Artisan 命令
$command = 'cd ' . escapeshellarg($fullBackend)
    . ' && php artisan migrate'
    . ' 2>&1';

$output = [];
$returnCode = 0;

exec($command, $output, $returnCode);

$result = implode("\n", $output);

echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);