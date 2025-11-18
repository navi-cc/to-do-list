import datepicker from "js-datepicker";
import dateFormatter from "./dateFormatter.js";
import ModalController from "./modalController.js";
import TaskProjectHolder from "./taskProjectHolder.js";
import Render from "./render.js";
import Logger from "./logger.js";
import { isValid } from "date-fns";

export default class TaskFormController {


    static #taskFormField = {
        title: document.querySelector('#task-form-title > input'),
        description: document.querySelector('#task-form-description > p'),
        dueDate: document.querySelector('.selected-button-container > .selected-due-date'),
        priority: document.querySelector('.selected-button-container > .selected-priority')
    }

    static #taskForm = document.querySelector('.add-task-form')    
    static taskSubmitButton = document.querySelector('#task-form-submit')
    static #taskPriorityPicker = document.querySelector('.task-priority-button-container')
    static #selectedPriority = document.querySelector('.selected-priority')
    static #selectedDueDate = document.querySelector('.selected-due-date')
    static #taskDatePicker = datepicker("#task-form-due-date", {
        onSelect: () => TaskFormController.#displaySelectedDueDate()
    })

    static showForm() {
        TaskFormController.changeFormState(1)
        ModalController.makeModalActive()
    }

    static resetForm() {
        TaskFormController.#taskForm.reset()
        TaskFormController.#taskFormField.description.textContent = ''
        TaskFormController.#taskFormField.dueDate.textContent = ''
        TaskFormController.#taskFormField.priority.textContent = ''
        TaskFormController.#taskFormField.dueDate.classList.add('hidden')
        TaskFormController.#taskFormField.priority.classList.add('hidden')
    }

    static changeFormState(state, taskIndex, projectOrigin) {

        if (state === 1) {
            TaskFormController.setTaskFormStateToAdd()
        } else {
            TaskFormController.setTaskFormStateToEdit(taskIndex, projectOrigin)
        }
    }


    static setTaskFormStateToEdit(taskIndex, projectOrigin) {
        TaskFormController.taskSubmitButton.value = 'save edit'
        TaskFormController.#taskForm.dataset.state = 'edit'
        TaskFormController.#taskForm.dataset.projectOrigin = projectOrigin
        TaskFormController.#taskForm.dataset.taskIndex = taskIndex
    }


    static setTaskFormStateToAdd() {
        TaskFormController.taskSubmitButton.value = 'add'
        TaskFormController.#taskForm.dataset.state = 'add'
        TaskFormController.#taskForm.removeAttribute('data-project-origin')
        TaskFormController.#taskForm.removeAttribute('data-task-index')
    }

    static getFormValues() {
        return {
            title: TaskFormController.#taskFormField.title.value,
            description: TaskFormController.#taskFormField.description.textContent,
            dueDate: TaskFormController.#taskFormField.dueDate.textContent,
            priority: TaskFormController.#taskFormField.priority.textContent
        }
    }

    static #showPriorityPicker() {
        TaskFormController.#taskPriorityPicker.children[1].classList.remove('hidden')
    }


    static #displaySelectedPrioty(selectedPriority, selectedPriorityText) {
        TaskFormController.#selectedPriority.textContent = selectedPriorityText
        TaskFormController.#selectedPriority.id = selectedPriority
        TaskFormController.#selectedPriority.classList.remove('hidden')
    }

    static #displaySelectedDueDate() {

        if (!TaskFormController.#taskDatePicker.dateSelected) {
            return
        }

        TaskFormController.#selectedDueDate.textContent = dateFormatter(TaskFormController.#taskDatePicker.dateSelected)
        TaskFormController.#selectedDueDate.classList.remove('hidden')
    }

    static #closePriorityPicker() {
        TaskFormController.#taskPriorityPicker.children[1].classList.add('hidden')
    }

    static isValid() {
        return TaskFormController.#taskFormField.description.textContent.length > 0 && 
        TaskFormController.#taskFormField.dueDate.textContent.length > 0 &&
        TaskFormController.#taskFormField.priority.textContent.length > 0
    }

    static setTaskFormSubmitEvent() {
        TaskFormController.#taskForm.onsubmit = function (e) {

            e.preventDefault()
            if (!TaskFormController.isValid()) {        
                alert('Please fill in all field/s')
                return
            }
           
            let formState = e.target.dataset.state
            let task = TaskFormController.getFormValues()
            let projectIndex = document.querySelector('.project-list > .project-nav.active') || 0

         
            if (projectIndex) {
                projectIndex = parseInt(projectIndex.dataset.projectIndex)
            }
            
            if (formState === 'add') {
                TaskProjectHolder.addNewTaskToProject(task, projectIndex)
            } else {
                TaskProjectHolder.saveTaskEdit(task, e.target.dataset.taskIndex, e.target.dataset.projectOrigin)
            }
    
            Render.render(projectIndex)         
            ModalController.makeModalInactive()
            TaskFormController.resetForm()
    
        }
    }

    static setPriorityPickerEvent() {
        TaskFormController.#taskPriorityPicker.onmousedown = function (e) {

            if (e.target.id === "task-form-priority") {
                TaskFormController.#showPriorityPicker()
            }

            if (e.target.dataset.buttons === "priorityButtons") {
                TaskFormController.#displaySelectedPrioty(e.target.id, e.target.textContent)
                TaskFormController.#closePriorityPicker()
            }
        }
    }
    
}