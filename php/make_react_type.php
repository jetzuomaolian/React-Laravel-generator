<?php
header('Content-Type: application/json; charset=utf-8');

$returnCode=0;
$result='unknown';


$data = json_decode(file_get_contents('php://input'), true);

$project = $data['project'] ?? '';
$frontend = $data['frontend'] ?? '';
$backend = $data['backend'] ?? '';
$model = $data['model'] ?? '';
$modelContent=$data['modelContent'] ?? '';

$frontendPath = $project.$frontend.'/src/types';
$typeFile=$model.'.ts';
$fullFileName=$frontendPath.'/'.$typeFile;

if (!is_dir($frontendPath)) {
    mkdir($frontendPath, 0755, true);
}

if (file_exists($fullFileName)){
    $returnCode = 1;
    $result = 'type文件已经存在';

    echo json_encode([
        'success' => $returnCode === 0,
        'message' => $result,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

//新建type文件
file_put_contents($fullFileName, $modelContent);
$result='创建type文件成功';

echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);