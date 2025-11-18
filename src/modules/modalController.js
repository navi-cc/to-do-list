import TaskProjectHolder from "./taskProjectHolder";
import Logger from "./logger.js"
import TaskFormController from "./taskFormController.js";
import Render from "./render.js";
import TaskProject from "./taskProjects.js";

export default class ModalController {

    static modalContainer = document.querySelector('.modal-container')
    static modalCollections = document.querySelectorAll('.modal-default')

    static editTaskNode = {
        title: document.querySelector('#task-form-title > input'),
        description: document.querySelector('#task-form-description > p'),
        dueDate: document.querySelector('.selected-button-container > .selected-due-date'),
        priority: document.querySelector('.selected-button-container > .selected-priority')
    }
    
    static informationTaskNode = {
        modal: document.querySelector('#information-task-modal'),
        title: document.querySelector('#task-title > input'),
        description: document.querySelector('#task-description > p'),
        dueDate: document.querySelector('#task-sub-details > .selected-due-date'),
        priority: document.querySelector('#task-sub-details > .selected-priority')

    }

    static deleteTaskNode = {
        deleteButton: document.querySelector('#delete-confirm')
    }

    static projeckTaskNode = {
        inputField: document.querySelector('#project-name'),
        button: document.querySelector('#confirm-add-project')
    }


    static handleEvent = [ModalController.showTaskDetailModal, ModalController.showTaskEditModal, ModalController.showTaskDeleteModal]

    static setCloseButtonEvent() {
        ModalController.modalContainer.onmousedown = function (e) {
            if (e.target.parentNode.className === 'close-button') {
                ModalController.makeModalInactive(e.target.parentNode.dataset.selectedModal)
                TaskFormController.resetForm()
            }

            if (e.target.id === 'delete-cancel') {
                ModalController.makeModalInactive(e.target.dataset.selectedModal)
            }
        }
    }

    static makeModalActive(selectedModal = 0) {
        ModalController.modalContainer.classList.add('active')
        ModalController.modalCollections[selectedModal].classList.remove('hidden')
    }

    static makeModalInactive(selectedModal = 0) {
        ModalController.modalContainer.classList.remove('active')
        ModalController.modalCollections[selectedModal].classList.add('hidden')
    }

    static showTaskDetailModal(e) {
        // Logger.log(ModalController.#getTaskIndexOrigin(e.target))
        // Logger.log(ModalController.#getTaskProjectOrigin(e.target))


        let task = ModalController.#getTaskOrigin(e.target)
        ModalController.setFieldValue('informationTaskNode', task)
        ModalController.makeModalActive(1)
    }


    static showTaskEditModal(e) {
        let task = ModalController.#getTaskOrigin(e.target)

        ModalController.setFieldValue('editTaskNode', task)
        ModalController.editTaskNode.priority.classList.remove('hidden')
        ModalController.editTaskNode.dueDate.classList.remove('hidden')
        TaskFormController.changeFormState(2, ModalController.#getTaskIndexOrigin(e.target), ModalController.#getTaskProjectOrigin(e.target))
        ModalController.makeModalActive()
    }

    static showTaskDeleteModal(e) {
        let taskIndexOrigin = ModalController.#getTaskIndexOrigin(e.target)
        let taskProjectOrigin = ModalController.#getTaskProjectOrigin(e.target)
        ModalController.deleteTaskNode.deleteButton.dataset.indexOrigin = taskIndexOrigin
        ModalController.deleteTaskNode.deleteButton.dataset.projectOrigin = taskProjectOrigin
        ModalController.makeModalActive(2)
    }

    static showAddProjectModal() {
        ModalController.makeModalActive(3)
    }

    static setDeleteModalButtonEvent() {
        ModalController.deleteTaskNode.deleteButton.onmousedown = function (e) {
            TaskProjectHolder.deleteTask(e.target.dataset.indexOrigin, e.target.dataset.projectOrigin)
            Render.render(e.target.dataset.projectOrigin)
            ModalController.makeModalInactive(2)
        }
    }

    static setAddProjectModalButtonEvent() {
        ModalController.projeckTaskNode.button.onmousedown = function (e) {
            let isValid = ModalController.projeckTaskNode.inputField.value.length > 0
   
            if (!isValid) {
                alert('Please fill in all field/s')
                return
            }

            TaskProjectHolder.addTaskProject(e.target.previousSibling.previousSibling.value)
            ModalController.projeckTaskNode.inputField.textContent = ''
            Render.renderProjectList()
            ModalController.makeModalInactive(3)
        }
    }

    static #getTaskOrigin(node) {
        let selectedTaskIndexOrigin = ModalController.#getTaskIndexOrigin(node)
        let selectedTaskProjectOrigin = ModalController.#getTaskProjectOrigin(node)
        
        return TaskProjectHolder.getTaskProjects()[selectedTaskProjectOrigin].getTasks()[selectedTaskIndexOrigin].getTaskDetails() 
    }

    static setFieldValue(modalState, task) {    
        ModalController[modalState].title.value = task.title
        ModalController[modalState].description.textContent = task.description
        ModalController[modalState].dueDate.textContent = task.dueDate
        ModalController[modalState].priority.textContent = task.priority
        ModalController[modalState].priority.id = `task-priority-${task.priority.toLowerCase()}`
    }


    static #getTaskIndexOrigin(node) {
        return node.parentNode.parentNode.parentNode.parentNode.parentNode.dataset.taskIndex;
    }

    static #getTaskProjectOrigin(node) {
        return node.parentNode.parentNode.parentNode.parentNode.parentNode.dataset.projectOrigin;
    }
}