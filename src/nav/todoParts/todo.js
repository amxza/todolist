
 
 export class Todolist {
    constructor(title, description, dueDate, priority) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }
    set id(newId) {
        if (typeof newId === "number" && newId > 0) {
            this._id = newId;
        }
        else {
            console.error("Error");
        }
    }

    get id() {
        return this._id;
    }

    set title(newTitle) {
        if(typeof newTitle === "string") {
            this._title = newTitle;
        }
        else {
            console.error("Error. Title must be a string");
        }
    }

    get title() {
        return this._title;
    }

    set description(newDescription) {
        if(typeof newDescription === "string") {
            this._description = newDescription;
        }
        else {
            console.error("Error. Description must be valid");
        }
    }

    get description() {
        return this._description;
    }

    set dueDate(newDate) {
        if(typeof newDate === "string") {
            this._dueDate = newDate;
        }
        else {
            console.error("Must be in proper format");
        }
    }

    get dueDate() {
        return this._dueDate;
    }


    togglePriority() {
        this.priority = !this.priority
    }
}