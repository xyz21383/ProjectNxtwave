const $ = id => document.getElementById(id);
const titleInput = $('title'),
    priorityInput = $('priority'),
    deadlineInput = $('deadline'),
    addBtn = $('addBtn'),
    resetBtn = $('resetBtn'),
    taskList = $('taskList'),
    themeSwitch = $('themeSwitch'),
    themeText = $('themeText'),
    filterPriority = $('filterPriority'),
    filterDeadline = $('filterDeadline');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateProgress() {
    const total = tasks.length;
    const done = tasks.filter(t => t.completed).length;
    document.title = `${done}/${total} Tasks Done`;
}

function renderTasks() {
    let filtered = tasks.filter(t => {
        const priorityMatch = filterPriority.value === 'all' || t.priority === filterPriority.value;
        const today = new Date();
        let deadlineMatch = true;
        if (filterDeadline.value === 'overdue') deadlineMatch = new Date(t.deadline) < today;
        else if (filterDeadline.value === 'today') deadlineMatch = new Date(t.deadline).toDateString() === today.toDateString();
        else if (filterDeadline.value === 'upcoming') deadlineMatch = new Date(t.deadline) > today;
        return priorityMatch && deadlineMatch;
    });

    taskList.innerHTML = '';
    if (filtered.length === 0) {
        $('empty').style.display = 'block';
        return;
    } else {
        $('empty').style.display = 'none';
    }

    filtered.forEach((task, i) => {
        const div = document.createElement('div');
        div.className = 'card' + (task.completed ? ' completed' : '');

        const left = document.createElement('div');
        left.style.display = 'flex';
        left.style.alignItems = 'center';
        left.style.gap = '10px';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.onchange = () => {
            task.completed = checkbox.checked;
            saveTasks();
            updateProgress();
            renderTasks();
        };

        const meta = document.createElement('div');
        const title = document.createElement('div');
        title.textContent = task.title;
        const sub = document.createElement('div');
        sub.style.fontSize = '0.9rem';
        sub.innerHTML = `<strong>${task.priority}</strong> | ${task.deadline?new Date(task.deadline).toLocaleDateString():'No deadline'}`;
        meta.append(title, sub);

        left.append(checkbox, meta);

        const del = document.createElement('button');
        del.className = 'icon';
        del.textContent = '🗑';
        del.onclick = () => {
            tasks = tasks.filter((_, index) => index !== i);
            saveTasks();
            updateProgress();
            renderTasks();
        };

        div.append(left, del);
        taskList.append(div);
    });
    updateProgress();
}

addBtn.onclick = () => {
    const title = titleInput.value.trim();
    if (!title) return;
    const newTask = {
        id: Date.now(),
        title,
        priority: priorityInput.value,
        deadline: deadlineInput.value,
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
    titleInput.value = '';
    deadlineInput.value = '';
    renderTasks();
};

resetBtn.onclick = () => {
    titleInput.value = '';
    priorityInput.value = 'Medium';
    deadlineInput.value = '';
};
filterPriority.onchange = renderTasks;
filterDeadline.onchange = renderTasks;

themeSwitch.onclick = () => {
    document.body.classList.toggle('dark');
    themeText.textContent = document.body.classList.contains('dark') ? 'Dark' : 'Light';
};

renderTasks();
updateProgress();