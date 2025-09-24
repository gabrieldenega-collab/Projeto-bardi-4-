# Overview

MentorHub is a static web platform MVP designed to connect mentors and mentees. The application provides a responsive interface for browsing mentor profiles, filtering by expertise areas, and searching through mentor information. Built as a client-side only application using vanilla HTML, CSS, and JavaScript, it demonstrates a clean separation of concerns with semantic HTML structure, modular CSS styling, and dynamic JavaScript functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application follows a simple three-layer frontend architecture:

- **HTML Structure (index.html)**: Semantic HTML5 markup with clear separation of header, main content, and sections for filters and mentor listings
- **CSS Styling (styles.css)**: Responsive design using CSS Grid and Flexbox with mobile-first approach, featuring a gradient header design and card-based layout for mentor profiles
- **JavaScript Logic (app.js)**: Vanilla JavaScript handling data management, DOM manipulation, filtering, search functionality, and modal interactions

## Data Management
- **Static Data Store**: Mentor information stored as JavaScript objects in the app.js file
- **Client-Side Filtering**: Real-time search and filtering implemented purely in JavaScript without backend dependencies
- **Dynamic Content Generation**: Mentor cards and filter options generated dynamically from the data array

## User Interface Design
- **Responsive Grid Layout**: CSS Grid with auto-fit columns (minimum 320px) that adapts to different screen sizes
- **Modal System**: JavaScript-powered modal overlay for displaying detailed mentor information
- **Interactive Filters**: Dropdown area filter and real-time text search that work together
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with dynamic features

## Design Patterns
- **Component-Based Structure**: Each mentor card follows a consistent template pattern
- **Event-Driven Interactions**: User actions trigger JavaScript events for filtering and modal display
- **Mobile-First Responsive Design**: CSS written with mobile viewport as the primary target, scaling up to larger screens

# External Dependencies

## Server Requirements
- **Local Development Server**: Requires a local HTTP server (Python's http.server, Node.js serve, or VS Code Live Server extension)
- **Port Configuration**: Designed to run on localhost:5000

## Browser Compatibility
- **Modern Browser Support**: Relies on ES6+ JavaScript features and CSS Grid
- **No External Libraries**: Pure vanilla JavaScript implementation without frameworks or external CSS libraries

## Assets and Resources
- **Self-Contained**: All styles, scripts, and content are included in the repository
- **No CDN Dependencies**: No external stylesheet or script dependencies
- **Local Font Stack**: Uses system fonts (-apple-system, BlinkMacSystemFont, Segoe UI, Roboto)