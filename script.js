
const events = [
    {
        id: 1,
        name: "Music Festival",
        category: "Music",
        date: "2027-01-15",
        location: "Hyderabad",
        price: 500
    },
    {
        id: 2,
        name: "Tech Conference",
        category: "Technology",
        date: "2027-02-10",
        location: "Bangalore",
        price: 1000
    },
    {
        id: 3,
        name: "Cricket Tournament",
        category: "Sports",
        date: "2027-03-05",
        location: "Chennai",
        price: 300
    },
    {
        id: 4,
        name: "Web Development Workshop",
        category: "Education",
        date: "2027-04-12",
        location: "Hyderabad",
        price: 700
    },
    {
        id: 5,
        name: "Live Concert",
        category: "Music",
        date: "2027-05-20",
        location: "Mumbai",
        price: 800
    }
];

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
let selectedEventId = null;

function displayEvents() {
    const list = document.getElementById("eventList");
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const filtered = events.filter(event => {
        return (
            event.name.toLowerCase().includes(search) &&
            (category === "All" || event.category === category)
        );
    });

    list.innerHTML = "";

    if (filtered.length === 0) {
        list.innerHTML = "<p>No events found.</p>";
        return;
    }

    filtered.forEach(event => {
        list.innerHTML += `
            <div class="event-card">
                <h3>${event.name}</h3>
                <p><strong>Category:</strong> ${event.category}</p>
                <p><strong>Date:</strong> ${event.date}</p>
                <p><strong>Location:</strong> ${event.location}</p>
                <p><strong>Ticket Price:</strong> ₹${event.price}</p>
                <button onclick="openBooking(${event.id})">
                    Book Tickets
                </button>
            </div>
        `;
    });
}

function openBooking(id) {
    selectedEventId = id;

    const event = events.find(item => item.id === id);

    document.getElementById("selectedEvent").textContent = event.name;
    document.getElementById("customerName").value = "";
    document.getElementById("ticketQuantity").value = 1;

    updateTotal();

    document.getElementById("bookingModal").style.display = "flex";
}

function updateTotal() {
    const event = events.find(item => item.id === selectedEventId);
    if (!event) return;

    let quantity = Number(document.getElementById("ticketQuantity").value);

    if (!Number.isInteger(quantity) || quantity < 1) {
        quantity = 1;
    }

    document.getElementById("totalPrice").textContent =
        "Total: ₹" + (event.price * quantity);
}

function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
}

function confirmBooking() {
    const name = document.getElementById("customerName").value.trim();
    const quantity = Number(document.getElementById("ticketQuantity").value);

    const event = events.find(item => item.id === selectedEventId);

    if (!name) {
        alert("Please enter your name!");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid ticket quantity!");
        return;
    }

    const booking = {
        id: Date.now(),
        customer: name,
        event: event.name,
        date: event.date,
        quantity: quantity,
        total: event.price * quantity
    };

    bookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("🎉 Ticket Booking Successful!");

    closeModal();
    displayBookings();
}

function displayBookings() {
    const list = document.getElementById("bookingList");

    list.innerHTML = "";

    if (bookings.length === 0) {
        list.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    bookings.forEach(booking => {
        list.innerHTML += `
            <div class="booking-item">
                <h3>${booking.event}</h3>
                <p>Customer: ${booking.customer}</p>
                <p>Date: ${booking.date}</p>
                <p>Tickets: ${booking.quantity}</p>
                <p>Total: ₹${booking.total}</p>
                <button onclick="deleteBooking(${booking.id})">
                    Cancel Booking
                </button>
            </div>
        `;
    });
}

function deleteBooking(id) {
    if (!confirm("Are you sure you want to cancel this booking?")) {
        return;
    }

    bookings = bookings.filter(booking => booking.id !== id);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    displayBookings();
}

displayEvents();
displayBookings();
