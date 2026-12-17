
# Boredom Buster 🎯

![Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E)
![Library](https://img.shields.io/badge/Library-React-61DAFB)
![Build](https://img.shields.io/badge/Build-Vite-646CFF)

Boredom Buster is a web application built using React and JavaScript that helps users find fun activities to do during their free time.

Users can select an activity type, set their budget, and choose the number of participants to generate an activity that matches their preferences.

Check out the website: [https://boredom-bust.netlify.app/](https://boredom-bust.netlify.app/)

## Features

* Select preferred activity type.
* Set a budget for the activity.
* Choose the number of participants.
* Generate activities based on selected preferences.
* Interactive and user-friendly interface.

## Built With

* React
* JavaScript
* HTML5
* CSS3
* Vite
* Bored API

## API Integration

The application uses the [Bored API](https://www.boredapi.com/) to fetch activity suggestions.

It uses API parameters such as activity type, price, and number of participants to generate suggestions that match the user's selections.

**API Website:** https://www.boredapi.com/

## Project Structure

```text
boredom-buster-app/
├── README/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── ActivityCard.jsx
│   │   ├── ActivityCard.css
│   │   ├── ActivityFilters.jsx
│   │   ├── ActivityFilters.css
│   │   ├── GenerateButton.jsx
│   │   ├── GenerateButton.css
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── MainContent.jsx
│   │   └── MainContent.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── LICENSE
├── README.md
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/MaHeapify/Boredom-Buster.git
cd boredom-buster-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## How It Works

1. Select an activity type.
2. Choose your budget.
3. Select the number of participants.
4. Click the Generate button.
5. Get an activity suggestion based on your preferences!

## UI Screenshots

![Boredom-Buster Light Mode](<README/Boredom-Buster Light Mode.png>)

![Boredom-Buster Search](<README/Boredom-Buster Search.png>)

![Boredom-Buster Results](<README/Boredom-Buster Results.png>)

![Boredom-Buster Dark Mode](<README/Boredom-Buster Dark Mode.png>)
