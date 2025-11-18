import dateFormatter from "./dateFormatter.js";
import * as dateParse from "./dateParser.js"
import Task from "./task.js";
import TaskProject from "./taskProjects.js";

export default class TaskProjectHolder {

    static #projects = []


    static addTaskProject(taskProject) {
        TaskProjectHolder.#projects.push(new TaskProject(taskProject))

        if (TaskProjectHolder.#projects.length === 1) return

        TaskProjectHolder.saveProjectToLocalStorage(taskProject)
    }


    static saveProjectToLocalStorage(taskProject) {   
        localStorage.setItem(taskProject, JSON.stringify([]))
    }

    static saveToLocalStorage() {
    
        TaskProjectHolder.getTaskProjects().map(taskProject => {
           let fooSaved = taskProject.getTasks().map(task => {
                let foo = JSON.stringify(task.getTaskDetails())

                return foo
           })      
        
           localStorage[taskProject.getProjectName()] = JSON.stringify(fooSaved)       
        })
       
    }

    static loadLocalStorage() {


        Object.entries(localStorage).forEach((key, index) => {

        
            let firstParsedProject = JSON.parse(key[1])

            let taskProject = firstParsedProject.map(jsonTask => JSON.parse(jsonTask))

            if (key[0] === 'default') {
                taskProject.map(task => {
                    TaskProjectHolder.addNewTaskToProject(task, 0)
                })

                return
            }

       
            TaskProjectHolder.addTaskProject(key[0])

            taskProject.map(task => {
                TaskProjectHolder.addNewTaskToProject(task, TaskProjectHolder.#projects.length - 1)
            })

            
        })
    }

    static removeSpecificProject(projectIndex) {
        TaskProjectHolder.#projects.splice(projectIndex, 1)
    }


    static addNewTaskToProject(task, projectOrigin) {
        TaskProjectHolder.#projects[projectOrigin].getTasks().push(new Task(task.title, task.description, task.dueDate, task.priority, Boolean(task.isCompleted)))
        TaskProjectHolder.saveToLocalStorage()
    }

    static deleteTask(taskIndex, projectOrigin) {
        TaskProjectHolder.#projects.find(taskProject => TaskProjectHolder.#projects.indexOf(taskProject) === parseInt(projectOrigin)).getTasks().splice(taskIndex, 1)
        TaskProjectHolder.saveToLocalStorage()
    }

    static setTaskStatus(newStatus, taskIndex, projectOrigin) {
        TaskProjectHolder.#projects[projectOrigin].getTasks().at(taskIndex).editStatus(newStatus);
        TaskProjectHolder.saveToLocalStorage()
    }

    static saveTaskEdit(editedTask, taskIndex, projectOrigin) {

       const task = TaskProjectHolder.#projects.find(taskProject => 
        TaskProjectHolder.#projects.indexOf(taskProject) === parseInt(projectOrigin)).getTasks().at(taskIndex)

       task.editTitle(editedTask.title)
       task.editDescription(editedTask.description)
       task.editDueDate(editedTask.dueDate)
       task.editPriority(editedTask.priority)
       TaskProjectHolder.saveToLocalStorage()
    }


    static getTaskProjects() {
        return TaskProjectHolder.#projects;
    }

    static getTaskOrigin(task) {

        let projectIndexOrigin, taskIndexOrigin;

        TaskProjectHolder.#projects.map((project, projectIndex) => {
            if (project.getTasks().includes(task)) {
                 projectIndexOrigin = projectIndex 
                 taskIndexOrigin = project.getTasks().indexOf(task)
            }
        })

        return {
            projectIndexOrigin,
            taskIndexOrigin
        }
    }

    static getTodayTask() {
        return TaskProjectHolder.getTaskProjects().reduce((todayTask, taskProject) => {

                taskProject.getTasks().map(task => {

                    let taskDate = task.getTaskDetails().dueDate
                    let currentDate = dateFormatter(new Date())


                    if (taskDate === currentDate) {
                        todayTask.push(task)
                    }
                })


                return todayTask

            }, [])
    }


     static getUpcomingTask() {
        return TaskProjectHolder.getTaskProjects().reduce((upcomingTask, taskProject) => {

                taskProject.getTasks().map(task => {

                    let [taskMonthDue, taskDayDue] = task.getTaskDetails().dueDate.split(' ')
                    taskMonthDue = dateParse.parseMonth(taskMonthDue)
                    taskDayDue = dateParse.parseDay(taskDayDue)

                    let date = new Date()
                    let currentMonthDate = date.getMonth() + 1
                    let currentDayDate = date.getDate()
                

                    if ((currentDayDate < taskDayDue)
                        || (currentMonthDate < taskMonthDue)) {
                        upcomingTask.push(task)
                    }

                })

                return upcomingTask

            }, [])
    }
}