const toDoList = [{
    name:"make dinner",
    dueDate: "2-2-24"},
   {
    name:"wash dishes",
    dueDate:"22-12-2022",
  }
  ];

renderToDoList()

function renderToDoList() {
  let toDoListHTML = "";

  toDoList.forEach((toDoObject, index) => {
    const { name, dueDate } = toDoObject
    const html = `
    <div>${name}</div>
    <div>${dueDate}</div>
    <button class= "delete-btn js-delete-button"
    >Delete</button>
    `
    toDoListHTML += html
  })

  document.querySelector(".js-to-do-list")
    .innerHTML = toDoListHTML;

  document.querySelectorAll(".js-delete-button")
    .forEach((deleteButton, index) => {
      deleteButton.addEventListener("click", () => {
        toDoList.splice(index, 1);
        renderToDoList();
      })
    })
    
  
}
  
document.querySelector(".js-add-button").addEventListener("click", () => {
  addToDo()
} )



function addToDo() {
  const inputElement = document.querySelector(".js-task-input")
  const name = inputElement.value

  const dateInputElement = document.querySelector(".js-due-date-input")
  const dueDate = dateInputElement.value

  toDoList.push({
    //name: name,
    //dueDate: dueDate,
    name,
    dueDate, 
  })


  inputElement.value = "";

  renderToDoList();
}