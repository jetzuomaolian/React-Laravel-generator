<?php
require_once __DIR__ . '/functions.php';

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

$title=$navigationGroup = getNavigationName($model);

//注意：资源分类里面的模型名称是复数
$sourceFIle=$project.$backend.'/app/Filament/Resources/'.$modelPluralName.'/'.$model.'Resource.php';


if (!file_exists($sourceFIle)){
    $returnCode = 1;
    $result = '文件不存在';
}

if(!$returnCode){

    // 1. 读取文件
    $content = file_get_contents($sourceFIle);

    if ($content === false) {
        die('文件读取失败');
    }

    // 2. 在 use Filament\Tables\Table; 下一行插入 use UnitEnum;
    //先判断目标代码是否已经存在，避免重复插入：
    if (!str_contains($content, 'use UnitEnum;')) {
        // 插入 use UnitEnum
        $content = str_replace(
            'use Filament\Tables\Table;',
            "use Filament\Tables\Table;\nuse UnitEnum;",
            $content
        );
    }


    // 3. 在 public static function form() 之前插入两行属性
    if (!str_contains($content, '$navigationGroup')) {

        $content = str_replace(
            '    public static function form(Schema $schema): Schema',

            "    protected static string|UnitEnum|null \$navigationGroup = 'navigationGroup';\n"
            . "    protected static ?string \$navigationLabel = '{$title}';\n\n"
            . "    public static function form(Schema \$schema): Schema",

            $content
        );
    }



    // 4. 写回文件
        if (file_put_contents($sourceFIle, $content) !== false) {
            //echo '文件修改成功';
            $result='文件修改成功';
        } else {
            //echo '文件写入失败';
            $result='文件修改失败';
        }
}

echo json_encode([
    'success' => $returnCode === 0,
    'message' => $result,
], JSON_UNESCAPED_UNICODE);