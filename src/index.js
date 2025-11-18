import TaskForm from "./modules/taskFormController.js"
import menuController from "./modules/menuController.js"
import TaskProjectHolder from "./modules/taskProjectHolder.js"
import TaskFormController from "./modules/taskFormController.js"
import ModalController from "./modules/modalController.js"
import './styles/style.css'
import Logger from "./modules/logger.js"
import Task from "./modules/task.js"
import dateFormatter from "./modules/dateFormatter.js"


const controlMenu = menuController();
const openFormButton = document.querySelector('.add-task-btn')
const addProjectButton = document.querySelector('.add-project-btn')

openFormButton.onmousedown = TaskForm.showForm
addProjectButton.onmousedown = ModalController.showAddProjectModal

TaskProjectHolder.addTaskProject('default')



function loadDefault() {

    TaskProjectHolder.loadLocalStorage()

    controlMenu.loadDefault()
    TaskFormController.setPriorityPickerEvent()
    TaskFormController.setTaskFormSubmitEvent()
    ModalController.setCloseButtonEvent()
    ModalController.setDeleteModalButtonEvent()
    ModalController.setAddProjectModalButtonEvent()
}

window.onload = loadDefault