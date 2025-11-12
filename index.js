document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("b").addEventListener("click", addListItem) 
})

const addListItem = () => {
    let todoListItems = document.getElementById("f")
    let inputValue = document.getElementById("i").value
    console.log(inputValue)
    let newListItem = document.createElement("div")
    let checkBox = document.createElement("input")
    checkBox.type = "checkbox"
    checkBox.name = "tasks"
    checkBox.checked = false
    let label = document.createElement("label")
    label.textContent = inputValue
    newListItem.appendChild(checkBox)
    newListItem.appendChild(label)
    todoListItems.appendChild(newListItem)
}