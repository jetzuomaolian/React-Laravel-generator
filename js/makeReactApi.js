import {showToast} from "./toast.js";

export function makeReactApi() {
    const btn = document.querySelector('#btn_make_react_api');
    const resultSpan = document.querySelector('.make_react_api_span');

    btn.addEventListener('click', () => {
        //console.log('editMigration 已执行');
        resultSpan.innerHTML = '<img src="images/loading.webp">正在添加react的Api文件...';
        resultSpan.style.color = 'green';


        const project = document.querySelector('[name="project"]').value;
        const frontend = document.querySelector('[name="frontend"]').value;
        const backend = document.querySelector('[name="backend"]').value;
        const model = document.querySelector('[name="m1"]').value;

        const apiContent = document.querySelector('#react-apiContent').textContent;

        const params = {
            project: project,
            frontend: frontend,
            backend: backend,
            model:model,
            apiContent:apiContent,
        };

        fetch('php/make_react_api.php', {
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
                    showToast('成功', 'Api文件添加成功');
                    //modelFile.value = data.model_file;
                    //migrationFile.value = data.migration_file;
                    resultSpan.textContent = '修改成功：'+data.message;
                    resultSpan.style.color = 'green';
                } else {
                    console.log('执行失败！');
                    console.log(data.message);
                    showToast('错误', data.message);
                    resultSpan.textContent = '请求失败：' + data.message;
                    resultSpan.style.color = 'red';

                }
            }).catch(error => {
            console.error('请求失败：', error);
            resultSpan.textContent = '请求失败：' + error.message;
            resultSpan.style.color = 'red';
        });

    })
}