export function getPlural() {
    const m1 = document.querySelector('input[name="m1"]');
    const m2 = document.querySelector('input[name="m2"]');

        m1.addEventListener('blur', () => {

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
        fetch('php/get_plural.php', {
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
                    /*showToast('成功', '修改Api控制器成功:'+data.message);
                    resultSpan.textContent = '修改成功:'+data.message;
                    resultSpan.style.color = 'green';*/
                    m2.value=data.message;


                } else {
                    console.log('执行失败！');
                    console.log(data.message);
                    /*showToast('错误', data.message);
                    resultSpan.textContent = '执行失败!';
                    resultSpan.style.color = 'green';*/

                }
            }).catch(error => {
            console.error('请求失败：', error);
            /*resultSpan.textContent = '请求失败：' + error.message;
            resultSpan.style.color = 'red';*/
        });


    })

}