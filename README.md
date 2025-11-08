# Admin Pro - React 19 Admin Template

A modern, feature-rich admin dashboard template built with React 19, React Router Dom, and Tailwind CSS. Inspired by Devias Kit Pro design.

## Features

- ✨ **React 19** - Latest React version with modern hooks
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🌓 **Dark Mode** - Built-in dark mode with theme toggle
- 🔐 **Authentication** - Login, Register, and Forgot Password pages
- 📊 **Dashboard** - Interactive charts with Recharts
- 📱 **Responsive** - Mobile-first responsive design
- 🎯 **TypeScript Ready** - Easy to migrate to TypeScript
- 🔒 **Protected Routes** - Authentication-based route protection
- 📋 **Data Tables** - Sortable and filterable tables
- 🎭 **Form Validation** - React Hook Form integration ready

## Pages Included

### Dashboard & Management
- **Dashboard** - Overview with stats, charts, and recent activity
- **Orders** - Order management with search and filters
- **Invoices** - Invoice tracking and downloads
- **Licenses** - License management with renewal options
- **Downloads** - File downloads and resource management

### Account & Settings
- **Profile** - User profile management
- **Settings** - Account preferences and notifications
- **Login** - Authentication page
- **Register** - User registration
- **Forgot Password** - Password recovery

### Support
- **Documentation** - Help and documentation pages
- **Terms of Service** - Terms and conditions
- **Refund Policy** - Refund policy information

## Tech Stack

- **React 19** - UI library
- **React Router Dom** - Routing
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **React Hook Form** - Form management (integrated)
- **Lucide React** - Icon library
- **date-fns** - Date formatting
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone or navigate to the project directory:
```bash
cd admin-template
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Demo Credentials

You can login with any email and password. The authentication is mock-based for demo purposes.

Example:
- Email: `demo@example.com`
- Password: `password123`

## Project Structure

```
src/
├── components/
│   ├── layout/           # Layout components (Header, Sidebar, MainLayout)
│   ├── common/           # Reusable components (Button, Card, Table, Badge)
│   ├── dashboard/        # Dashboard-specific components
│   └── forms/            # Form components (Input, Select, etc.)
├── contexts/
│   ├── ThemeContext.jsx  # Dark/Light mode management
│   └── AuthContext.jsx   # Authentication state management
├── data/
│   └── mockData.js       # Mock data for demo
├── pages/
│   ├── auth/             # Authentication pages
│   ├── support/          # Support pages
│   └── *.jsx             # Main application pages
├── router/
│   └── index.jsx         # React Router configuration
├── utils/                # Utility functions
├── App.jsx               # Root component
└── main.jsx              # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

### Theme Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#0066ff',  // Change main brand color
        // ... other shades
      },
    },
  },
}
```

### Adding New Pages

1. Create your page component in `src/pages/`
2. Add route in `src/router/index.jsx`
3. Add navigation link in `src/components/layout/Sidebar.jsx`

### Mock Data

Replace mock data in `src/data/mockData.js` with real API calls as needed.

### Authentication

The authentication system is currently mock-based. To integrate with a real backend:

1. Update `src/contexts/AuthContext.jsx`
2. Replace mock login/register functions with actual API calls
3. Add token management and API interceptors

## Dark Mode

Dark mode is implemented using Tailwind's dark mode feature with class strategy. The theme preference is saved to localStorage and persists across sessions.

Toggle dark mode using the moon/sun icon in the header.

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory, ready to be deployed to any static hosting service.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a template project. Feel free to use it for your projects.

## Support

For issues and questions, please open an issue on the repository or contact support.

---

Built with ❤️ using React 19 and Tailwind CSS
