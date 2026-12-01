import { attractions } from "../data/discover.mjs";
const gallery = document.querySelector("#discover-gallery");
attractions.forEach(attraction => {
        const card = document.createElement("article");
        card.classList.add("discover-card");
        const heading = document.createElement("h2");
        heading.textContent = attraction.name;
        const figure = document.createElement("figure");
        const image = document.createElement("img");

        image.src = attraction.image;
        image.alt = `Photo of ${attraction.name}`;
        image.loading = "lazy";
        image.width = 300;
        image.height = 200;

       figure.appendChild(image);
       const address = document.createElement("address");
       address.textContent = attraction.address;
       const description = document.createElement("p");
       description.textContent = attraction.description;
       const button = document.createElement("button");
       button.textContent = "Learn More";
       button.type = "button";
       card.appendChild(heading);
       card.appendChild(figure);
       card.appendChild(address);
       card.appendChild(description);
       card.appendChild(button);
       gallery.appendChild(card);
    
});

const visitMessage = document.querySelector("#visit-message-text");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {

    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";

} else {

    const daysSinceVisit = Math.floor(
        (currentVisit - Number(lastVisit)) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceVisit < 1) {

        visitMessage.textContent = "Back so soon! Awesome!";

    } else {

        const dayText = daysSinceVisit === 1 ? "day" : "days";

        visitMessage.textContent =
            `You last visited ${daysSinceVisit} ${dayText} ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);
document.querySelector("#current-year").textContent =
    new Date().getFullYear();


// Display last modified date

document.querySelector("#last-modified").textContent =
    `Last modified: ${document.lastModified}`;
