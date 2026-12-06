export function generate(){
    const container = document.getElementById('container');
    const addBtn = document.getElementById('addBtn');

    addBtn.addEventListener('click', function () {

        // 创建一组
        const group = document.createElement('div');
        // 设置允许拖动
        group.draggable = true;
        group.className = 'form-group';

        // 开始拖动
        group.addEventListener('dragstart', function (e) {
            e.dataTransfer.effectAllowed = 'move';
            group.classList.add('dragging');
        });

// 拖动结束
        group.addEventListener('dragend', function () {
            group.classList.remove('dragging');
        });

// 拖动经过其他组
        group.addEventListener('dragover', function (e) {
            e.preventDefault();

            const container = group.parentElement;
            const dragging = container.querySelector('.dragging');

            if (!dragging || dragging === group) return;

            const rect = group.getBoundingClientRect();
            const offset = e.clientY - rect.top;

            if (offset > rect.height / 2) {
                group.after(dragging);
            } else {
                group.before(dragging);
            }
        });

        // 创建名称输入框
        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = 'Column name';


        // 创建类型下拉框
        const typeSelect = document.createElement('select');

        typeSelect.innerHTML = `
                <option value="">Select a type</option>
                <option value="string">string</option>
                <option value="text">text</option>
                <option value="integer">integer</option>
                <option value="boolean">boolean</option>
                <option value="foreignId">foreignId</option>

            `;

        // 动态内容区域
        const valueContainer = document.createElement('span');

        // 类型改变
        typeSelect.addEventListener('change', function () {

            // 先清空原来的内容
            valueContainer.innerHTML = '';

            if (
                this.value === 'string' ||
                this.value === 'text' ||
                this.value === 'foreignId' ||
                this.value === 'integer'
            ) {

                // 创建输入框
                const valueInput = document.createElement('input');
                valueInput.className='form-control';

                valueInput.type = 'text';
                valueInput.placeholder = 'Enter the default value.';

                valueContainer.appendChild(valueInput);

            } else if (this.value === 'boolean') {

                // 创建 true / false 下拉框
                const booleanSelect = document.createElement('select');

                booleanSelect.innerHTML = `
                        <option value="true">true</option>
                        <option value="false">false</option>
                    `;

                valueContainer.appendChild(booleanSelect);
            }
        });
        // checkbox 1
        const checkbox1 = document.createElement('input');

        checkbox1.type = 'checkbox';
        checkbox1.name = 'option1[]';
        checkbox1.value = '1';


        // checkbox 2
        const checkbox2 = document.createElement('input');

        checkbox2.type = 'checkbox';
        checkbox2.name = 'option2[]';
        checkbox2.value = '1';

        // 删除按钮
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.textContent = '删除';

        deleteBtn.addEventListener('click', function () {
            group.remove();
        });


        // 添加到这一组
        group.appendChild(nameInput);
        group.appendChild(typeSelect);
        group.appendChild(valueContainer);

        group.appendChild(checkbox1);
        group.appendChild(document.createTextNode('nullable'));

        group.appendChild(checkbox2);
        group.appendChild(document.createTextNode('unique'));

        // 添加删除按钮
        group.appendChild(deleteBtn);

        // 添加到页面
        container.appendChild(group);

    })




}