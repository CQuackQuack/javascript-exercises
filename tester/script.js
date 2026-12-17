const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

const paragraph = document.createElement("p");
paragraph.classList.add("paragraph");
paragraph.textContent = "Hey I'm red!";
paragraph.style.color = "red";
container.appendChild(paragraph);

const blueHeader = document.createElement("h3");
blueHeader.classList.add("blue-header");
blueHeader.textContent = "I'm a blue h3!";
blueHeader.style.color = "blue";
container.appendChild(blueHeader);

const blackpinkDiv = document.createElement("div");
blackpinkDiv.classList.add("black-pink-div");
blackpinkDiv.setAttribute(
  "style",
  "border: 1px solid black; background-color: pink;",
);
container.appendChild(blackpinkDiv);

const childHeader = document.createElement("h1");
childHeader.classList.add("child-header");
childHeader.textContent = "I'm in a div";
blackpinkDiv.appendChild(childHeader);

const childParagraph = document.createElement("p");
childParagraph.classList.add("child-paragraph");
childParagraph.textContent = "ME TOO!";
blackpinkDiv.appendChild(childParagraph);

const btn = document.querySelector("#btn");
btn.addEventListener("click", function (e) {
  e.target.style.background = "blue";
});

const buttons = document.querySelectorAll(".button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    alert(button.id);
  });
});
