import {showToast} from "./toast.js";

export function editNavigation() {

    const btn_edit_navigation = document.querySelector('#btn_edit_navigation');
    const resultSpan = document.querySelector('.edit_navigation_span');
    btn_edit_navigation.addEventListener('click', () => {

        //console.log('editMigration 已执行');
        resultSpan.innerHTML = '<img src="images/loading.webp">正在修改Navigation...';
        resultSpan.style.color = 'green';



        const project = document.querySelector('[name="project"]').value;
        const frontend = document.querySelector('[name="frontend"]').value;
        const backend = document.querySelector('[name="backend"]').value;
        const model = document.querySelector('[name="m1"]').value;


        const params = {
            project: project,
            frontend: frontend,
            backend: backend,
            model:model,
        };

        fetch('php/edit_navigation.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(params)
        })
            .then(response => response.json())
            .then(data => {
                console.log(data)
                if (data.success) {
                    showToast('成功', '修改标题成功:'+data.message);
                    resultSpan.textContent = '修改成功:'+data.message;
                    resultSpan.style.color = 'green';
                } else {
                    console.log('执行失败！');
                    console.log(data.message);
                    showToast('错误', data.message);
                    resultSpan.textContent = '执行失败!';
                    resultSpan.style.color = 'green';

                }
            }).catch(error => {
            console.error('请求失败：', error);
            resultSpan.textContent = '请求失败：' + error.message;
            resultSpan.style.color = 'red';
        });

    })
}