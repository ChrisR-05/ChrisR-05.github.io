
const form = document.getElementById("contact");
const nameInput = document.getElementById("name");
const feedback = document.getElementById("feedback");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const value = nameInput.value.trim();
    let message; 
    if (value.length < 3 || value.length > 20) {
        message = "Name must be at 3-20 letters."
        feedback.className = "error";
    } else {
        message = "Accepted.";
        feedback.className = "success";

    }

    feedback.textContent = message; 
});

const contact = document.getElementById("contact")
const toggle = document.getElementById("toggle")

function togglecontact(form) {
    form.hidden = !form.hidden;
}

toggle.addEventListener("click", () => togglecontact(contact));

const theme = document.getElementById("theme");

function toggledark() {
    document.body.classList.toggle("dark");
}

theme.addEventListener("click", toggledark);


const projects = [
    {title: "Project 1", description: "This project demonstrates a basic website layout with a navigation bar, header, paragraph, and footer.", image: "images/project1.jpg", alt:"Website with a white background and simple structure.", width: 400, height: 400},
    {title: "Project 2", description: "This project demonstrates a basic website layout with blue theming and three boxes at the center of the page obtained through CSS.", image: "images/project2.jpg", alt:"Website with blue background and blue styling.", width: 400, height: 400},
    {title: "Project 3", description: "This project demonstrates a basic website layout with green theming and a button that changes the text in a box using JavaScript.", image: "images/project3.jpg", alt:"Website with green background and styling with a button in the middle that uses JavaScript.", width: 400, height: 400}
];
const Json = JSON.stringify(projects);
const parsed = JSON.parse(Json);

const projectgrid = document.querySelector(".project-grid");

parsed.forEach((project) => {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img"); 
    image.src=project.image;
    image.alt = project.alt;
    image.width = project.width;
    image.height = project.height;

    const title = document.createElement("h4");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;


    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);

    projectgrid.appendChild(card);
});

