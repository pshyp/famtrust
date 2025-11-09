
# Family Trust App Blueprint

## Overview

This document outlines the development plan for the "Family Trust" web application. The purpose of this app is to track financial contributions from four family members: Allan, Kevin, Peter, and Mum.

## Features & Design

### Core Functionality
- **Contribution Tracking:** The app will track individual and total contributions.
- **Interactive Slider:** A slider will allow users to select a contribution amount between 1,000 and 10,000, with a default of 1,500.
- **Family Members:** The app will display the names of the four family members.
- **Add Contribution:** Buttons will allow the user to add the selected amount to each family member's total.

### Design
- **Title:** The app will be titled "Family Trust".
- **Layout:** A mobile-first, single-page layout will be used.
- **Styling:** The app will feature a modern design with a clean and visually balanced layout, incorporating modern components and styling.

## Current Plan

1. **`blueprint.md`:** Create this blueprint file to document the project.
2. **`app/layout.js`:** Update the metadata to set the app's title.
3. **`app/globals.css`:** Apply modern styling for the background and basic elements.
4. **`app/page.js`:**
    - Convert to a client component to manage state.
    - Implement state for contribution amounts.
    - Add the contribution slider.
    - Display family members and their contributions.
    - Add buttons to update contributions.
    - Display individual and total contribution amounts.
5. **`app/components/Card.js`:** Create a reusable card component for displaying family member information.
6. **`app/components/Slider.js`:** Create a dedicated component for the contribution slider.
7. **Final Polish:** Review and refine the application's styling and usability.

