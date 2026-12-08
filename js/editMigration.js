import {showToast} from "./toast.js";

export function editMigration() {
    const btn_edit_migration = document.querySelector('#btn_edit_migration');

    const resultSpan = document.querySelector('.edit_migration_span');
    const modelFile = document.querySelector('#modelFile');
    const migrationFile = document.querySelector('#migrationFile');

    btn_edit_migration.addEventListener('click', () => {




        //console.log('editMigration 已执行');
        resultSpan.innerHTML = '<img src="images/loading.webp">正在修改...';
        resultSpan.style.color = 'green';

        const modelFileName=modelFile.value;
        const migrationFileName=migrationFile.value;

        /*alert(modelFileName);
        alert(migrationFileName);*/
        if((!modelFileName)||(!migrationFileName))
        {
            showToast("错误","模型文件和迁移表不能为空");
            resultSpan.textContent = '';
            return;
        }

        const project = document.querySelector('[name="project"]').value;
        const frontend = document.querySelector('[name="frontend"]').value;
        const backend = document.querySelector('[name="backend"]').value;
        //const model = document.querySelector('[name="m1"]').value;

        const modelContent = document.querySelector('#laravel-modelFillable').textContent;
        const migrationContent = document.querySelector('#laravel-migrate').textContent;
        //showToast('迁移表内容', migrationContent);
        //return;



        const params = {
            project: project,
            frontend: frontend,
            backend: backend,
            modelFileName: modelFileName,
            migrationFileName:migrationFileName,
            modelContent:modelContent,
            migrationContent:migrationContent,
        };

        fetch('php/edit_model_migration.php', {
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
                    showToast('成功', data.migrationFullFileName + data.modelFullFileName);
                    //modelFile.value = data.model_file;
                    //migrationFile.value = data.migration_file;
                    resultSpan.textContent = '修改成功:'+data.migrationFullFileName+" "+data.modelFullFileName;
                    resultSpan.style.color = 'green';
                } else {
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