const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
    const task = input.value.trim();
    if (task === '') return;

    const li = document.createElement('li');
    li.innerHTML = `
    <span>${task}</span>
    <button class="delete-btn">Delete</button>
    `;

    li.querySelector('span').addEventListener('click', () => {
    li.querySelector('span').classList.toggle('completed');
    });

    li.querySelector('.delete-btn').addEventListener('click', () => {
    list.removeChild(li);
    });

    list.appendChild(li);
    input.value = '';
});
