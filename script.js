// Default habits

const defaultHabits = [
  {
    id: 1,
    name: "Drink water",
    emoji: "💧",
    completedDates: []
  },
  {
    id: 2,
    name: "Read 20 pages",
    emoji: "📚",
    completedDates: []
  },
  {
    id: 3,
    name: "Morning run",
    emoji: "🏃",
    completedDates: []
  },
  {
    id: 4,
    name: "Meditate",
    emoji: "🧘",
    completedDates: []
  },
  {
    id: 5,
    name: "Code for 1 hour",
    emoji: "💻",
    completedDates: []
  }
];


// Select HTML elements

const habitForm = document.getElementById("habit-form");

const habitNameInput = document.getElementById("habit-name");

const formMessage = document.getElementById("form-message");

const habitsGrid = document.getElementById("habits-grid");

const storageMessage = document.getElementById("storage-message");


// Get today's local date

function getToday() {

  const date = new Date();

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;

}


// Display current date

function showDate() {

  const dateElement = document.getElementById("current-date");

  dateElement.textContent = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

}


// Load habits from localStorage

function loadHabits() {

  try {

    const savedData = localStorage.getItem("habitly-habits");

    if (savedData !== null) {

      const parsedData = JSON.parse(savedData);

      if (
        Array.isArray(parsedData) &&
        parsedData.every(function (habit) {

          return habit &&
            typeof habit.id === "number" &&
            typeof habit.name === "string" &&
            typeof habit.emoji === "string" &&
            Array.isArray(habit.completedDates);

        })
      ) {

        return parsedData;

      }

      storageMessage.textContent = "Saved habits could not be read.";

    }

  } catch (error) {

    storageMessage.textContent = "Saved habits could not be loaded.";

  }

  return defaultHabits;

}


// Habit data

let habits = loadHabits();


// Save habits

function saveHabits() {

  try {

    localStorage.setItem(
      "habitly-habits",
      JSON.stringify(habits)
    );

    storageMessage.textContent = "";

  } catch (error) {

    storageMessage.textContent =
      "Your changes could not be saved in this browser.";

  }

}


// Create one habit card

function createHabitCard(habit) {

  const card = document.createElement("article");

  const title = document.createElement("h3");

  title.textContent = `${habit.emoji} ${habit.name}`;


  const actions = document.createElement("div");

  actions.className = "card-actions";


  const completeButton = document.createElement("button");

  completeButton.type = "button";

  completeButton.className = "complete-button";


  const today = getToday();

  const isDone = habit.completedDates.includes(today);


  if (isDone) {

    completeButton.textContent = "✓ Done";

    completeButton.classList.add("is-done");

  } else {

    completeButton.textContent = "Complete";

  }


  completeButton.setAttribute(
    "aria-pressed",
    String(isDone)
  );


  completeButton.addEventListener("click", function () {

    toggleHabit(habit.id);

  });


  const deleteButton = document.createElement("button");

  deleteButton.type = "button";

  deleteButton.className = "delete-button";

  deleteButton.textContent = "Delete";


  deleteButton.setAttribute(
    "aria-label",
    `Delete ${habit.name}`
  );


  deleteButton.addEventListener("click", function () {

    deleteHabit(habit.id);

  });


  actions.append(completeButton, deleteButton);

  card.append(title, actions);


  return card;

}


// Update Done today

function updateSummary(habitList) {

  const today = getToday();

  const doneCount = habitList.filter(function (habit) {

    return habit.completedDates.includes(today);

  }).length;


  const doneToday = document.getElementById("done-today");

  doneToday.textContent = `${doneCount}/${habitList.length}`;

}


// Render all habit cards

function renderHabits(habitList) {

  habitsGrid.textContent = "";


  if (habitList.length === 0) {

    const message = document.createElement("p");

    message.className = "empty-message";

    message.textContent =
      "No habits yet. Add your first habit to get started!";

    habitsGrid.append(message);

  } else {

    habitList.forEach(function (habit) {

      const card = createHabitCard(habit);

      habitsGrid.append(card);

    });

  }


  updateSummary(habitList);

}


// Add habit

function addHabit(event) {

  event.preventDefault();


  const name = habitNameInput.value.trim();


  if (name === "") {

    formMessage.textContent = "Please enter a habit name.";

    habitNameInput.focus();

    return;

  }


  const alreadyExists = habits.some(function (habit) {

    return habit.name.toLowerCase() === name.toLowerCase();

  });


  if (alreadyExists) {

    formMessage.textContent =
      "You already have a habit with this name.";

    habitNameInput.focus();

    return;

  }


  const selectedEmoji = document.querySelector(
    'input[name="emoji"]:checked'
  ).value;


  const newHabit = {

    id: Date.now(),

    name: name,

    emoji: selectedEmoji,

    completedDates: []

  };


  habits.push(newHabit);


  saveHabits();

  renderHabits(habits);


  habitForm.reset();

  formMessage.textContent = "Habit added successfully!";

  habitNameInput.focus();

}


// Complete or undo habit

function toggleHabit(id) {

  const habit = habits.find(function (item) {

    return item.id === id;

  });


  if (!habit) {

    return;

  }


  const today = getToday();


  if (habit.completedDates.includes(today)) {

    habit.completedDates = habit.completedDates.filter(
      function (date) {

        return date !== today;

      }
    );

  } else {

    habit.completedDates.push(today);

  }


  saveHabits();

  renderHabits(habits);

}


// Delete habit

function deleteHabit(id) {

  const habit = habits.find(function (item) {

    return item.id === id;

  });


  if (!habit) {

    return;

  }


  const confirmed = confirm(
    `Delete "${habit.name}"?`
  );


  if (confirmed) {

    habits = habits.filter(function (item) {

      return item.id !== id;

    });


    saveHabits();

    renderHabits(habits);

  }

}


// Daily quote API

async function loadQuote() {

  const quoteText = document.getElementById("quote-text");

  const quoteAuthor = document.getElementById("quote-author");


  const fallbackQuotes = [

    {
      quote: "Small steps make big progress.",
      author: "Habitly"
    },

    {
      quote: "Build a habit one day at a time.",
      author: "Habitly"
    },

    {
      quote: "Consistency helps you grow.",
      author: "Habitly"
    }

  ];


  quoteText.textContent = "Loading...";

  quoteAuthor.textContent = "";


  try {

    const response = await fetch(
      "https://dummyjson.com/quotes/random"
    );


    if (!response.ok) {

      throw new Error("Failed to load quote.");

    }


    const data = await response.json();


    if (!data.quote) {

      throw new Error("Quote is missing.");

    }


    quoteText.textContent = data.quote;

    quoteAuthor.textContent = `— ${data.author || "Unknown"}`;


  } catch (error) {


    const randomIndex = Math.floor(
      Math.random() * fallbackQuotes.length
    );


    const fallback = fallbackQuotes[randomIndex];


    quoteText.textContent = fallback.quote;

    quoteAuthor.textContent = `— ${fallback.author}`;

  }

}


// Form event

habitForm.addEventListener("submit", addHabit);


// Start the application

showDate();

renderHabits(habits);

loadQuote();
