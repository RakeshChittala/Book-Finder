# 📚 Book Finder

A responsive book search application built with **Svelte** and **Tailwind CSS** that lets you discover books using the Open Library API.

## 🌟 Features

- **Real-time Search**: Find books by title, author, or keywords
- **Beautiful UI**: Clean, modern design with smooth animations
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Rich Book Data**: Displays covers, titles, authors, and publication years
- **Error Handling**: Graceful handling of API errors and loading states
- **Accessibility**: Full keyboard navigation and screen reader support

## 🚀 Quick Start

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd book-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:3000`
   - Start searching for books!

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build production-ready application
- `npm run preview` - Preview the production build locally

## 📱 How to Use

1. **Search**: Enter a book title, author name, or keyword in the search bar
2. **Browse**: Scroll through the results grid
3. **Explore**: Click "View Details" on any book to see more information on Open Library
4. **Responsive**: Use on any device - the layout adapts automatically

## 🔧 Technical Details

### Built With
- **Svelte 4** - Reactive JavaScript framework
- **Tailwind CSS 3** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Open Library API** - Free book data source

### API Integration
The app uses the Open Library Search API:
```
https://openlibrary.org/search.json?title={query}&limit=20
```

### Project Structure
```
book-finder/
├── src/
│   ├── components/
│   │   ├── SearchBar.svelte    # Search input component
│   │   └── BookCard.svelte     # Book display component
│   ├── App.svelte              # Main application component
│   ├── main.js                 # Application entry point
│   └── app.css                 # Global styles and Tailwind
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── tailwind.config.cjs         # Tailwind configuration
├── postcss.config.cjs          # PostCSS configuration
└── vite.config.js              # Vite build configuration
```

## 🌐 Deployment

### CodeSandbox (Recommended)
1. Go to [codesandbox.io](https://codesandbox.io)
2. Click "Create Sandbox"
3. Upload your project files or import from GitHub
4. The app will automatically build and be live!

### StackBlitz
1. Go to [stackblitz.com](https://stackblitz.com)
2. Click "Create Project" → "Import from GitHub" or upload files
3. Your app will be instantly deployed and shareable

### Manual Deployment
1. Build the project: `npm run build`
2. Deploy the `dist/` folder to any static hosting service
3. Popular options: Netlify, Vercel, GitHub Pages

## 🎯 Take-Home Challenge Submission

### Level 1: AI Conversation
- Submit link to this ChatGPT/Copilot conversation
- Demonstrates AI-assisted development process

### Level 2: Live Application  
- Deploy to CodeSandbox or StackBlitz
- Submit the live application URL
- Shows working functionality and responsive design

### Level 3: Code Repository
- Submit GitHub repository or sandbox link
- Include this README for documentation
- Demonstrates code quality and project structure

## 🚀 Enhancement Ideas

Want to extend this project? Here are some ideas:

- **Pagination**: Load more results as user scrolls
- **Search Debouncing**: Reduce API calls while typing
- **Favorites**: Save books to local storage
- **Advanced Filters**: Filter by publication year, genre
- **Book Details Modal**: Show more info without leaving the page
- **Dark Mode**: Toggle between light and dark themes

## 📋 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🤝 Contributing

This is a take-home project, but feel free to:
1. Fork the repository
2. Create a feature branch
3. Make improvements
4. Submit a pull request

## 📄 License

MIT License - feel free to use this project as a starting point for your own applications.

---

**Built with ❤️ for the Take-Home UI Challenge**

*Powered by Open Library API • Designed for modern web browsers*