# Sancho-Archives — Developer & Digital Product Creator Portfolio

A high-performance, glassmorphism-themed interactive developer portfolio showcasing software engineering projects built across C#/.NET, PHP/Laravel, Flutter/Dart, and Python.

## 🚀 Key Features

- **Interactive Command Console (Terminal):** Press `/` or click the terminal icon to access a built-in interactive CLI. Supports directory/profile navigation, accent theme changes, page filtering, and terminal execution logs.
- **Dynamic Category Filter:** Seamless pill-based grid filtering for projects (.NET, Laravel, Flutter, Python) with CSS transitions.
- **3D Cursor Tilt Hover Effects:** Implemented responsive perspective tracking on featured project screens.
- **Ambient Scroll Progress Indicator:** Top-bar glow track reflecting reader viewport scroll depth.
- **Dynamic Themes:** Dynamically adjustable accent theme variables (Violet, Cyan, Green, Orange) via console command toggles.
- **Zero-Dependency Serving:** Light build-in Node.js HTTP server mapping routing tables automatically.

---

## 🛠️ Technology Stack

- **Core Structure:** HTML5
- **Layout & Animations:** Vanilla CSS3
- **Logical Mechanics:** Modern JavaScript (ES6+)
- **Server:** Node.js HTTP Module

---

## ⚙️ Running Locally

To host the portfolio on your local network:

1. Ensure [Node.js](https://nodejs.org/) is installed on your computer.
2. In the repository directory, run:
   ```bash
   node server.js
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

---

## 📁 File Structure

```
├── Main/
│   └── index.html      # Portfolio structure & markup
├── CSS/
│   └── style.css       # Layout variables, terminal, animations
├── Jscript/
│   └── script.js      # Console commands, filtering, mouse tilt
├── Profile/
│   └── Profile-1.png   # Framed profile photo
├── server.js           # Zero-dependency local node server
└── README.md           # Project documentation
```
