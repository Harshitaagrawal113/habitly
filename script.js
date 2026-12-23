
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
