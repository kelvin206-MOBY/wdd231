export function saveBooking(booking) {
    const bookings = JSON.parse(localStorage.getItem('kelvinBookings')) || [];

bookings.push(booking);

localStorage.setItem('kelvinBookings', JSON.stringify(bookings));

}
