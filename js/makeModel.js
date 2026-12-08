import {showToast} from "./toast.js";

export function makeModel(){
    const subBtn=document.querySelector('#btn_make_model');
    const resultSpan = document.querySelector('.make_mode_span');
    const modelFile= document.querySelector('#modelFile');
    const migrationFile= document.querySelector('#migrationFile');

    subBtn.addEventListener('click',()=>{
        //console.log('makeMode() 已执行');
        resultSpan.innerHTML = '<img src="images/loading.webp">正在创建...';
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


        fetch('php/make_model.php', {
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
                    showToast('成功',data.model_file+ data.migration_file);
                    modelFile.value=data.model_file;
                    migrationFile.value=data.migration_file;
                    resultSpan.textContent = '创建成功！模型文件：' + data.model_file +" 迁移表文件："+ data.migration_file;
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