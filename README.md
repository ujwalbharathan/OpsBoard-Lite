# OpsBoard Lite - Admin Dashboard

A modern, product-grade Admin Dashboard application built with React.js, featuring Role-Based Access Control (RBAC), API integration, and a clean UI inspired by Linear.app's design language.

## Features

- **Authentication System**: Mocked login with three role types (Admin, Manager, Viewer)
- **Role-Based Access Control**: Comprehensive RBAC with route and component-level protection
- **Public API Integration**: Fetches data from DummyJSON API with caching and error handling
- **Dashboard Overview**: Statistics cards and recent items list
- **Projects Management**: Full CRUD operations with search and pagination
- **User Management**: Role assignment (Admin only)
- **Modern UI**: Clean design with smooth interactions and transitions

## Project Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Folder Structure

```
opsboard-lite/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.jsx       # Main layout with navigation
│   │   ├── LoadingSpinner.jsx
│   │   ├── Modal.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/             # React Context providers
│   │   └── AuthContext.jsx  # Authentication state management
│   ├── pages/               # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Projects.jsx
│   │   └── Users.jsx
│   ├── services/            # API and external services
│   │   └── api.js          # API abstraction layer with caching
│   ├── utils/               # Utility functions
│   │   └── permissions.js  # RBAC permission system
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles and Tailwind imports
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

### Key Directories

- **components/**: Reusable UI components that can be used across multiple pages
- **context/**: React Context API for global state management (authentication)
- **pages/**: Top-level page components that represent different routes
- **services/**: Abstraction layer for API calls, includes caching logic
- **utils/**: Pure utility functions, particularly the permission system

## Login Credentials

The application uses mocked authentication. You can log in with any of these email addresses:

- `admin@example.com` - Full access (Admin role)
- `manager@example.com` - Can view and create projects (Manager role)
- `viewer@example.com` - Read-only access (Viewer role)

## Role Permissions

### Admin
- ✅ View all projects
- ✅ Create project
- ✅ Delete project
- ✅ Manage users (assign roles)

### Manager
- ✅ View all projects
- ✅ Create project
- ❌ Cannot delete project
- ❌ Cannot manage users

### Viewer
- ✅ View-only access
- ❌ Cannot create
- ❌ Cannot delete
- ❌ Cannot access user management

## API Integration

The application integrates with the following public APIs:

- **Users**: `https://dummyjson.com/users`
- **Projects** (using products): `https://dummyjson.com/products`

### Caching

Project data is cached for 60 seconds. If you revisit the Projects page within this timeframe, the data will be served from cache instead of making a new API request.

## Architectural Decision: Permission-Based Abstraction

One key architectural decision that was not explicitly required but significantly improves code quality is the **permission-based abstraction system** implemented in `src/utils/permissions.js`.

Instead of hardcoding role checks throughout the codebase (e.g., `if (role === 'admin')`), the application uses a centralized permission system with the `hasPermission(role, action, resource)` function. This approach provides several benefits:

1. **Maintainability**: Permission logic is centralized in one place. If permission rules change, you only need to update the permissions configuration.

2. **Scalability**: Adding new roles or permissions is straightforward - just update the `ROLE_PERMISSIONS` mapping without touching individual components.

3. **Testability**: The permission logic can be tested independently of UI components.

4. **Clarity**: Component code reads more semantically (`hasPermission(role, 'create', 'project')` vs `role === 'admin' || role === 'manager'`).

5. **Consistency**: Ensures permission checks are consistent across the entire application, reducing the risk of security gaps.

6. **Future-proofing**: If the application needs to support more complex permission models (e.g., resource-level permissions, dynamic roles), the abstraction layer can be extended without refactoring all components.

This pattern follows the principle of separation of concerns and makes the codebase more maintainable and less prone to errors.

## Technologies Used

- **React 18**: Functional components with hooks
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and development server

## Deployment

The application can be deployed to Vercel or Netlify:

### Vercel
1. Push your code to a Git repository
2. Import the project in Vercel
3. Vercel will automatically detect Vite and configure the build settings

### Netlify
1. Push your code to a Git repository
2. In Netlify, create a new site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`

## License

This project is created for demonstration purposes.
