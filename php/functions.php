<?php
function getNavigationName($name)
{
    $map = [
        'Product' => '产品管理',
        'About' => '关于我们',
        'News' => '新闻管理',
        'Company' => '公司信息',
        'Contact' => '联系我们',
        'LessonItem' => '词条管理',
    ];

    return $map[$name] ?? '管理';
}