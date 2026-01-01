# Contributing to Watch Together

Thank you for your interest in contributing to Watch Together! This document provides guidelines and instructions for contributing to the project.

## 🌟 Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🔧 Submit bug fixes
- ✨ Add new features
- 🎨 Improve UI/UX
- 🧪 Write tests
- 🌐 Translate to other languages

## 🚀 Getting Started

### 1. Fork the Repository

Click the "Fork" button at the top right of the repository page.

### 2. Clone Your Fork

```bash
git clone https://github.com/your-username/watch-together.git
cd watch-together
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

Branch naming conventions:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Adding or updating tests
- `style/` - UI/styling changes

### 4. Set Up Development Environment

#### Install Server Dependencies
```bash
cd server
npm install
```

#### Install Client Dependencies
```bash
cd ../client
npm install
```

#### Start Development Servers
```bash
# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - Client
cd client
npm run dev
```

## 📝 Development Guidelines

### Code Style

#### JavaScript/React
- Use ES6+ features
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Keep components small and focused
- Add comments for complex logic

#### Formatting
- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Use trailing commas in objects/arrays

Example:
```javascript
const MyComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(false);

  const handleClick = () => {
    setState(!state);
  };

  return (
    <div className="container">
      <button onClick={handleClick}>
        {state ? 'Active' : 'Inactive'}
      </button>
    </div>
  );
};

export default MyComponent;
```

### Component Structure

```javascript
// 1. Imports
import { useState, useEffect } from 'react';
import { FaIcon } from 'react-icons/fa';

// 2. Component definition
function ComponentName({ props }) {
  // 3. Hooks
  const [state, setState] = useState(null);

  // 4. Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // 5. Event handlers
  const handleEvent = () => {
    // Handler logic
  };

  // 6. Render helpers
  const renderHelper = () => {
    return <div>Helper</div>;
  };

  // 7. Return JSX
  return (
    <div>
      {/* Component content */}
    </div>
  );
}

// 8. Export
export default ComponentName;
```

### File Organization

```
client/src/
├── components/       # Reusable components
│   ├── VideoPlayer.jsx
│   └── Chat.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   └── Room.jsx
├── hooks/           # Custom hooks
│   └── useSocket.js
├── utils/           # Utility functions
├── constants/       # Constants and configs
└── styles/          # Global styles
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Writing Tests

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });

  it('should handle click events', () => {
    const handleClick = jest.fn();
    render(<MyComponent onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## 🐛 Reporting Bugs

### Before Reporting

1. Check if the bug has already been reported in [Issues](https://github.com/your-repo/issues)
2. Try to reproduce the bug with the latest version
3. Gather relevant information

### Bug Report Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g., Windows 10]
- Browser: [e.g., Chrome 91]
- Node version: [e.g., 16.14.0]

**Additional context**
Any other relevant information.
```

## 💡 Suggesting Features

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
A clear description of the problem.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Alternative solutions or features you've considered.

**Additional context**
Any other context, mockups, or examples.
```

## 🔧 Pull Request Process

### Before Submitting

1. ✅ Ensure your code follows the style guidelines
2. ✅ Update documentation if needed
3. ✅ Add/update tests if applicable
4. ✅ Test your changes thoroughly
5. ✅ Commit with clear messages

### Commit Message Guidelines

Use conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```bash
git commit -m "feat(chat): add emoji picker"
git commit -m "fix(player): resolve sync issue with seek"
git commit -m "docs(readme): update installation steps"
```

### Pull Request Template

```markdown
**Description**
Brief description of changes.

**Type of Change**
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

**Related Issues**
Closes #123

**Testing**
- [ ] Tested locally
- [ ] Added/updated tests
- [ ] All tests passing

**Screenshots** (if applicable)
Add screenshots of UI changes.

**Checklist**
- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
```

### Review Process

1. Submit your PR
2. Wait for review from maintainers
3. Address any requested changes
4. Once approved, your PR will be merged

## 🎯 Priority Areas

We're especially interested in contributions for:

1. **Performance Optimization**
   - Reduce latency
   - Optimize video sync
   - Improve socket connection handling

2. **New Features**
   - Video playlists
   - User authentication
   - Private rooms with passwords
   - Screen sharing
   - Reactions/emojis during playback

3. **UI/UX Improvements**
   - Mobile responsiveness
   - Dark/light theme toggle
   - Accessibility features
   - Better error messages

4. **Documentation**
   - API documentation
   - Code examples
   - Video tutorials
   - Translations

## 📚 Resources

### Learning Resources

- [React Documentation](https://react.dev/)
- [Socket.IO Guide](https://socket.io/docs/v4/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)

### Project Resources

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [API Documentation](./API.md)
- [Deployment Guide](./DEPLOYMENT.md)

## 💬 Communication

- **Issues**: For bugs and feature requests
- **Discussions**: For general questions and ideas
- **Pull Requests**: For code contributions

## 🏆 Recognition

All contributors will be:
- Added to the contributors list
- Mentioned in release notes
- Credited in the README

## ⚖️ Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for everyone.

### Expected Behavior

- Be respectful and inclusive
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Publishing private information
- Other unprofessional conduct

### Enforcement

Violations may result in:
1. Warning
2. Temporary ban
3. Permanent ban

Report issues to: [maintainer@email.com]

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## ❓ Questions?

Feel free to:
- Open a Discussion
- Comment on Issues
- Reach out to maintainers

---

**Thank you for contributing to Watch Together! 🎉**

Every contribution, no matter how small, makes a difference!