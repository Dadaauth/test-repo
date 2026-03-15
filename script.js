// Get references to existing elements
const button = document.getElementById("addBtn");
const container = document.getElementById("taskContainer");

let taskNumber = 1;

// When the button is clicked
button.addEventListener("click", function () {

    // Create a new div element
    const task = document.createElement("div");

    // Create a text node
    const text = document.createTextNode("Task " + taskNumber);

    // Add the text into the div
    task.appendChild(text);

    // Style the element
    task.style.padding = "10px";
    task.style.margin = "5px";
    task.style.backgroundColor = "#e3f2fd";
    task.style.border = "1px solid #2196f3";

    // Add the new element to the container
    container.appendChild(task);

    taskNumber++;
});
