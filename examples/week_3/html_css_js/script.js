// Selecting elements from the DOM

const elementById = document.getElementById("unique");
console.log(elementById);

const elementsByClass = document.getElementsByClassName("list_item");
console.log(elementsByClass);

const elementsByTagName = document.getElementsByTagName("p");
console.log(elementsByTagName);

// Using CSS Selector
const elementBySelector = document.querySelector("h1");
console.log(elementBySelector);

const elementsBySelectorAll = document.querySelectorAll(".list_item");
console.log(elementsBySelectorAll);

// Traversing DOM
// We navigate through the structure of the HTML document to access elements, their attributes, and their content.

const parentElement = elementBySelector.parentNode;
console.log(parentElement);

const childElements = parentElement.children;
console.log(childElements);


// manipulating the DOM

const element = document.querySelector("p");
element.textContent = "New Content test";
element.innerHTML = "<strong>new HTML content</strong>"

// Adding / Removing Elements

const newElements = document.createElement("p");
newElements.textContent = "New Paragraph";
document.body.appendChild(newElements);

newElements.parentNode.removeChild(newElements);


// Events and Listeners
// Events
// Events are actions or occurrences that can happen in the browser, like a user clicking a button, pressing a key, or moving the mouse

// Event Listeners
// THese are JS functions that listen for specific events on HTML elements
// When the specified event occurs, the event listener function is executed

// Attaching Event Listeners
// You can attach an event listener to an HTML element using the addEventListener() method
// This method takes two arguments, the type of event to listen for and the function to execute when the event occurs

const button = document.createElement("button");
button.textContent = "Click Me";

document.body.appendChild(button);

// Event object
// When the event occurs, an event object is created and passed to the event listener function

const alertFunction = (event) => {
    console.log(event.target);
    alert("Button Clicked");
}

button.addEventListener("click", alertFunction);

button.removeEventListener("click", alertFunction);