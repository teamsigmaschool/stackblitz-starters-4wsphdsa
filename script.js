// Select DOM elements
const guestInput = document.getElementById('guest-name');
const addButton = document.getElementById('add-guest');
const guestList = document.getElementById('guest-list');
const message = document.getElementById('guest-message');

// Guest array
const guests = [];

// Function to add guest
function addGuest() {
  const name = guestInput.value.trim();
  if (name === '') {
    message.textContent = '❌ Please enter a guest name!';
    return;
  }

  guests.push(name);

  const listItem = document.createElement('li');
  listItem.textContent = name;
  guestList.appendChild(listItem);

  message.textContent = `✅ ${name} was added to the guest list!`;
  guestInput.value = '';
}

// Add event listener
addButton.addEventListener('click', addGuest);
