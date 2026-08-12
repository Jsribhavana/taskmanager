# Glassmorphic Task Manager

A full-stack, responsive Task Management application built using Django on the backend and pure HTML, CSS, and modern JavaScript on the frontend. The project features a premium glassmorphic dark theme, an automated light theme toggle, and no-reload AJAX interactions for updating and deleting tasks.

## Key Features

1. **View All Tasks**: Displays pending and completed tasks, prioritized so that pending tasks show first, sorted chronologically by due date.
2. **Add New Task**: Simple sidebar form with validation for Title, Description, and Due Date.
3. **Mark Complete (AJAX)**: Uses JavaScript `fetch()` to update the database state to completed (`is_completed = True`) and dynamically updates the DOM element styles without reloading the page.
4. **Delete Task (AJAX)**: Removes task records from the SQLite database via asynchronous requests and removes the card from the UI using smooth CSS exit transitions.
5. **Theme Toggle (Dark/Light)**: Includes an interactive toggle button with dynamic SVG icons that persists settings in `localStorage` and uses inline detection scripts to prevent rendering flashes.

## Tech Stack

* **Backend**: Django 5.x, Python 3.x
* **Database**: SQLite
* **Frontend**: Vanilla HTML5, CSS3 (Glassmorphism layout), ES6 JavaScript

---

## Installation & Setup

Follow these steps to run this project locally:

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd nielitexam
```

### 2. Install Django
Make sure Python is installed on your computer, then install Django:
```bash
pip install django
```

### 3. Run Migrations
Initialize the SQLite database and create the necessary tables:
```bash
python manage.py migrate
```

### 4. Start the Server
Launch Django's local development server:
```bash
python manage.py runserver
```

Open your browser and navigate to **[http://127.0.0.1:8000/](http://127.0.0.1:8000/)** to interact with the application.

---

## Screenshots & Features Walkthrough

### 1. Main Dashboard (Dark Mode)
A glassmorphic, modern grid displaying task cards with status badges (Pending/Completed) and due dates.
*(Insert your own screenshot here, e.g. `![Dashboard Dark](screenshots/dashboard_dark.png)`)*

### 2. Light Theme Layout
A clean, soft light mode layout designed to match system brightness settings.
*(Insert your own screenshot here, e.g. `![Dashboard Light](screenshots/dashboard_light.png)`)*

### 3. Adding and Completing Tasks
Forms validation alerts and AJAX state transitions updating status tags in real-time.
*(Insert your own screenshot here, e.g. `![Form Actions](screenshots/actions.png)`)*

---

## Repository Version Control (Git Commits)

This project has been tracked and committed using Git following clean feature-based branching practices:

1. **Initial setup**: Set up Django project scaffolding, configuration folders, settings, and root URLs.
2. **Create Task app & model**: Defined the Task database schema and registered it in the admin panel.
3. **Build Views & Endpoints**: Implemented core logic for view renderers, form submissions, and JSON responses.
4. **Design UI & Style Sheets**: Added glassmorphism stylesheets, SVG layouts, and responsive panels.
5. **Implement AJAX & Theme Toggles**: Programmed fetch methods for asynchronous task updates and dark/light toggling.
