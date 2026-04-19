#!/usr/bin/env node
import readline from 'readline-sync';
import chalk from 'chalk';

// Sample trivia questions (array of objects)
const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "Mars"
  },
  {
    question: "What is the largest mammal?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
    answer: "Blue Whale"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What year was JavaScript launched?",
    options: ["1996", "1995", "1994", "None of the above"],
    answer: "1995"
  }
];

// Game state
let score = 0;
let currentQuestionIndex = 0;
let timeLeft = 10;
let timer;

// Function to start the game
function startGame() {
  console.log(chalk.bold.cyan("\n🎮 Welcome to CLI Trivia Game! 🎮"));
  console.log(chalk.bold.yellow("You have 10 seconds per question. Let's begin!\n"));
  askQuestion();
}

// Function to ask a question
function askQuestion() {
  if (currentQuestionIndex >= questions.length) {
    endGame();
    return;
  }

  const question = questions[currentQuestionIndex];
  console.log(chalk.bold.green(`\nQuestion ${currentQuestionIndex + 1}: ${question.question}`));
  question.options.forEach((option, index) => {
    console.log(chalk.white(`${index + 1}. ${option}`));
  });

  timeLeft = 10;
  updateTimerDisplay();

  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      clearInterval(timer);
      console.log(chalk.red("\n⏰ Time's up!"));
      currentQuestionIndex++;
      askQuestion();
    }
  }, 1000);

  const userAnswerIndex = readline.questionInt(chalk.bold.magenta("\nYour answer (1-4): ")) - 1;
  clearInterval(timer);

  if (userAnswerIndex >= 0 && userAnswerIndex < question.options.length) {
    const userAnswer = question.options[userAnswerIndex];
    if (userAnswer === question.answer) {
      console.log(chalk.green("\n✅ Correct!"));
      score++;
    } else {
      console.log(chalk.red(`\n❌ Incorrect! The correct answer is: ${question.answer}`));
    }
  } else {
    console.log(chalk.red("\n❌ Invalid input!"));
  }

  currentQuestionIndex++;
  askQuestion();
}

// Function to update the timer display
function updateTimerDisplay() {
  readline.question(chalk.bold.blue(`\rTime left: ${timeLeft}s   `), { hideEchoBack: true });
}

// Function to end the game
function endGame() {
  console.log(chalk.bold.cyan("\n🎉 Game Over! 🎉"));
  console.log(chalk.bold.yellow(`\nYour final score: ${score}/${questions.length}`));
  const percentage = (score / questions.length * 100).toFixed(2);
  console.log(chalk.bold.green(`Score: ${percentage}%\n`));
  process.exit(0);
}

// Start the game
startGame();