# 🚀 Micro Frontend Architecture with React.js

A complete micro frontend architecture built using React.js and Webpack Module Federation. This project demonstrates how to build, deploy, and orchestrate multiple independent micro frontends.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Shell App     │    │   Remote App 1  │    │   Remote App 2  │
│   (Port 3000)   │◄──►│   (Port 3001)   │    │   (Port 3002)   │
│                 │    │                 │    │                 │
│ • Navigation    │    │ • Counter       │    │ • Live Clock    │
│ • Routing       │    │ • Todo List     │    │ • Weather       │
│ • Orchestration │    │ • State Mgmt    │    │ • Notes         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## ✨ Features

- **Module Federation**: Share components and dependencies between micro frontends
- **Independent Development**: Each app can be developed and deployed separately
- **Shared Dependencies**: React, React-DOM, and React Router are shared as singletons
- **Lazy Loading**: Remote applications are loaded on-demand
- **Responsive Design**: Modern, mobile-friendly UI components
- **Hot Reloading**: Development servers with live reloading

## 🛠️ Technology Stack

- **Frontend**: React 18, React Router 6
- **Build Tool**: Webpack 5 with Module Federation
- **Bundler**: Webpack Dev Server
- **Transpiler**: Babel 7
- **Styling**: CSS with modern features
- **Package Manager**: npm workspaces

## 📁 Project Structure

```
micro-frontend-architecture/
├── package.json                 # Root package with workspace config
├── shell/                      # Main shell application
│   ├── package.json
│   ├── webpack.config.js       # Module Federation host config
│   ├── public/index.html
│   └── src/
│       ├── index.js
│       ├── bootstrap.js
│       ├── App.js
│       └── App.css
├── remote-apps/
│   ├── remote1/                # First micro frontend
│   │   ├── package.json
│   │   ├── webpack.config.js   # Module Federation remote config
│   │   ├── public/index.html
│   │   └── src/
│   │       ├── index.js
│   │       ├── bootstrap.js
│   │       ├── App.js
│   │       └── App.css
│   └── remote2/                # Second micro frontend
│       ├── package.json
│       ├── webpack.config.js
│       ├── public/index.html
│       └── src/
│           ├── index.js
│           ├── bootstrap.js
│           ├── App.js
│           └── App.css
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm 8+

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd micro-frontend-architecture
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

### Development

1. **Start all applications simultaneously**

   ```bash
   npm run dev
   ```

   This will start:

   - Shell app on http://localhost:3000
   - Remote App 1 on http://localhost:3001
   - Remote App 2 on http://localhost:3002

2. **Start individual applications**

   ```bash
   # Shell only
   npm run dev:shell

   # Remote App 1 only
   npm run dev:remote1

   # Remote App 2 only
   npm run dev:remote2
   ```

### Building

1. **Build all applications**

   ```bash
   npm run build
   ```

2. **Build individual applications**
   ```bash
   npm run build:shell
   npm run build:remote1
   npm run build:remote2
   ```

### Production

1. **Start production build**
   ```bash
   npm run start
   ```

## 🔧 Configuration

### Module Federation

The architecture uses Webpack Module Federation to enable:

- **Shell App**: Acts as a host, consuming remote applications
- **Remote Apps**: Expose components and functionality to the shell
- **Shared Dependencies**: Common libraries are shared as singletons

### Port Configuration

- **Shell**: 3000 (Main application)
- **Remote 1**: 3001 (Counter & Todo features)
- **Remote 2**: 3002 (Clock, Weather & Notes features)

### Webpack Configuration

Each application has its own webpack configuration:

- **Shell**: Configures remotes and shared dependencies
- **Remote Apps**: Expose components and configure shared dependencies

## 🎯 Key Concepts

### 1. Module Federation

- Enables runtime integration of independently deployed applications
- Shares dependencies to reduce bundle size
- Maintains application boundaries

### 2. Lazy Loading

- Remote applications are loaded only when needed
- Improves initial page load performance
- Better user experience with progressive loading

### 3. Independent Deployment

- Each micro frontend can be deployed separately
- No need to rebuild the entire application
- Faster deployment cycles

### 4. Shared State

- Each micro frontend manages its own state
- No shared global state (can be added if needed)
- Clean separation of concerns

## 🚀 Deployment

### Individual Deployment

Each micro frontend can be deployed independently:

1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update the remote URLs in the shell's webpack config if needed

### Monorepo Deployment

Deploy all applications together:

1. Run `npm run build` to build all applications
2. Deploy the entire project structure
3. Ensure all remote URLs are accessible

## 🔍 Development Workflow

1. **Start Development**: Run `npm run dev` to start all applications
2. **Navigate**: Use the shell app at http://localhost:3000
3. **Switch Apps**: Click navigation links to load different micro frontends
4. **Independent Development**: Modify remote apps independently
5. **Hot Reloading**: Changes are reflected immediately in development

## 🧪 Testing

Each micro frontend can be tested independently:

1. **Unit Tests**: Add Jest/React Testing Library to individual apps
2. **Integration Tests**: Test the shell with remote apps
3. **E2E Tests**: Test the complete user journey

## 📚 Learning Resources

- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Micro Frontends Architecture](https://micro-frontends.org/)
- [React Documentation](https://reactjs.org/)
- [Webpack Documentation](https://webpack.js.org/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Common Issues

1. **Port Conflicts**: Ensure ports 3000, 3001, and 3002 are available
2. **Module Federation Errors**: Check that all applications are running
3. **Build Failures**: Verify all dependencies are installed correctly

### Debug Mode

Enable debug logging by setting environment variables:

```bash
DEBUG=webpack:* npm run dev
```

---

**Happy coding! 🎉**

This micro frontend architecture provides a solid foundation for building scalable, maintainable applications with independent teams and deployment cycles.
