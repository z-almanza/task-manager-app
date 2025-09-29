//Task Manager App edited by Zamantha Almanza
const TaskManager = (function() {
    let tasks = [];
    let nextId = 1;

    // Function to create a new task
    const createTask = (title) => ({
        id: nextId++,
        title,
        status: 'pending'
    });

    // Function to add a task
    const addTask = (title) => {
        // Add the new task to the tasks array
        tasks.push(createTask(title));

        // Call renderTasks to update the display
        renderTasks();
    };

    // Function to remove a task by id
    const removeTask = (id) => {
        // Filter tasks array
        const tempTasks = tasks.filter(task => task.id !== id);
        tasks = tempTasks;

        // Call renderTasks to update the display
        renderTasks();
    };

    // Function to mark a task as completed
    const markTaskAsCompleted = (id) => {
        // Map through tasks array to update the task status
        const tempTasks = tasks.map(task => { 
            const newTask = { ...task };
            if (newTask.id === id){
                newTask.status = 'completed';
            }
            return newTask;
        });
        tasks = tempTasks;

        // Call renderTasks to update the display
        renderTasks();
    };

    // Function to filter tasks by status
    const filterTasks = (status) => {
        // Return filtered tasks array
        return tasks.filter(task => task.status === status);
    };

    // Render tasks to the DOM
    const renderTasks = (filteredTasks = tasks) => {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = '';
        filteredTasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = 'list-group-item';
            taskItem.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <h5>${task.title}</h5>
                        ${task.status === 'completed' ? '<span class="badge bg-success">Completed</span>' : ''}
                    </div>
                    <div>
                        <button class="btn btn-success btn-sm" onclick="TaskManager.markTaskAsCompleted(${task.id})" ${task.status === 'completed' ? 'disabled' : ''}>Complete</button>
                        <button class="btn btn-danger btn-sm" onclick="TaskManager.removeTask(${task.id})">Remove</button>
                    </div>
                </div>
            `;
            taskList.appendChild(taskItem);
        });
    };

    // Public API
    return {
        addTask,
        removeTask,
        markTaskAsCompleted,
        filterTasks,
        renderTasks
    };
})();

// Event listeners for the buttons
document.getElementById('addTaskBtn').addEventListener('click', () => {
    const title = document.getElementById('taskTitle').value;
    if (title) {
        TaskManager.addTask(title);
        document.getElementById('taskTitle').value = '';
    }
});

// Example filter buttons
document.getElementById('showAllTasksBtn').addEventListener('click', () => {
    TaskManager.renderTasks();
});

document.getElementById('showPendingTasksBtn').addEventListener('click', () => {
    const pendingTasks = TaskManager.filterTasks('pending');
    TaskManager.renderTasks(pendingTasks);
});

document.getElementById('showCompletedTasksBtn').addEventListener('click', () => {
    const completedTasks = TaskManager.filterTasks('completed');
    TaskManager.renderTasks(completedTasks);
});
