import {showToast} from "./toast.js";
export function makeMigrate(){
    const subBtn=document.querySelector('#btn_make_migrate');
    const resultSpan = document.querySelector('.make_migrate_span');


    subBtn.addEventListener('click',()=>{
        resultSpan.innerHTML = '<img src="images/loading.webp">正在创建数据表...';

        const project=document.querySelector('[name="project"]').value;
        const frontend=document.querySelector('[name="frontend"]').value;
        const backend=document.querySelector('[name="backend"]').value;

        const params = {
            project: project,
            frontend: frontend,
            backend: backend,
        };

        fetch('php/make_migrate.php', {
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
                if(data.success)
                {
                    showToast('成功','创建数据库');

                    resultSpan.textContent = '创建数据库';
                    resultSpan.style.color = 'green';
                }
                else {
                    console.log('执行失败！');
                    console.log(data.message);
                    showToast('错误', data.message);

                }
            }).catch(error => {
            console.error('请求失败：', error);
            resultSpan.textContent = '请求失败：' + error.message;
            resultSpan.style.color = 'red';
        });

    })
}