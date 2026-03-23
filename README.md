# Sudoku Master - Premium Edition

A dual-platform Sudoku game featuring a robust Java CLI implementation and a stunning, high-end Web application.

## 🚀 Features

### Modern Web Application
- **Vibrant Aesthetics**: Dark theme with indigo/purple gradients and glassmorphism.
- **Interactive Board**: Real-time highlighting of rows, columns, 3x3 blocks, and identical numbers.
- **Game Engine**: Built-in backtracking generator for infinite unique puzzles.
- **Difficulty Levels**: Choose between Easy, Medium, and Hard.
- **Game Assistants**: Hint system, mistake counter (max 3), and game timer.
- **Responsive Design**: Works perfectly on both desktop and mobile.

### Improved Java CLI
- **Smart Validation**: Real-life Sudoku rule checking (not just static solution matching).
- **Random Generation**: Generate puzzles directly in the terminal.
- **ANSI Colors**: Colored highlights for a better terminal experience.

## 🛠️ Technology Stack
- **Web**: HTML5, CSS3 (Vanilla), JavaScript (ES6+), Google Fonts (Outfit).
- **Java**: Java 21+ (Compatible with OpenJDK).

## 📥 How to Run

### Web Version
Simply open `index.html` in any modern web browser.

### Java CLI
Compile and run from the root directory:
```bash
javac -d out -sourcepath src src/br/com/dio/Main.java
java -cp out br.com.dio.Main
```

## 🤝 Project Structure
- `src/`: Java source code (Package `br.com.dio`).
- `index.html`, `style.css`, `script.js`: Web application files.
- `sudoku.iml`: IntelliJ IDEA configuration.

---
Developed as an improvement to the DIO Sudoku project.
