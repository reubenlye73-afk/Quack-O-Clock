const dailyItems = {
  goal: [
    "Spend five minutes tidying one small spot.",
    "Step outside for a few minutes.",
    "Learn one new thing.",
    "Take a short break from your screen.",
    "Make something just for fun.",
    "Write down one thing you got done today.",
    "Tell someone one thing you appreciate about them."
  ],

  encouragement: [
    "A tiny start is still a start.",
    "You can take things one step at a time.",
    "Progress can be quiet.",
    "You’re allowed to learn as you go.",
    "You don’t have to do everything at once.",
    "A break can be part of making progress.",
    "You can try again later."
  ],

  joke: [
    "Why did the duck bring a pencil? To draw its own conclusions!",
    "What time do ducks wake up? At the quack of dawn!",
    "What do ducks put in their soup? Quackers!",
    "Why did the duck bring a notebook? To jot down its quackulations!",
    "Why did the duck sit by the computer? It wanted to surf the web!",
    "What’s a duck’s favorite snack? Cheese and quackers!",
    "Why was the duck such a good detective? It always quacked the case!"
  ],

  question: [
    "What’s a small thing that made you smile recently?",
    "What’s something you’d like to learn?",
    "What song puts you in a good mood?",
    "If you invented a holiday, what would it celebrate?",
    "Which animal would make the funniest neighbor?",
    "What food could you happily eat again?",
    "If you could visit any place for a day, where would you go?"
  ]
};

const now = new Date();
const localMidnight = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate()
);
const dayNumber = Math.floor(localMidnight.getTime() / 86400000);

function getTodaysItem(items) {
  return items[dayNumber % items.length];
}

document.getElementById("goal").textContent =
  getTodaysItem(dailyItems.goal);

document.getElementById("encouragement").textContent =
  getTodaysItem(dailyItems.encouragement);

document.getElementById("joke").textContent =
  getTodaysItem(dailyItems.joke);

document.getElementById("question").textContent =
  getTodaysItem(dailyItems.question);
