// ========================================
// STATE
// ========================================

// This array is the single source of truth
let items = [];

// ========================================
// DOM ELEMENTS
// ========================================

// Select the elements we need from HTML
const form = document.querySelector("#add-form");
const input = document.querySelector("#name");
const list = document.querySelector("#list");
const count = document.querySelector("#count");

// ========================================
// RENDER
// ========================================

// Rebuild the list from the items array
function render() {
  // Clear the current list
  list.innerHTML = "";

  // Loop through the items array
  items.forEach(function (item) {
    // Create a new <li>
    const li = document.createElement("li");

    // Store the item's ID in data-id
    li.dataset.id = item.id;

    // Display the grocery name
    li.textContent = item.name;

    // If the item is bought, add the .done class
    if (item.done) {
      li.classList.add("done");
    }

    // Create the delete button
    const button = document.createElement("button");

    button.textContent = "Remove";
    button.classList.add("del");

    // Add the button to the <li>
    li.appendChild(button);

    // Add the <li> to the <ul>
    list.appendChild(li);
  });

  // Update the live counter
  count.textContent = `${items.length} ${
    items.length === 1 ? "item" : "items"
  }`;
}

// ========================================
// FORM SUBMISSION
// ========================================

form.addEventListener("submit", function (event) {
  // Prevent the page from refreshing
  event.preventDefault();

  // Get the input value and remove extra spaces
  const name = input.value.trim();

  // Don't add an empty item
  if (name === "") {
    return;
  }

  // Add the new item to the state array
  items.push({
    id: Date.now(),
    name: name,
    done: false,
  });

  // Clear the input field
  input.value = "";

  // Render the updated state
  render();
});

// ========================================
// EVENT DELEGATION
// ========================================

// One event listener on the parent <ul>
list.addEventListener("click", function (event) {
  // Find the closest <li>
  const row = event.target.closest("li");

  // If there is no <li>, stop
  if (!row) {
    return;
  }

  // Get the ID from data-id
  const id = Number(row.dataset.id);

  // ====================================
  // REMOVE ITEM
  // ====================================

  if (event.target.classList.contains("del")) {
    // Create a new array without the clicked item
    items = items.filter(function (item) {
      return item.id !== id;
    });
  }

  // ====================================
  // TOGGLE BOUGHT STATE
  // ====================================
  else {
    // Create a new array with the item's
    // done state toggled
    items = items.map(function (item) {
      if (item.id === id) {
        return {
          ...item,
          done: !item.done,
        };
      }

      return item;
    });
  }

  // Render the updated state
  render();
});

// ========================================
// INITIAL RENDER
// ========================================

render();
