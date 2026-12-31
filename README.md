 <p align="center">
  <img src="images/campus-overview.png" alt="CampusVerse 3D Campus Overview" width="100%">
</p>

<p align="center">
  <a href="https://muhammadhammadrashidofficial.github.io/Campus-Craft-3D/">
    <strong>🚀 Explore CampusVerse 3D — Live Demo</strong>
  </a>
</p>

<h1 align="center">CampusVerse 3D</h1>

<p align="center">
  An Interactive 3D University Campus Explorer
</p>

An interactive 3D university campus explorer built with **Three.js**, featuring architectural buildings, landscaped gardens, pedestrian pathways, interactive campus gates, and immersive first-person navigation.

CampusVerse 3D is a creative exploration of 3D web development, architectural visualization, and interactive campus environments. The project aims to build a detailed, explorable university campus experience that can evolve with new features and improvements over time.

## 🌐 Project Overview

CampusVerse 3D is a browser-based 3D campus environment inspired by modern university architecture. Users can explore the campus, navigate between buildings, discover campus facilities, and interact with selected elements.

The project is being developed incrementally, with a focus on modular architecture, realistic environments, and interactive experiences.

## ✨ Features

### Campus Environment
- Multiple academic buildings with distinct architectural designs.
- Central university library.
- University cafe and student dining facility.
- Landscaped gardens, trees, and outdoor seating.
- Pedestrian pathways and central courtyard.
- Outdoor campus lighting.
- Sports and recreational court.
- Campus boundary with four entrance gates.

### Interactive Experience
- 3D campus exploration using OrbitControls.
- First-person navigation using Walk Mode.
- WASD movement controls.
- Interactive building selection.
- Building information display.
- Building selection highlighting.
- Interactive campus gates with opening and closing animations.
- Campus compass showing directional orientation.
- Collapsible campus legend identifying major campus facilities.
- Basic collision detection to prevent movement through buildings and campus boundaries.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript | Core application logic |
| Three.js | 3D rendering and scene development |
| Vite | Development server and build tooling |
| HTML5 | Application structure |
| CSS3 | Interface styling and layout |
| PointerLockControls | First-person navigation |
| OrbitControls | 3D camera exploration |

## 📁 Project Structure

The project follows a modular structure to keep the code organized, maintainable, and easier to extend.

```text
campusverse-3d/
│
├── index.html
├── package.json
├── package-lock.json
│
└── src/
    ├── main.js
    ├── style.css
    │
    ├── core/
    │   ├── scene.js
    │   ├── camera.js
    │   └── lighting.js
    │
    ├── buildings/
    │   ├── academicBuilding.js
    │   ├── library.js
    │   └── cafe.js
    │
    ├── environment/
    │   ├── trees.js
    │   ├── gardens.js
    │   ├── benches.js
    │   ├── lights.js
    │   └── pathways.js
    │
    ├── campus/
    │   ├── boundary.js
    │   ├── gates.js
    │   └── sportsCourt.js
    │
    └── controls/
        ├── buildingSelection.js
        ├── collision.js
        ├── walkMode.js
        └── gateInteraction.js
```

## 🚀 Getting Started

Follow these steps to run CampusVerse 3D locally.

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/HammadRashid1997/campusverse-3d.git
```

2. Navigate into the project directory:

```bash
cd campusverse-3d
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## 🎮 Navigation Controls

| Control | Action |
|---|---|
| Mouse drag | Explore the campus |
| Scroll | Zoom in and out |
| Click a building | View building information |
| Click a campus gate | Open or close the gate |
| Enter Walk Mode | Switch to first-person navigation |
| W | Move forward |
| S | Move backward |
| A | Move left |
| D | Move right |
| ESC | Exit Walk Mode |

## 🏗️ Development Approach

CampusVerse 3D is being developed with a modular approach. Core components such as scene management, camera configuration, lighting, buildings, environmental elements, and navigation controls are separated into dedicated modules.

This makes it easier to maintain existing functionality, introduce new campus facilities, and expand the overall experience without making the main application file unnecessarily complex.

## 🗺️ Future Roadmap

Some planned improvements include:

- More detailed and architecturally refined campus buildings.
- Improved landscaping and environmental details.
- More interactive campus facilities.
- Enhanced first-person navigation and collision handling.
- Better building information panels.
- Improved visual effects, materials, and lighting.
- Additional campus exploration features.
- Performance optimization and responsive UI improvements.

## 📌 Project Status

**Currently under active development.**

The current version focuses on establishing the campus environment, modular project architecture, and core navigation and interaction systems. New features and visual improvements will be introduced progressively.

## 👨‍💻 Author

**Muhammad Hammad Rashid**

- GitHub: [@MuhammadHammadRashidOfficial](https://github.com/MuhammadHammadRashidOfficial)

---

*Built with curiosity, creativity, and Three.js.*
