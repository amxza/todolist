import { Todolist } from "./todo.js";
import "../styling/mainContent.css"

export class Formtodo {
    constructor() {
        this.list = [];

        this.content = document.getElementById("content");
        this.addListBtn = document.getElementById("addListBtn");
        this.listModal = document.getElementById("listModal");
        this.todoListForm = document.getElementById("todoListForm");
        this.cancelBtn = document.getElementById("cancelBtn");

        this.bindEvents();
        this.displayTodo();
    }

    bindEvents() {
        this.addListBtn.addEventListener("click", () => {
            this.listModal.showModal();
        });
        this.cancelBtn.addEventListener("click", () => {
            this.listModal.close();
        });
        this.todoListForm.addEventListener("submit", (event) => {
            event.preventDefault();
            this.handleFormSubmit();
        });
    }

    handleFormSubmit() {
        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();
        const dueDate = document.getElementById("dueDate").trim();
        const priority = document.getElementById("priority").checked;

        this.addTodo(title, description, dueDate, priority);
        this.todoListForm.reset();
        this.listModal.close();
    }

    addTodo(title, description, dueDate, priority) {
        const newTodo = new Todolist(title, description, dueDate, priority);
        this.list.push(newTodo);
        this.displayTodo();
    }

    removeTodo(todoId) {
        const todoIndex = this.list.findIndex((todo) => todo.id === todoId);
        if(todoIndex !== -1) {
            this.list.splice(todoIndex, 1);
        }
        this.displayTodo();
    }

    createTodoCard(todo) {
        const div = document.createElement("div");
        div.classList.add("card");

        const h3 = document.createElement("h3");
        h3.classList.add("card-title");
        h3.textContent = todo.title;

        const pDescription = document.createElement("p");
        pDescription.classList.add("card-author");
        pDescription.textContent = `${todo.description}`;

        const pDueDate = document.createElement("p");
        pDueDate.classList.add("card-pages");
        pDueDate.textContent = `${todo.dueDate}`;

        const pPriority = document.createElement("p");
        pPriority.classList.add("card-status", todo.priority ? "high-priority" : "low-priority");
        pPriority.textContent = todo.priority ? "High Priority" : "Low Priority";

        const divBtns = document.createElement("div");
        divBtns.classList.add("card-buttons")

        const toggleBtn = document.createElement("button");
        toggleBtn.classList.add("card-buttons");
        toggleBtn.textContent = "Toggle Priority";
        toggleBtn.addEventListener("click", () => {
            book.togglePriority();
            this.displayTodo();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("remove-btn");
        deleteBtn.textContent = "Remove";
        deleteBtn.dataset.id = todo.id;
        deleteBtn.addEventListener("click", () => {
            this.removeTodo(todo.id)
        });

        divBtns.append(toggleBtn, deleteBtn);
        div.append(h3, pDescription, pDueDate, pPriority, divBtns);

        return div;
    }

    displayTodo() {
        this.content.innerHTML = "";
        for(const todo of this.list) {
            const card = this.createTodoCard(todo);
            this.content.append(card);
        }
    }
}