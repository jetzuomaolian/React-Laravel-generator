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
$formFIle=$project.$backend.'/app/Filament/Resources/'.$modelPluralName.'/Schemas/'.$model.'Form.php';
$tableFIle=$project.$backend.'/app/Filament/Resources/'.$modelPluralName.'/Tables/'.$modelPluralName.'Table.php';
if (!file_exists($formFIle) || !file_exists($tableFIle)) {
    $returnCode = 1;
    $result = 'Form文件或者Table文件不存在';
}

/*else{
    $result = '找到两个文件';
}*/


if(!$returnCode){

    // 1. 读取文件Form
    $content = file_get_contents($formFIle);

    if ($content === false) {
        die('文件读取失败');
    }
    // 2. 在 use Filament\Tables\Table; 下一行插入 use UnitEnum;
    //先判断目标代码是否已经存在，避免重复插入：
    $content = preg_replace(
        '/->image\(\)/',
        "->image()\n                    ->disk('public')\n                    ->directory('{$modelPluralName}')",
        $content
    );

    $content = str_replace(
        "Toggle::make('is_active')",
        "Toggle::make('is_active')->default(true)",
        $content
    );

    // 4. 写回文件
    if (file_put_contents($formFIle, $content) !== false) {
        //echo '文件修改成功';
        $result='Form文件修改成功。';
    } else {
        //echo '文件写入失败';
        $returnCode=1;
        $result='Form文件修改失败。';
    }


    $content='';
    $content = file_get_contents($tableFIle);

    if ($content === false) {
        die('文件读取失败');
    }


    // 2. 在 use Filament\Tables\Table; 下一行插入 use UnitEnum;
    //先判断目标代码是否已经存在，避免重复插入：
    $content = preg_replace(
        "/(ImageColumn::make\([^)]*\))/",
        "$1->disk('public')",
        $content
    );


    // 4. 写回文件
    if (file_put_contents($tableFIle, $content) !== false) {
        //echo '文件修改成功';
        $result.='Table文件修改成功。';
    } else {
        //echo '文件写入失败';
        $returnCode=1;
        $result.='Table文件修改失败。';
    }





}

echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);