document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle elements
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    // Apply current theme settings on load
    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
    } else {
        document.body.classList.remove('light-theme');
    }
    updateThemeIcon(currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-theme');
            const targetTheme = isLight ? 'light' : 'dark';
            localStorage.setItem('theme', targetTheme);
            updateThemeIcon(targetTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        if (theme === 'light') {
            themeToggleBtn.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
            `;
        } else {
            themeToggleBtn.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
            `;
        }
    }

    // Register event listener for "Mark Complete" buttons
    const completeButtons = document.querySelectorAll('.btn-complete');
    completeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const taskId = button.getAttribute('data-id');
            completeTask(taskId, button);
        });
    });

    // Register event listener for "Delete" buttons
    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const taskId = button.getAttribute('data-id');
            deleteTask(taskId, button);
        });
    });
});

/**
 * Asynchronously mark a task as completed
 * @param {string|number} taskId - The ID of the task
 * @param {HTMLElement} buttonElement - The button element that was clicked
 */
function completeTask(taskId, buttonElement) {
    const url = `/task/${taskId}/complete/`;
    
    // Retrieve CSRF token if present
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value;

    fetch(url, {
        method: 'POST',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-CSRFToken': csrfToken || ''
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        if (data.success) {
            // Find the task card container
            const taskItem = buttonElement.closest('.task-item');
            if (taskItem) {
                // Add completed visual state
                taskItem.classList.add('completed');

                // Update the status badge
                const statusBadge = taskItem.querySelector('.status-badge');
                if (statusBadge) {
                    statusBadge.className = 'status-badge status-completed';
                    statusBadge.innerHTML = `
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Completed
                    `;
                }

                // Remove the "Mark Complete" button from task-actions
                buttonElement.remove();

                // Increment completed task count if necessary
                updateTaskCounts();
            }
        } else {
            console.error('Failed to complete task:', data.error);
        }
    })
    .catch(error => {
        console.error('Error completing task:', error);
        alert('Could not update task. Please try again.');
    });
}

/**
 * Asynchronously delete a task
 * @param {string|number} taskId - The ID of the task
 * @param {HTMLElement} buttonElement - The button element that was clicked
 */
function deleteTask(taskId, buttonElement) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    const url = `/task/${taskId}/delete/`;
    
    // Retrieve CSRF token if present
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value;

    fetch(url, {
        method: 'POST',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-CSRFToken': csrfToken || ''
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        if (data.success) {
            // Find the task card container
            const taskItem = buttonElement.closest('.task-item');
            if (taskItem) {
                // Apply removing animation
                taskItem.classList.add('removing');

                // Wait for the CSS animation to complete, then remove from DOM
                taskItem.addEventListener('animationend', () => {
                    taskItem.remove();
                    updateTaskCounts();
                    checkEmptyState();
                });
            }
        } else {
            console.error('Failed to delete task:', data.error);
        }
    })
    .catch(error => {
        console.error('Error deleting task:', error);
        alert('Could not delete task. Please try again.');
    });
}

/**
 * Update the UI headers with task counts dynamically
 */
function updateTaskCounts() {
    const totalTasks = document.querySelectorAll('.task-item').length;
    const completedTasks = document.querySelectorAll('.task-item.completed').length;
    const pendingTasks = totalTasks - completedTasks;

    const countBadge = document.querySelector('.task-count');
    if (countBadge) {
        countBadge.textContent = `${pendingTasks} pending / ${totalTasks} total`;
    }
}

/**
 * Show empty state illustration if all tasks are deleted
 */
function checkEmptyState() {
    const taskGrid = document.querySelector('.task-grid');
    const taskItems = document.querySelectorAll('.task-item');

    if (taskItems.length === 0 && taskGrid) {
        taskGrid.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                    <path d="m9 12 2 2 4-4"></path>
                </svg>
                <h3>All tasks completed!</h3>
                <p style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-secondary);">Enjoy your free time or add a new task to get started.</p>
            </div>
        `;
    }
}
