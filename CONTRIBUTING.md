# 🤝 Contributing to Free Audio API

Thank you for your interest in contributing to the **Free Audio API**! We believe in keeping this tool free and accessible for all automation projects.

---

## 🚀 How to Get Involved

### 1. Reporting Bugs

- Use the **Issue Tracker** to report bugs.
- Include details: Operating System, Node.js version, and steps to reproduce.
- Screenshots or logs are highly appreciated.

### 2. Suggesting Features

- Open an issue with the "Feature Request" tag.
- Clearly describe the problem the feature solves.
- Propose an implementation (optional).

### 3. Submitting Pull Requests

- **Fork** the repo and create your branch from `main`.
- Install dependencies: `npm install`.
- Ensure your code follows the **TypeScript** project structure.
- Run tests (if applicable) and linting.
- **Atomic Commits:** Keep commits small and descriptive.
- **Pre-commit Hooks:** We use **Husky** to ensure all code is formatted and passing tests before each commit.
- **Documentation:** If you add an endpoint, update the Swagger comments and README.

---

## 🛠️ Development Setup

1. **Setup Env:** Copy `.env.example` to `.env`.
   ```bash
   cp .env.example .env
   ```
2. **Launch Dev:**
   ```bash
   npm run dev
   ```
3. **Check Swagger:** Open `http://localhost:3000/api-docs` to ensure your new endpoint appears correctly.

---

## 📐 Coding Standards

- **TypeScript Only:** We do not accept PRs in plain JavaScript.
- **Clean Code:**
  - Functions should do one thing.
  - Use descriptive variable names.
  - Use Zod for any new input validation.
- **Middleware:** Place logical blocks (auth, error handling) in the `middlewares/` folder.
- **Services:** Heavy logic belongs in `services/`, not controllers or routes.

---

## 🚦 Pull Request Process

1. Link your PR to the relevant issue.
2. Ensure the build passes: `npm run build`.
3. Wait for maintainer review.

---

## 📜 License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
