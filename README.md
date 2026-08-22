# Whack-a-Mole Game 

A simple browser-based **Whack-a-Mole-style game** built with **HTML, CSS, and JavaScript**.

Instead of moles, the game uses randomly positioned bubbles. The goal is to click as many bubbles as possible before the timer runs out.

##  Features

* Start the game with a **Start** button.
* Generates **10 bubbles** at the beginning of each game.
* Bubbles appear at **random positions** inside the game area.
* Clicking a bubble:

  * Removes the clicked bubble.
  * Increases the score by 1.
  * Creates a new bubble at another random position.
* Countdown timer.
* Game Over screen when the timer reaches zero.
* Displays the **final score**.
* **Play Again** button to restart the game.
* Old bubbles are removed before starting a new game.
* Prevents scoring after the game has ended.
* Responsive button sizing for smaller screens.

##  Technologies Used

* **HTML5** — Page structure
* **CSS3** — Styling, layout, positioning, and responsiveness
* **JavaScript** — Game logic, DOM manipulation, events, random positioning, scoring, and timer

##  Project Structure

```text
whack-a-mole/
│
├── mole.html
├── mole.css
├── mole.js
└── README.md
```

##  How the Game Works

### 1. Starting the Game

When the **Start** button is clicked, the game:

1. Resets the score.
2. Resets the timer.
3. Removes bubbles from the previous game.
4. Creates 10 new bubbles.
5. Starts the countdown timer.
6. Marks the game as running.

### 2. Bubble Generation

Each bubble is created dynamically using JavaScript:

```javascript
const bubble = document.createElement("div");
bubble.classList.add("bubble");
```

Its position is calculated randomly so that it stays inside the game area.

### 3. Clicking a Bubble

Every newly created bubble receives its own click event listener.

When clicked:

```text
Bubble clicked
     ↓
Score + 1
     ↓
Remove clicked bubble
     ↓
Create a new bubble
```

This keeps the number of bubbles in the game relatively consistent.

### 4. Timer

The game uses `setInterval()` to decrease the timer every second.

When the timer reaches zero:

```text
Timer reaches 0
      ↓
Stop interval
      ↓
Game stops
      ↓
Remove remaining bubbles
      ↓
Show Game Over screen
      ↓
Display final score
```

### 5. Play Again

Clicking **Play Again** starts a fresh game.

The game resets:

* Score → `0`
* Timer → starting value
* Old bubbles → removed
* New bubbles → created
* Game state → running

##  JavaScript Concepts Practiced

This project is also useful for practicing several important JavaScript concepts:

* Variables and scope
* Functions
* DOM manipulation
* `document.createElement()`
* `append()`
* `remove()`
* `querySelectorAll()`
* `addEventListener()`
* Closures
* `setInterval()`
* `clearInterval()`
* `Math.random()`
* Event handling
* Game state management
* Dynamic element creation

##  Future Improvements

Possible features to add later:

* Increase bubble speed as time passes.
* Make bubbles disappear automatically if they aren't clicked.
* Add different bubble sizes.
* Add bonus bubbles.
* Add penalty bubbles.
* Add sound effects.
* Add difficulty levels.
* Add a high-score system.
* Add animations when a bubble is clicked.
* Add a restart button directly on the Game Over screen.

##  Goal of the Project

This project was created as a JavaScript practice project to understand how interactive games work in the browser, especially **DOM manipulation, event listeners, timers, random positioning, and game-state management**.
