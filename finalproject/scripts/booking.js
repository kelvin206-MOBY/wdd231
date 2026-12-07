import { saveBooking } from './storage.js';
const bookingForm = document.querySelector('#appointment-form');
bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(bookingForm);
    const booking = Object.fromEntries(formData.entries());
    saveBooking(booking);
    const params = new URLSearchParams(booking);
    window.location.href = `thankyou.html?${params.toString()}`;
    
});