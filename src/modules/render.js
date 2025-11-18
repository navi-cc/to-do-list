import  * as taskNodeGenerator from "./generateTaskNodes.js"
import Logger from "./logger.js"
import TaskProjectHolder from "./taskProjectHolder.js"

export default class Render {
    
    static taskContainer = document.querySelector('.task-container')
    static projectListContainer = document.querySelector('.project-list')
    static menuRenderCollections = [Render.renderDefaultProject, Render.renderTodayTask, Render.renderUpcomingTask]
    static sideBarBtnClass = document.querySelectorAll('.sidebar-buttons')

    static render(projectIndex = null) {

        if (projectIndex) {
            Render.renderProject(projectIndex)
        }

        for (let i = 0; i < Render.sideBarBtnClass.length; i++) {

            if (Render.sideBarBtnClass[i].classList.contains('active')) {
                Render.menuRenderCollections[i].call()
                break
            }
       
        }
    }


    static renderDefaultProject() {      
        Render.#clearTaskContainer()
        Render.#handleRenderTask(TaskProjectHolder.getTaskProjects()[0].getTasks())
    }

    static renderProject(taskProjectIndex) {
        Render.#clearTaskContainer()
        Render.#handleRenderTask(TaskProjectHolder.getTaskProjects()[taskProjectIndex].getTasks())
    }

    static renderTodayTask() {
        Render.#clearTaskContainer()
        Render.#handleRenderTask(TaskProjectHolder.getTodayTask())
    }

    static renderUpcomingTask() {
        Render.#clearTaskContainer()
        Render.#handleRenderTask(TaskProjectHolder.getUpcomingTask())
    }

    static #handleRenderTask(tasks) {
        tasks.map(task => { 
            const taskDetails = task.getTaskDetails()
            
            const {projectIndexOrigin, taskIndexOrigin} = TaskProjectHolder.getTaskOrigin(task) 
            Render.taskContainer.appendChild(taskNodeGenerator.generate(taskDetails.title, 
                                                                        taskDetails.dueDate, 
                                                                        taskDetails.priority,
                                                                        taskDetails.isCompleted, 
                                                                        taskIndexOrigin, 
                                                                        projectIndexOrigin))
        })
    }

    static renderProjectList() {
        Render.#clearProjectListContainer()

        TaskProjectHolder.getTaskProjects().map((project, index) => {
            if (project.getProjectName() === 'default') return

            const button = document.createElement('button')
            button.dataset.projectIndex = index
            button.classList.add('project-nav')
            button.classList.add('sidebar-buttons')

            button.textContent = project.getProjectName()

            Render.projectListContainer.appendChild(button)
        })
    }

    static #clearTaskContainer() {
        Render.taskContainer.textContent = ''
    }

    static #clearProjectListContainer() {
        Render.projectListContainer.textContent = ''
    }

}