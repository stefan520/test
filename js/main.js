/*
  This is a JavaScript file - it makes the webpage INTERACTIVE.
  Think of it like the nervous system that responds to actions.
  
  WHAT YOU'LL LEARN:
  - How to respond to button clicks
  - How to change things on the page dynamically
  - How to store and use data
*/

// ========================================
// GLOBAL VARIABLES
// (Data we want to keep track of)
// ========================================

// Counter for the click button
let clickCount = 0;

// List of skills we've learned (starts with the basics)
let skills = [
    "How to create a Git repository",
    "How to make commits",
    "How to push to GitHub"
];

// ========================================
// FUNCTION: Change Background Color
// Called when color buttons are clicked
// ========================================
function changeColor(color) {
    /*
      document.body is the whole webpage body
      style.backgroundColor changes its background color
    */
    document.body.style.backgroundColor = color;
    
    // Optional: Save the color preference
    console.log("Background changed to: " + color);
}

// ========================================
// FUNCTION: Say Hello
// Called when the Say Hello button is clicked
// ========================================
function sayHello() {
    // Get what the user typed in the input box
    const nameInput = document.getElementById('name-input');
    const name = nameInput.value.trim();
    
    // Get the paragraph where we'll show the greeting
    const greetingParagraph = document.getElementById('greeting');
    
    // Check if they entered a name
    if (name === '') {
        greetingParagraph.textContent = 'Please enter your name first!';
        greetingParagraph.style.color = 'red';
    } else {
        // Create a personalized greeting
        greetingParagraph.textContent = `Hello, ${name}! Welcome to my website! 🎉`;
        greetingParagraph.style.color = '#667eea';
        
        // Clear the input
        nameInput.value = '';
    }
}

// ========================================
// FUNCTION: Increment Counter
// Called when the counter button is clicked
// ========================================
function incrementCounter() {
    // Add 1 to the count
    clickCount++;
    
    // Update the number on the page
    document.getElementById('count').textContent = clickCount;
    
    // Change button text after certain milestones
    const button = document.getElementById('counter-btn');
    if (clickCount === 10) {
        button.textContent = "Keep going!";
    } else if (clickCount === 50) {
        button.textContent = "Wow, you're persistent!";
    } else if (clickCount === 100) {
        button.textContent = "You're amazing! 🏆";
    }
}

// ========================================
// FUNCTION: Add New Skill
// Lets users add skills they've learned
// ========================================
function addNewSkill() {
    // Ask the user what they learned
    const newSkill = prompt("What new skill have you learned?");
    
    // If they clicked Cancel or didn't type anything, stop
    if (!newSkill || newSkill.trim() === '') {
        return;
    }
    
    // Add to our skills array
    skills.push(newSkill.trim());
    
    // Create a new list item
    const li = document.createElement('li');
    li.textContent = "✅ " + newSkill.trim();
    
    // Add it to the list on the page
    const skillsList = document.getElementById('skills-list');
    skillsList.appendChild(li);
    
    // Update the commit count (pretending each skill is a commit)
    updateCommitCount();
}

// ========================================
// FUNCTION: Update Commit Count
// Updates the displayed number of commits
// ========================================
function updateCommitCount() {
    // Calculate "commits" (base 3 + skills learned)
    const commitCount = 3 + skills.length;
    document.getElementById('commit-count').textContent = commitCount;
}

// ========================================
// BONUS: Keyboard Shortcuts
// (Press Enter in the name input to say hello)
// ========================================

// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Find the name input
    const nameInput = document.getElementById('name-input');
    
    // Listen for key presses
    nameInput.addEventListener('keypress', function(event) {
        // If they pressed Enter (key code 13)
        if (event.key === 'Enter') {
            sayHello();
        }
    });
    
    // Calculate days since starting (just for fun)
    calculateDaysCoding();
});

// ========================================
// FUNCTION: Calculate Days Coding
// Shows how many days since a pretend start date
// ========================================
function calculateDaysCoding() {
    // For demo purposes, we'll use today as the start
    // In a real app, you might store this in localStorage
    const daysElement = document.getElementById('days-coding');
    
    // Random number between 1 and 30 for demo
    const days = Math.floor(Math.random() * 30) + 1;
    daysElement.textContent = days;
}

// ========================================
// CONSOLE MESSAGE
// (Open browser console to see this)
// ========================================
console.log("🚀 Welcome to my website!");
console.log("Open the console to see messages like this.");
console.log("Try typing: changeColor('yellow')");
