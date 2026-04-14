# OIBSIP-TODO-WEBAPP
# To-Do Web App

A basic and responsive to-do web app that helps users add daily tasks, manage pending work, and track completed tasks with timestamps.

## Description

This project is a simple front-end to-do application built using HTML, CSS, and JavaScript. It allows users to organize daily activities by adding tasks, marking them as completed, editing existing tasks, and deleting tasks when they are no longer needed.

The app separates tasks into two sections:

- Pending Tasks
- Completed Tasks

Each task includes the date and time it was added, and completed tasks also display the completion time. The application uses `localStorage` so tasks remain available even after refreshing or reopening the browser.

## Features

- Add new daily tasks
- View tasks immediately after adding them
- Mark tasks as completed
- Move completed tasks to a separate Completed Tasks list
- View pending tasks in a dedicated Pending Tasks section
- Edit tasks from either list
- Delete tasks from either list
- Track task created and completed timestamps
- Persist tasks in the browser using `localStorage`
- Responsive design for desktop and mobile screens

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Browser `localStorage`

## Project Structure

```text
To-Do Web App/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## How to Run

1. Download or clone the repository.
2. Open the project folder.
3. Run the app by opening `index.html` in any web browser.

No installation or additional dependencies are required.

## How It Works

- Enter a task in the input field and click `Add Task`.
- The task appears in the Pending Tasks section.
- Click `Complete` to move a task to Completed Tasks.
- Click `Mark Pending` to move a completed task back.
- Click `Edit` to update a task name.
- Click `Delete` to remove a task from the list.

## Use Cases

- Managing daily personal tasks
- Tracking internship or office work items
- Organizing study plans or assignments
- Maintaining a lightweight task checklist

## Future Improvements

- Add task priorities
- Add due dates
- Add category filters
- Add search functionality
- Add dark mode
- Add drag-and-drop task sorting

## GitHub Repository Description

Responsive to-do web app for managing daily tasks with pending and completed sections, edit/delete actions, timestamps, and localStorage support.

## Author

Created as a basic task management web application project.




GPT-5.4

Medium




