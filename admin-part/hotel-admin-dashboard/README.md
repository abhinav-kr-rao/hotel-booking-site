# Hotel Admin Dashboard

This project is a hotel admin dashboard built with Next.js and Tailwind CSS. It features a collapsible sidebar for navigation and a clean layout for managing hotel-related tasks.

## Features

- **Collapsible Sidebar**: A responsive sidebar that can be collapsed to maximize screen space.
- **Modular Components**: Components are organized into directories for better maintainability.
- **Custom Hooks**: Utilizes custom hooks for managing sidebar state.
- **TypeScript Support**: Built with TypeScript for type safety and better development experience.
- **Tailwind CSS**: Styled using Tailwind CSS for rapid UI development.

## Project Structure

```
hotel-admin-dashboard
├── app
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components
│   ├── sidebar
│   │   ├── Sidebar.tsx
│   │   ├── SidebarItem.tsx
│   │   └── index.ts
│   └── ui
│       ├── Button.tsx
│       └── index.ts
├── hooks
│   └── useSidebar.ts
├── lib
│   └── utils.ts
├── types
│   └── index.ts
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd hotel-admin-dashboard
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage

To start the development server, run:
```
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.