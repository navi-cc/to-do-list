export default class Task {
    
    #title
    #description
    #dueDate
    #priority
    #isCompleted

    constructor
    (   title, 
        description, 
        dueDate, 
        priority,
        isCompleted,
    ) 
      {
        this.#title = title
        this.#description = description
        this.#dueDate = dueDate
        this.#priority = priority
        this.#isCompleted = isCompleted
      }


    editTitle(newTitle) {
        this.#title = newTitle
    }

    editDescription(newDescription) {
        this.#description = newDescription
    }

    editDueDate(newDueDate) {
        this.#dueDate = newDueDate
    }

    editPriority(newPriority) {
        this.#priority = newPriority
    }

    editStatus(newStatus) {
        this.#isCompleted = newStatus
    }

    getTaskDetails() {
        return {
            title: this.#title,
            description: this.#description,
            dueDate: this.#dueDate,
            priority: this.#priority,
            isCompleted: this.#isCompleted
        }
    }
}