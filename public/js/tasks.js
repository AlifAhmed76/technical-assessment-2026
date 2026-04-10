const editTaskModal = document.getElementById('editTaskModal');
const editTaskForm = document.getElementById('editTaskForm');

if (editTaskModal && editTaskForm) {
    editTaskModal.addEventListener('show.bs.modal', (event) => {
        const button = event.relatedTarget;
        if (!button) {
            return;
        }

        const taskId = button.getAttribute('data-task-id');
        const title = button.getAttribute('data-task-title') || '';
        const description = button.getAttribute('data-task-description') || '';
        const status = button.getAttribute('data-task-status') || 'pending';

        editTaskForm.setAttribute('action', `/tasks/${taskId}`);
        document.getElementById('edit_title').value = title;
        document.getElementById('edit_description').value = description;
        document.getElementById('edit_status').value = status;
    });
}
