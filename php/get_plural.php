<?php
header('Content-Type: application/json; charset=utf-8');

$returnCode=0;
$result='unknown';


$data = json_decode(file_get_contents('php://input'), true);

$project = $data['project'] ?? '';
$frontend = $data['frontend'] ?? '';
$backend = $data['backend'] ?? '';
$model = $data['model'] ?? '';

$backendPath = $project.$backend;

require_once $backendPath . '/vendor/autoload.php';
use Illuminate\Support\Str;

$modelPluralName=Str::plural($model); // Products


echo json_encode([
    'success' => $returnCode === 0,
    'message' => $modelPluralName,
], JSON_UNESCAPED_UNICODE);