const API_BASE = window.location.hostname === 'localhost' 
  ? 'http://localhost:5000/api' 
  : '/api';

// DOM elements
const itemForm = document.getElementById('itemForm');
const itemsList = document.getElementById('itemsList');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

// Event listeners
itemForm.addEventListener('submit', addItem);
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => filterItems(btn.dataset.filter));
});

// Load items on page load
document.addEventListener('DOMContentLoaded', loadItems);

// Functions
async function loadItems() {
  try {
    const response = await fetch(`${API_BASE}/items`);
    const items = await response.json();
    displayItems(items);
  } catch (error) {
    console.error('Error loading items:', error);
  }
}

function displayItems(items) {
  itemsList.innerHTML = '';
  
  const filteredItems = currentFilter === 'all' 
    ? items 
    : items.filter(item => item.status === currentFilter);
  
  filteredItems.forEach(item => {
    const itemElement = document.createElement('div');
    itemElement.classList.add('item-card', item.status);
    itemElement.innerHTML = `
      <h3>${item.itemName}</h3>
      <p>${item.description}</p>
      <p><strong>Location:</strong> ${item.location}</p>
      <p><strong>Contact:</strong> ${item.contact}</p>
      <p><strong>Date:</strong> ${new Date(item.date).toLocaleDateString()}</p>
      <span class="status ${item.status}">${item.status}</span>
    `;
    itemsList.appendChild(itemElement);
  });
}

async function addItem(e) {
  e.preventDefault();
  
  const newItem = {
    itemName: document.getElementById('itemName').value,
    description: document.getElementById('description').value,
    location: document.getElementById('location').value,
    status: document.getElementById('status').value,
    contact: document.getElementById('contact').value
  };
  
  try {
    const response = await fetch(`${API_BASE}/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newItem)
    });
    
    if (response.ok) {
      itemForm.reset();
      loadItems();
    }
  } catch (error) {
    console.error('Error adding item:', error);
  }
}

function filterItems(filter) {
  currentFilter = filter;
  
  // Update active button
  filterButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  
  loadItems();
}