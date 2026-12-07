const serviceDialog = document.querySelector('#service-dialog');
const dialogContent = document.querySelector('#dialog-content');
const closeDialog = document.querySelector('#close-dialog');
closeDialog.addEventListener('click', () => {
    serviceDialog.close();
});
async function loadServices() {
    try {
        const response = await fetch('data/haircuts.json');
        if (!response.ok) {
            throw new Error('Failed to fetch services');
        }
        const services = await response.json();
        const servicesContainer = document.querySelector('#services-container');
        servicesContainer.innerHTML = services.map(service => `
            <article class="service-card">
                <h3>${service.name}</h3>
                <p>${service.description}</p>
                <p class="price">₦${service.price.toLocaleString()}</p>
                <p class="duration">${service.duration}</p>
                <button class="view-details">View Details</button>
            </article>
        `).join('');
        servicesContainer.addEventListener('click', (event) => {
    if (event.target.closest('view-details')) {
        const card = event.target.closest('.service-card');
        const serviceName = card.querySelector('h3').textContent;
        const serviceDescription = card.querySelector('p').textContent;

        dialogContent.textContent = `${serviceName}: ${serviceDescription}`;
        serviceDialog.showModal();
    }
});
    } catch (error) {
        console.error('Error loading services:', error);
    }
}
loadServices();
