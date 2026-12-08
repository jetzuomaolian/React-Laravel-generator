import {showToast} from "./toast.js";

export function makeFilament() {
    const subBtn=document.querySelector('#btn_make_filament');
    const resultSpan = document.querySelector('.make_filament_span');


    subBtn.addEventListener('click',()=>{
        //console.log('makeMode() 已执行');
        resultSpan.innerHTML = '<img src="images/loading.webp">正在创建Filament面板...';
        //resultSpan.style.color = 'green';

        const project=document.querySelector('[name="project"]').value;
        const frontend=document.querySelector('[name="frontend"]').value;
        const backend=document.querySelector('[name="backend"]').value;
        const model=document.querySelector('[name="m1"]').value;

        const params = {
            project: project,
            frontend: frontend,
            backend: backend,
            model:model,
        };


        fetch('php/make_filament.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(params)
        })
            .then(
                response => {
                    if (!response.ok) {
                        throw new Error('HTTP 错误：' + response.status);
                    }
                    return response.json();
                }
            )
            .then(data => {
                console.log(data)
                if(data.success)
                {
                    showToast('成功','创建Filament面板');
                    resultSpan.textContent = '创建面板';
                    resultSpan.style.color = 'green';
                }
                else {
                    console.log('创建Filament面板失败！');
                    console.log(data.message);
                    showToast('错误', data.message);
                    resultSpan.textContent = '创建失败！' + data.message;
                    resultSpan.style.color = 'red';
                }
            }).catch(error => {
            console.error('请求失败：', error);
            resultSpan.textContent = '请求失败：' + error.message;
            resultSpan.style.color = 'red';
        });
    })
}