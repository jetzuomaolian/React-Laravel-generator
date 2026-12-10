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

//注意：资源分类里面的模型名称是复数
$apiFIle=$project.$backend.'/app/Http/Controllers/Api/'.$model.'Controller.php';


if (!file_exists($apiFIle)){
    $returnCode = 1;
    $result = 'api文件不存在';

    echo json_encode([
        'success' => $returnCode === 0,
        'message' => $result,
    ], JSON_UNESCAPED_UNICODE);
    exit;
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

    $content = str_replace(
        "public function index()\n    {\n        //\n    }",
        "public function index()\n    {\n        return {$model}::where('is_active', true)\n            ->orderBy('sort_order')\n            ->get();\n    }",
        $content
    );



    // 4. 写回文件
    if (file_put_contents($apiFIle, $content) !== false) {
        //echo '文件修改成功';
        $result='Api文件修改成功';
    } else {
        //echo '文件写入失败';
        $result='APi文件修改失败';
        $returnCode=1;
    }
}

echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);