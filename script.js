// Room Form Submission (Admin)
const roomForm = document.getElementById("roomForm");
const roomTable = document.getElementById("roomTable");
let editIndex = null;

if (roomForm) {
  roomForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(roomForm);
    const imageFile = formData.get("image");

    const reader = new FileReader();
    reader.onload = function () {
      const newRoom = {
        roomType: formData.get("roomType"),
        price: formData.get("price"),
        stock: formData.get("stock"),
        image: reader.result
      };

      let rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
      if (editIndex !== null) {
        rooms[editIndex] = newRoom;
        editIndex = null;
      } else {
        rooms.push(newRoom);
      }

      localStorage.setItem("rooms", JSON.stringify(rooms));
      loadRooms();
      roomForm.reset();
    };

    if (imageFile) {
      reader.readAsDataURL(imageFile);
    }
  });

  function loadRooms() {
    const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
    roomTable.innerHTML = "";
    rooms.forEach((room, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${room.roomType}</td>
        <td>₹${room.price}</td>
        <td>${room.stock}</td>
        <td><img src="${room.image}" alt="Room Image" width="100"/></td>
        <td>
          <button onclick="editRoom(${index})">Edit</button>
          <button onclick="deleteRoom(${index})">Delete</button>
        </td>
      `;
      roomTable.appendChild(row);
    });
  }

  window.editRoom = function(index) {
    const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
    const room = rooms[index];
    roomForm.roomType.value = room.roomType;
    roomForm.price.value = room.price;
    roomForm.stock.value = room.stock;
    editIndex = index;
  };

  window.deleteRoom = function(index) {
    let rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
    rooms.splice(index, 1);
    localStorage.setItem("rooms", JSON.stringify(rooms));
    loadRooms();
  };

  loadRooms();
}

// Booking Page Dropdown
const roomDropdown = document.getElementById("roomTypeDropdown");
if (roomDropdown) {
  const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
  rooms.forEach(room => {
    const option = document.createElement("option");
    option.value = room.roomType;
    option.textContent = `${room.roomType} - ₹${room.price}`;
    roomDropdown.appendChild(option);
  });
}

// Add Room Logic
document.getElementById("roomForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const form = e.target;
  const room = {
    title: form.title.value,
    description: form.description.value,
    price: form.price.value,
    image: form.image.value
  };
  const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
  rooms.push(room);
  localStorage.setItem("rooms", JSON.stringify(rooms));
  alert("Room added!");
  form.reset();
});
// View Rooms Page Display
const roomContainer = document.getElementById("room-container");
if (roomContainer) {
  const rooms = JSON.parse(localStorage.getItem("rooms") || "[]");
  rooms.forEach(room => {
    const card = document.createElement("div");
    card.className = "room-card";
    card.innerHTML = `
      <img src="${room.image}" alt="Room Image">
      <div class="room-details">
        <h3>${room.title}</h3>
        <p>${room.description}</p>
        <p style="color: blue">Price: ${room.price}/- per night</p>
        <button onclick="location.href='booking.html'">Book Now</button>
      </div>
    `;
    roomContainer.appendChild(card);
  });
}


// Handle Booking Submission
const bookingForm = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(bookingForm);
    const booking = {
      name: formData.get("name"),
      roomType: formData.get("roomType"),
      checkin: formData.get("checkin"),
      checkout: formData.get("checkout")
    };

    let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    confirmation.textContent = "Booking successful!";
    bookingForm.reset();
  });
}
function loadBookings() {
  const bookingTable = document.getElementById("bookingTable");
  if (!bookingTable) return;

  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  bookingTable.innerHTML = "";

  bookings.forEach(booking => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${booking.name}</td>
      <td>${booking.roomType}</td>
      <td>${booking.checkin}</td>
      <td>${booking.checkout}</td>
    `;
    bookingTable.appendChild(row);
  });
}

loadBookings();

// Display Bookings in Admin Panel
const bookingsTable = document.querySelector("#bookingsTable tbody");
if (bookingsTable) {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  bookings.forEach((b, i) => {
    const row = bookingsTable.insertRow();
    row.innerHTML = `<td>${i+1}</td><td>${b.name}</td><td>${b.roomType}</td><td>${b.checkin}</td><td>${b.checkout}</td>`;
  });
}

const title = document.getElementById("roomTitle").value;
const description = document.getElementById("roomDescription").value;
const price = document.getElementById("roomPrice").value;
const image = document.getElementById("roomImage").value;

if (title && description && price && image) {
  const room = { title, description, price, image };
  // Save to localStorage
} else {
  alert("Please fill in all fields");
}

roomCard.innerHTML = `
  <img src="${room.image}" alt="Room Image">
  <h3>${room.title}</h3>
  <p>${room.description}</p>
  <p><strong>Price:</strong> ${room.price}/- per night</p>
  <button>Book Now</button>
`;
console.log(localStorage.getItem("rooms"))