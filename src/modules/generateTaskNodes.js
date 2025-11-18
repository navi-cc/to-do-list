import ModalController from "./modalController.js"
import TaskProjectHolder from "./taskProjectHolder.js"

export function generate(taskTitle, taskDueDate, taskPriority, taskCompleted, taskIndex, projectOrigin) {
    const mainContainer = document.createElement('div')
    mainContainer.className = 'task'
    mainContainer.dataset.taskIndex = taskIndex
    mainContainer.dataset.projectOrigin = projectOrigin
    

    const taskInformationNode = document.createElement('section')
    const taskTitleNode = document.createElement('h6')
    const taskDueDateNode = document.createElement('span')
    const taskPriorityNode = document.createElement('span')
    const markAsDoneButton = document.createElement('button')

    taskInformationNode.className = 'task-information'
    taskTitleNode.className = 'task-title'
    taskDueDateNode.className = 'task-due-date'
    taskPriorityNode.className = 'task-priority'
    markAsDoneButton.className = 'masdone-btn'

    taskTitleNode.textContent = taskTitle
    taskDueDateNode.textContent = taskDueDate
    taskPriorityNode.textContent = taskPriority
    markAsDoneButton.textContent = 'mark as done'

    taskInformationNode.appendChild(taskTitleNode)
    taskInformationNode.appendChild(taskDueDateNode)
    taskInformationNode.appendChild(taskPriorityNode)
    taskInformationNode.appendChild(markAsDoneButton)


    const taskButtonsNode = document.createElement('section')
    taskButtonsNode.className = 'task-buttons'
    const ul = document.createElement('ul')

    markAsDoneButton.addEventListener('mousedown', (e) => {

        let taskIndex = parseInt(e.target.parentNode.parentNode.dataset.taskIndex)
        let projectIndex = parseInt(e.target.parentNode.parentNode.dataset.projectOrigin)
    
        if (markAsDoneButton.textContent === 'mark as done') {
            markAsDoneButton.textContent = 'task completed'
            mainContainer.classList.add('completed')
            TaskProjectHolder.setTaskStatus(true, taskIndex, projectIndex)
        } else {
            markAsDoneButton.textContent = 'mark as done'
            mainContainer.classList.remove('completed')
            TaskProjectHolder.setTaskStatus(false, taskIndex, projectIndex)
        } 
        
        
    })

    const taskButtons = {
        taskInformationButton: {
            className: 'task-details-button'
        },

        taskEditButton: {
            className: 'task-edit-button'
        },

        taskDeleteButton: {
            className: 'task-delete-button'
        },
    }

    Object.entries(taskButtons).map(([key, node], index) => {
        if (key === 'container') return;
        const li = document.createElement('li')
        const anchor = document.createElement('a')
        const div = document.createElement('div')

        div.onmousedown = ModalController.handleEvent[index]
        div.classList.add('task-button')
        div.classList.add(node.className)
        anchor.appendChild(div)
        li.appendChild(anchor)
        ul.appendChild(li)
    });

    taskButtonsNode.appendChild(ul)
    mainContainer.appendChild(taskInformationNode)
    mainContainer.appendChild(taskButtonsNode)

    if (taskCompleted) {
        mainContainer.classList.add('completed')
        markAsDoneButton.textContent = 'task completed'
    }

    return mainContainer
}