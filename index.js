document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("b").addEventListener("click", addListItem) 
})

const addListItem = () => {
    let todoListItems = document.getElementById("l")
    let inputValue = document.getElementById("i").value
    console.log(inputValue)
    let newListItem = document.createElement("li")
    newListItem.textContent = inputValue
    todoListItems.appendChild(newListItem)
}