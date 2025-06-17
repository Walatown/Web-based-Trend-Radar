# Web Trend Radar

## TrendRadar (Web Version)

The Web TrendRadar is a responsive and interactive web application designed to visualize and explore technology trends. Built with HTML, CSS, and JavaScript, it allows users to interact with radar charts, filter trends dynamically, and view detailed information in a user-friendly interface.

This project is part of the broader TrendRadar initiative and complements the mobile version with a desktop-focused experience, ensuring accessibility and usability across devices.

## Project Structure

- **html/**
  - `index.html`: Main landing page with initial trend overview.
  - `list.html`: Displays trends in a list format.
  - `pop_up.html`: Template for pop-up details on trend click.
  - `radar.html`: Main radar view implementation.
  - `combined.html`: (Optional) combines list and radar view.

- **css/**
  - `index.css`, `main.css`, `layout.css`, `list.css`, `pop_up.css`, `radar.css`: Handle styling for layout, views, popups, and responsiveness.

- **js/**
  - `databaseConnection.js`: Connects and fetches trend data.
  - `dropdown.js`: Manages filter dropdown functionality.
  - `highlights.js`: Scroll-based trend highlighting.
  - `pop_up.js`: Handles display and interactivity of popup info.
  - `radar.js`: Main script for radar rendering and interaction.
  - `trend.js`: Data model and logic for trends.
  - `trendListElementComponent.js`: Generates individual trend cards/elements.

- **assets/**
  - Static images, icons, and visual assets used in the application.

## Features

- Interactive radar view displaying real-world trend data.
- Filter trends by impact, adoption level, shape, or timeframe.
- Click on trends to open contextual popup with name, image, and description.
- Support for both radar and list view depending on user preference.
- Clean and responsive interface optimized for desktop and tablet.
- Smooth transitions and scroll-based highlights.

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla JS)
- **Data Handling**: Local mock data or remote API (via `databaseConnection.js`)
- **Architecture**: Modular, component-based JavaScript organization

## Setup Instructions

To run this app locally:

1. Clone the repository:
   ```bash
   git clone https://git.fhict.nl/I524517/web-trend-radar/
   ```
2. Open `index.html` or `radar.html` in any modern web browser (Chrome, Firefox, Safari).
3. Make sure all `css`, `js`, and `assets` folders are in the correct structure.

## Authors

- Yordan Markov  
- Magda Tsekova
- Kalina Bacheva
- Polina Terentjeva
- Victor Maftei

Fontys University of Applied Sciences, 2025

## License

This project was developed as part of Web Trend Radar, for educational purposes at Fontys University.