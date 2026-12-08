<?php
header('Content-Type: application/json; charset=utf-8');

$returnCode=0;
$result='unknown';


$data = json_decode(file_get_contents('php://input'), true);

$project = $data['project'] ?? '';
$frontend = $data['frontend'] ?? '';
$backend = $data['backend'] ?? '';
$modelFileName = $data['modelFileName'] ?? '';
$migrationFileName = $data['migrationFileName'] ?? '';
$modelContent = $data['modelContent'] ?? '';
$migrationContent = $data['migrationContent'] ?? '';

$migrationFullFileName=$project.$backend.'/database/migrations/'.$migrationFileName;
$modelFullFileName =$project.$backend.'/app/Models/'.$modelFileName;
//$fullBackend = $project.$backend;

if((!$modelContent)||(!$migrationContent))
{
    $returnCode=1;
    $result='模型内容为空或者迁移表内容为空';

}

if(!$returnCode){
    if (!file_exists($migrationFullFileName) || !file_exists($modelFullFileName)) {
        $returnCode = 1;
        $result = '模型文件或者迁移表文件不存在';
    }
    else
    {
        $content = file_get_contents($migrationFullFileName);
        $content = str_replace(
            '$table->timestamps();',
            $migrationContent . "\n\n            \$table->timestamps();",
            $content
        );
        file_put_contents($migrationFullFileName, $content);


        $content = file_get_contents($modelFullFileName);
        $content = preg_replace(
            '/(class\s+\w+\s+extends\s+Model\s*\{\s*)\/\/(\s*\})/',
            '$1' . $modelContent . '$2',
            $content,
            1
        );
        file_put_contents($modelFullFileName, $content);
    }
}

echo json_encode([
    'success' => $returnCode === 0,
    'migrationFullFileName' => $migrationFullFileName,
    'modelFullFileName' => $modelFullFileName,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);
