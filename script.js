
const habits = [
  {
    id: 1,
    name: "Drink water",
    emoji: "💧",
    completedDates: [],
    streak: 12
  },
  {
    id: 2,
    name: "Read 20 pages",
    emoji: "📚",
    completedDates: [],
    streak: 7
  },
  {
    id: 3,
    name: "Morning run",
    emoji: "🏃",
    completedDates: [],
    streak: 4
  },
  {
    id: 4,
    name: "Meditate",
    emoji: "🧘",
    completedDates: [],
    streak: 3
  },
  {
    id: 5,
    name: "Code for 1 hour",
    emoji: "💻",
    completedDates: [],
    streak: 3
  }
];


function createHabitCard(habit) {
  const card = document.createElement("article");

  const title = document.createElement("h3");
  title.textContent = `${habit.emoji} ${habit.name}`;

  const streak = document.createElement("p");
  streak.textContent = `🔥 ${habit.streak} day streak`;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Complete";

  card.append(title, streak, button);

  return card;
}


function renderHabits(habitList) {
  const habitsSection = document.getElementById("habits-section");

  habitsSection.querySelectorAll("article").forEach(function (card) {
    card.remove();
  });

  habitList.forEach(function (habit) {
    const card = createHabitCard(habit);
    habitsSection.append(card);
  });
}

renderHabits(habits);

const habits = [
  {
    id: 1,
    name: "Drink water",
    emoji: "💧",
    completedDates: [],
    streak: 12
  },
  {
    id: 2,
    name: "Read 20 pages",
    emoji: "📚",
    completedDates: [],
    streak: 7
  },
  {
    id: 3,
    name: "Morning run",
    emoji: "🏃",
    completedDates: [],
    streak: 4
  },
  {
    id: 4,
    name: "Meditate",
    emoji: "🧘",
    completedDates: [],
    streak: 3
  },
  {
    id: 5,
    name: "Code for 1 hour",
    emoji: "💻",
    completedDates: [],
    streak: 3
  }
];

const habitForm = document.getElementById("habit-form");
const habitNameInput = document.getElementById("habit-name");
const formMessage = document.getElementById("form-message");
const habitsSection = document.getElementById("habits-section");


function createHabitCard(habit) {
  const card = document.createElement("article");

  const title = document.createElement("h3");
  title.textContent = `${habit.emoji} ${habit.name}`;

  const streak = document.createElement("p");
  streak.textContent = `🔥 ${habit.streak} day streak`;

  const completeButton = document.createElement("button");
  completeButton.type = "button";
  completeButton.textContent = "Complete";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${habit.name}`);

  deleteButton.addEventListener("click", function () {
    deleteHabit(habit.id);
  });

  card.append(title, streak, completeButton, deleteButton);

  return card;
}

function renderHabits() {
 
  habitsSection.querySelectorAll("article, .empty-message")
    .forEach(function (element) {
      element.remove();
    });

  if (habits.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "No habits yet. Add one to get started!";
    habitsSection.append(message);
    return;
  }

  habits.forEach(function (habit) {
    habitsSection.append(createHabitCard(habit));
  });
}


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
    formMessage.textContent = "You already have a habit with that name.";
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
    completedDates: [],
    streak: 0
  };

  habits.push(newHabit);
  renderHabits();

  habitForm.reset();
  formMessage.textContent = "Habit added!";
  habitNameInput.focus();
}


function deleteHabit(id) {
  const index = habits.findIndex(function (habit) {
    return habit.id === id;
  });

  if (index === -1) {
    return;
  }

  const confirmed = confirm(`Delete "${habits[index].name}"?`);

  if (confirmed) {
    habits.splice(index, 1);
    renderHabits();
  }
}

habitForm.addEventListener("submit", addHabit);


renderHabits();
