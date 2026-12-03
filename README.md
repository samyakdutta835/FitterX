# FitterX — Fitness & Workout Website

<p align="center">
  <img src="assets/images/fitnesss.png" alt="FitterX" width="150">
</p>

<p align="center">
  <strong>Train with purpose. Move with confidence.</strong><br>
  A responsive fitness website for discovering workouts, exploring gym classes, and finding a training plan that fits your routine.
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#workout-library">Workout library</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#project-structure">Project structure</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-markup-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-styling-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-interactions-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Responsive-mobile--ready-527A25" alt="Responsive">
  <img src="https://img.shields.io/badge/License-MIT-2563EB" alt="MIT License">
</p>

---

## About

FitterX is a multi-page fitness website built with HTML, CSS, and vanilla JavaScript. It combines a polished gym landing page with an interactive workout discovery experience and dedicated exercise guides.

The project is static and runs without a framework, package manager, or build step.

## Features

- Responsive home page with hero, about, class, testimonial, membership, and blog sections.
- Workout discovery library with filters for muscle group, audience, and training location.
- Home and gym workout options, with links that open related workout videos on YouTube.
- Persistent light and dark theme selection.
- Dedicated exercise pages with instructional video embeds and exercise notes.
- Contact, join, privacy, and terms pages.
- Mobile navigation and back-to-top control.

## Workout Library

The library lets visitors combine filters to explore workouts by:

- **Muscle group:** chest, back, lats, traps, shoulders, biceps, triceps, forearms, quads, hamstrings, calves, glutes, abs, obliques, cardio, and full body.
- **Audience:** everyone, men, or women.
- **Location:** home or gym.

Each matching card links to YouTube in a new tab. The dedicated exercise pages also include embedded videos for specific movements.

## Pages

| Page | Description |
|---|---|
| Home | FitterX overview, classes, memberships, testimonials, and articles |
| Workout library | Filterable workouts by muscle group, audience, and location |
| Exercise guides | Abs, back, biceps, cardio, chest, forearms, glutes, legs, shoulders, and triceps |
| Contact | Contact information and inquiry form |
| Join | Membership information and sign-up form |
| Privacy policy | Privacy information |
| Terms | Terms and conditions |

## Built With

- **HTML5** for page structure
- **CSS3** for layout, responsive styling, and themes
- **Vanilla JavaScript** for navigation, filtering, and theme persistence
- **Google Fonts** for Catamaran and Rubik typography
- **Ionicons** for interface icons on the home page

Fonts, icons, workout links, and some library photography rely on external services and may require an internet connection.

## Getting Started

No dependencies are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   ```

2. Open the project folder:

   ```bash
   cd YOUR_REPOSITORY
   ```

3. Open `index.html` in a browser. For local development, you can serve the folder with VS Code Live Server.

## Project Structure

```text
.
├── index.html
├── favicon.svg
├── README.md
├── LICENSE
└── assets/
    ├── css/       # Home, library, and page styles
    ├── html/      # Exercise guides and supporting pages
    ├── images/    # Brand, workout, class, and blog imagery
    └── js/
        ├── script.js      # Home navigation, theme, and workout filters
        └── exercises.js   # Workout library cards and filtering
```

> The library stylesheet is currently named `excercises.css`. Keep its filename and HTML reference in sync if you rename it.

## Customization

- Update the landing page in `index.html`.
- Adjust the home page design in `assets/css/style.css`.
- Edit the workout library layout in `assets/html/exercises.html` and `assets/css/excercises.css`.
- Update library categories and card content in `assets/js/exercises.js`.
- Edit individual exercise guides in `assets/html/` and their related styles in `assets/css/`.
- Add or replace local images in `assets/images/`.

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a focused branch for your change.
3. Make your changes and check the affected pages at desktop and mobile sizes.
4. Open a pull request with a clear summary.

## License

This project is available under the MIT License. See [LICENSE](LICENSE) for details.

---

<p align="center"><strong>Keep showing up. Keep getting stronger.</strong></p>

