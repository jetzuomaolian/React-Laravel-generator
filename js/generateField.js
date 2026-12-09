export function generate(){
    const container = document.getElementById('container');
    const addBtn = document.getElementById('addBtn');

    function createGroup(name = '', type = '', defaultValue = '') {
        // 创建一组
        const group = document.createElement('div');
        // 设置允许拖动
        group.draggable = true;
        group.className = 'form-group';

        // 拖拽事件
        group.addEventListener('dragstart', function (e) {
            e.dataTransfer.effectAllowed = 'move';
            group.classList.add('dragging');
        });

        group.addEventListener('dragend', function () {
            group.classList.remove('dragging');
        });

        group.addEventListener('dragover', function (e) {
            e.preventDefault();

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


        // 名称输入框
        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.placeholder = 'Column name';
        nameInput.value = name;

        // 类型下拉框
        const typeSelect = document.createElement('select');

        typeSelect.innerHTML = `
            <option value="">Select a type</option>
            <option value="string">string</option>
            <option value="text">text</option>
            <option value="integer">integer</option>
            <option value="boolean">boolean</option>
            <option value="foreignId">foreignId</option>
        `;

        // 默认值区域
        const valueContainer = document.createElement('span');

        typeSelect.addEventListener('change', function () {
            valueContainer.innerHTML = '';

            if (['string', 'text', 'foreignId', 'integer'].includes(this.value)) {

                const valueInput = document.createElement('input');
                valueInput.className = 'form-control form-control-sm';
                valueInput.type = 'text';
                valueInput.placeholder = 'Enter the default value.';
                valueInput.value = defaultValue;

                valueContainer.appendChild(valueInput);

            } else if (this.value === 'boolean') {

                const booleanSelect = document.createElement('select');

                booleanSelect.innerHTML = `
                    <option value="true">true</option>
                    <option value="false">false</option>
                `;

                booleanSelect.value = defaultValue || 'true';

                valueContainer.appendChild(booleanSelect);
            }
        });

        // 设置默认类型并触发 change
        typeSelect.value = type;

        // checkbox
        const checkbox1 = document.createElement('input');
        checkbox1.type = 'checkbox';
        checkbox1.name = 'option1[]';
        checkbox1.value = '1';

        const checkbox2 = document.createElement('input');
        checkbox2.type = 'checkbox';
        checkbox2.name = 'option2[]';
        checkbox2.value = '1';

        // 删除按钮
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn btn-warning btn-sm';
        deleteBtn.textContent = 'Delete';

        deleteBtn.addEventListener('click', function () {
            group.remove();
        });

        // 添加元素
        group.appendChild(nameInput);
        group.appendChild(typeSelect);
        group.appendChild(valueContainer);

        group.appendChild(checkbox1);
        group.appendChild(document.createTextNode('nullable'));

        group.appendChild(checkbox2);
        group.appendChild(document.createTextNode('unique'));

        group.appendChild(deleteBtn);

        // 触发 change，生成默认值控件
        typeSelect.dispatchEvent(new Event('change'));

        // 添加到页面
        //container.appendChild(group);
        const children = container.children;
        const index = Math.max(0, children.length - 2);

        container.insertBefore(group, children[index] || null);



    }

    // 点击按钮，创建空白组
    addBtn.addEventListener('click', function () {
        //createGroup();
        createGroup('', 'string', '');
    });

    // 页面加载时，自动创建两组
    createGroup('is_active', 'boolean', 'true');
    createGroup('sort_order', 'string', '0');
    createGroup('title', 'string', '');
    createGroup('desc', 'string', '');
    createGroup('content', 'string', '');
    createGroup('image', 'string', '');
    /*createGroup('icon', 'string', '');
    createGroup('title_cn', 'string', '');
    createGroup('title_en', 'string', '');
    createGroup('desc_cn', 'string', '');
    createGroup('desc_en', 'string', '');
    createGroup('content_cn', 'string', '');
    createGroup('content_en', 'string', '');*/

}