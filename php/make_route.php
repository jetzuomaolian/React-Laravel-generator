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

//注意：资源分类里面的模型名称是复数
$apiFIle=$project.$backend.'/routes/api.php';


if (!file_exists($apiFIle)){
    $returnCode = 1;
    $result = 'api.php路由文件不存在';

    echo json_encode([
        'success' => $returnCode === 0,
        'message' => $result,
    ], JSON_UNESCAPED_UNICODE);

}

if(!$returnCode){

    // 1. 读取文件
    $content = file_get_contents($apiFIle);

    if ($content === false) {
        die('文件读取失败');
    }

    // 2. 替换
    //public function index()
    //{
    //return Contact::where('is_active', true)
    //->orderBy('sort_order')
    //->get();
    // };
    $content .= "\n\nRoute::get('/{$modelPluralName}', [{$model}Controller::class, 'index']);\n";



    // 4. 写回文件
    if (file_put_contents($apiFIle, $content) !== false) {
        //echo '文件修改成功';
        $result='路由Api文件修改成功';
    } else {
        //echo '文件写入失败';
        $result='路由APi文件修改失败';
        $returnCode=1;
    }
}

echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);