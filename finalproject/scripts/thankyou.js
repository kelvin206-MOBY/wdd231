const params = new URLSearchParams(window.location.search);

const bookingDetails = document.querySelector('#booking-details');
const name = params.get('name');
const email = params.get('email');
const phone = params.get('phone');
const service = params.get('service');
const date = params.get('date');
const time = params.get('time');

bookingDetails.textContent = `
    Name: ${name}
    Email: ${email}
    Phone: ${phone}
    Service: ${service}
    Date: ${date}
    Time: ${time}
`;
