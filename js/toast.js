export function showToast(title, desc) {

    const toastLiveExample = document.getElementById('liveToast');

    // 设置标题和内容
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastDesc').textContent = desc;

    // 获取 Toast 实例
    const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastLiveExample);

    // 显示
    toastBootstrap.show();
}