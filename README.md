# Task Asset Management Documentation

## Overview

This project is a **Next.js** application designed for managing IT assets and infrastructure. It provides a user-friendly interface for managing asset categories, tracking recent activities, and visualizing asset data.

---

## Project Structure

The project follows the default **Next.js** app directory structure with additional components and styles for the asset management system.

### Key Directories and Files

- **`app/`**: Contains the main application pages and layouts.
  - **`globals.css`**: Global styles for the application.
  - **`layout.tsx`**: Root layout for the app.
  - **`page.tsx`**: Home page of the app.
  - **`asset-management/`**: Contains the asset management page and its components.
    - **`layout.tsx`**: Layout for the asset management page.
    - **`page.tsx`**: Main page for asset management.
    - **`_components/`**: Reusable components for the asset management page.
      - **`AssetsCards/`**: Components for displaying asset cards.
      - **`categories/`**: Components for managing and displaying asset categories.
      - **`RecentActivity/`**: Components for tracking recent asset-related activities.

- **`public/`**: Contains static assets like icons and images.

- **`types/`**: Type definitions for the project.

- **`.next/`**: Build output directory (ignored in version control).

---

## Features

### 1. **Asset Management Page**
- Accessible at [http://localhost:3000/asset-management](http://localhost:3000/asset-management).
- Displays asset categories, asset cards, and recent activities.
- Provides a sidebar layout for navigation and a header for context.

### 2. **Categories**
- Displays a grid of asset categories using `CategoryCard` components.
- Includes a search and filter bar for managing categories.
- Allows adding new categories via a placeholder card.

### 3. **Assets Cards**
- Displays summary cards for total assets, active assets, and disabled assets.
- Includes a progress circle for visualizing active asset rates.

### 4. **Recent Activity**
- Tracks and displays recent asset-related activities (e.g., asset additions and deletions).
- Includes user information and timestamps for each activity.

---

## Installation and Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd task_asset_management
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

The following scripts are available in the `package.json` file:

- **`dev`**: Starts the development server.
- **`build`**: Builds the application for production.
- **`start`**: Starts the production server.
- **`lint`**: Runs ESLint to check for code quality issues.

---

## Technologies Used

- **Next.js**: Framework for building React applications.
- **React**: JavaScript library for building user interfaces.
- **TypeScript**: Typed superset of JavaScript.
- **Tailwind CSS**: Utility-first CSS framework.
- **ESLint**: Linter for maintaining code quality.

---

## Key Components

### 1. **Asset Cards**
- **File**: [`AssetCard.tsx`](app/asset-management/_components/AssetsCards/AssetCard.tsx)
- **Description**: Displays asset statistics with optional progress visualization. Each card shows the total number of assets, active assets, or disabled assets, along with a progress circle to indicate the percentage of active assets.

### 2. **Categories**
- **File**: [`Categories.tsx`](app/asset-management/_components/categories/Categories.tsx)
- **Description**: Manages and displays asset categories in a grid layout. Includes a search and filter bar for easy navigation and a placeholder card for adding new categories.

### 3. **Recent Activity**
- **File**: [`RecentActivity.tsx`](app/asset-management/_components/RecentActivity/RecentActivity.tsx)
- **Description**: Tracks and displays recent asset-related activities, such as asset additions or deletions. Each activity includes user information, timestamps, and a brief description of the action performed.

---

## Configuration

### TypeScript Configuration
The `tsconfig.json` file includes the following key settings:
- **`strict`**: Ensures strict type-checking.
- **`paths`**: Aliases `@/` to the project root.

### ESLint Configuration
The `eslint.config.mjs` file uses the `eslint-config-next` package for Next.js-specific linting rules.

### Tailwind CSS
The `postcss.config.mjs` file includes Tailwind CSS as a PostCSS plugin.

---

## Deployment

To deploy the application, follow these steps:

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm run start
   ```

3. Deploy the application to a hosting platform like [Vercel](https://vercel.com).

---

## Future Improvements

- Add backend integration for dynamic data fetching.
- Implement authentication and authorization for secure access.
- Enhance the UI/UX with additional animations and transitions.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Contact

For any questions or feedback, please contact the project maintainer.