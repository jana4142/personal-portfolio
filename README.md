# Personal Portfolio with AI Chatbot

A modern, responsive portfolio website featuring a glassmorphism design and an integrated AI chatbot powered by OpenAI.

## Features
- **AI Chatbot**: Context-aware assistant that answers questions about your skills and experience.
- **Dynamic Content**: All portfolio data is stored in `js/data.js` for easy updates.
- **Glassmorphism UI**: Premium dark-mode design with blur effects.
- **Responsive**: Fully optimized for Desktop, Tablet, and Mobile.

## Setup & usage

### 1. Open the Project
You can technically open `index.html` directly in your browser, but for the best experience (and to avoid any strict browser security warnings), it is recommended to use a local server.

**Using VS Code Live Server:**
1. Open this folder in VS Code.
2. Install the "Live Server" extension.
3. Right-click `index.html` and select "Open with Live Server".

### 2. Configure AI Chatbot
The chatbot requires an OpenAI API Key to function.
1. Click the **Chat Icon** in the bottom right.
2. Type your API key starting with `sk-` into the chat input and hit send.
3. It will be saved securely in your browser's Local Storage for future visits.

### 3. Customize Content
To personalize the website, simply edit `js/data.js`.
- Update `profile` details.
- Add your own `skills` and `projects`.
- Change the `about` text.
The UI will automatically update to reflect changes in this file.

## Tech Stack
- **HTML5**
- **CSS3** (Variables, Flexbox, Grid)
- **JavaScript** (ES6+)
