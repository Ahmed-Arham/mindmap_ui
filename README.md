Interactive Mindmap UI – Frontend Assignment
📌 Overview

This project is an interactive, data-driven Mindmap UI built as part of a Frontend Development Internship assignment.
It visualizes hierarchical data as a mindmap and supports rich user interactions such as hover, expand/collapse, node highlighting, and viewport controls.

The entire UI is generated dynamically from a JSON data file, ensuring clean separation between data and UI logic.

🚀 Features
✅ Mindmap Visualization

Hierarchical graph layout (parent → child)

Nodes and connecting edges rendered dynamically

Clean and readable layout

✅ Interactive Features

Hover tooltip showing contextual summary

Click to expand / collapse child nodes

Highlight related nodes and edges on selection

Fit to View and Reset View controls

Side panel displaying detailed node information

✅ Data-Driven Rendering

Mindmap structure is generated entirely from a JSON file

Updating the JSON automatically updates the UI

No hardcoded nodes or edges

🧩 Tech Stack

React (with Vite) – Component-based UI

React Flow – Graph rendering, zooming, panning, and edges

JavaScript (ES6+)

CSS (inline styles for simplicity)

🏗️ Project Structure
src/
├── components/
│   ├── MindMap.jsx        # Core mindmap logic & interactions
│   ├── SidePanel.jsx     # Node detail panel
│
├── data/
│   └── mindmap.json      # Data source (single source of truth)
│
├── App.jsx               # Layout & state management
├── main.jsx              # App entry point

🔄 Data Flow Explanation

Mindmap data is stored in mindmap.json

Data is parsed and converted into nodes and edges

React Flow renders the graph

UI interactions (hover, click, collapse) update local state

Graph re-renders without modifying original data

This ensures scalability, maintainability, and clean architecture.

🖱️ User Interactions

Hover → Displays tooltip with node summary

Click node →

Expands / collapses children

Highlights connected nodes and edges

Displays detailed info in side panel

Fit View → Adjusts zoom to fit all nodes

Reset View → Restores default zoom and position

📸 Screenshots

Screenshots demonstrating:

Full mindmap view

Hover tooltip

Node selection & highlighting

Expanded and collapsed states

(See /screenshots folder)

🎥 Demo Video

A short demo video showcasing:

Data-driven rendering

Hover interactions

Expand / collapse behavior

Highlighting logic

Fit & reset view controls

link to the video in drive:

https://drive.google.com/file/d/1wLvDfsCuttlJMKvdbDUBOYUUin5FCr3b/view?usp=drivesdk

📝 Notes

Backend is not required for this assignment

Focus is on frontend architecture and UX

Design prioritizes clarity over pixel-perfect styling

✅ Conclusion

This project demonstrates:

Strong frontend fundamentals

Effective state management

Data-driven UI design

Clean and scalable code structure