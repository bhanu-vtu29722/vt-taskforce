# VT-TaskFlow - Modern SaaS Landing Page

VT-TaskFlow is a production-ready, highly interactive, and responsive SaaS landing page built with semantic HTML5, modern vanilla CSS3 variables, and vanilla JavaScript (ES6). It features light/dark themes, an intersection observer navigation highlight system, dynamic blog grid fetching, and strict form field validations.

---

## Features

- **Modern Glassmorphic Design:** Sleek UI elements with background-blur gradients and clean typography.
- **Light & Dark Mode Support:** Real-time theme toggle button with local storage persistence and automated OS system preference tracking (`prefers-color-scheme`).
- **Responsive Layout System:** Mobile-first layout adjustments across three primary breakpoints: Desktop (>1024px), Tablet (768px - 1024px), and Mobile (<768px). Includes a custom hamburger navigation drawer.
- **Dynamic Blog Section:** Live integration with the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/posts) to fetch and render the top 6 posts. Includes:
  - An animated loading spinner state.
  - Error state messaging with a "Try Again" network retry listener.
  - Categorization and read-time cycling.
- **Validated Contact Form:** Interactive client-side validation check (required inputs, correct regex email match) with visual red indicators, inline labels, mock submission delays, and a post-submission success state.
- **Enhanced Accessibility (A11y):**
  - Skip-to-content links.
  - Keyboard-friendly navigation (focus outline indicators).
  - ARIA attributes (`aria-expanded`, `aria-invalid`, `aria-live`).
  - Strict color contrast ratios.
- **Asset Optimization:** Minimal size assets (Inline SVG icons, lazy loading tags, semantic images).

---

## Directory Structure

```text
frontend-task/
│
├── index.html           # Core HTML skeleton, grid tags, and accessibility links
├── css/
│   ├── style.css        # Base variables, typography, keyframes, components, & dark mode theme overrides
│   └── responsive.css   # Adaptive media query rules for tablets and mobile devices
│
├── js/
│   └── app.js           # Scroll triggers, drawer actions, dark theme persistence, observer, API fetch, & validation
│
├── images/
│   └── hero-dashboard.png  # High-fidelity dashboard interface mockup (generated asset)
│
├── README.md            # Project and guide document (this file)
└── .gitignore           # File/folder ignore configurations
```

---

## Getting Started

### Local Development / Running the Project

Since this project dynamically fetches resources from the JSONPlaceholder API, it is recommended to run the project using a local development server to avoid potential browser file-protocol constraints.

#### Option 1: Live Server (VS Code Extension)
1. Open the `frontend-task` folder in Visual Studio Code.
2. Click **Go Live** on the bottom right status bar (or right-click `index.html` and choose **Open with Live Server**).
3. The browser will open the landing page automatically at `http://127.0.0.1:5500/index.html`.

#### Option 2: Python HTTP Server (Terminal)
If you have Python installed, you can launch a quick local server.
1. Open your terminal and navigate to the project directory:
   ```bash
   cd path/to/frontend-task
   ```
2. Start the HTTP server:
   - For **Python 3**:
     ```bash
     python -m http.server 8000
     ```
   - For **Python 2**:
     ```bash
     python -m SimpleHTTPServer 8000
     ```
3. Open your browser and navigate to `http://localhost:8000`.

#### Option 3: Node.js (Static-Server or Serve)
If you have Node.js / NPM:
1. Navigate to the project directory.
2. Run using `npx`:
   ```bash
   npx serve ./
   ```
3. The console will display the local address, usually `http://localhost:3000`.

---

## Technical Details & Architecture

### Color Theme Variables
Styles are driven by central CSS variables declared inside `style.css`.
- In light theme, Indigo and Slate hues represent the colors.
- Changing `html[data-theme="dark"]` shifts Slate parameters, brightens text colors, and increases container drop-shadow opacities to ensure optimal contrast.

### Form Validation Workflow
1. When input elements lose focus (`blur`), a validator verifies empty checks and email regex patterns.
2. If invalid, the parent `.form-group` receives `.invalid`, which draws a red outline.
3. Upon submission (`submit` event listener), all fields are audited. If any validation fails, scroll focus shifts automatically to the first invalid field.
4. On success, the submit button locks and renders a loading spinner. Following a 1.5-second network mock timeout, the fields slide out and a success screen is displayed.
