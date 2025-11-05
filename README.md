# 🌍 Next.js i18n + MUI 7 Architecture

> A **modern, scalable, and developer-friendly** boilerplate built with  
> **Next.js 15**, **MUI v7**, **Emotion**, and **next-intl** — designed for clean, modular, multilingual web applications.

---

## 🚀 Quick Start

Clone the repository and start your development server:

```bash
git clone https://github.com/sencerarslan/nextjs-i18n-mui-architecture.git
cd nextjs-i18n-mui-architecture
pnpm install
pnpm dev
```

Then open **[http://localhost:3000](http://localhost:3000)**.

---

## 🧠 Why This Project?

This boilerplate provides a **solid foundation** for professional frontend teams:

- 🧩 **Feature-based architecture** — modular, scalable, maintainable.
- 🌐 **Multilingual (i18n)** with dynamic locale routing using `next-intl`.
- 🎨 **Custom MUI 7 theme** — dark mode ready, tokenized design system.
- ⚡ **Next.js 15 (App Router)** — server components and layouts supported.
- 💪 **TypeScript-first approach** with strict types and aliases.
- 📖 **Storybook integration** for isolated UI development.
- 🧱 **Clean architecture principles** aligned with enterprise standards.

---

## 🏗️ Tech Stack

| Category        | Technology                                      |
| --------------- | ----------------------------------------------- |
| Framework       | [Next.js 15](https://nextjs.org/)               |
| UI Library      | [MUI v7](https://mui.com/)                      |
| Styling         | [Emotion](https://emotion.sh/docs/introduction) |
| i18n            | [next-intl](https://next-intl-docs.vercel.app/) |
| Components      | [Storybook 9](https://storybook.js.org/)        |
| Language        | [TypeScript](https://www.typescriptlang.org/)   |
| Package Manager | [pnpm](https://pnpm.io/)                        |

---

## 📁 Folder Structure

```bash
src/
├── app/              → Next.js App Router pages & layouts
├── components/       → Reusable UI components (Header, Footer, etc.)
├── features/         → Feature-based modules (home, about, contact)
├── modules/          → Shared utilities and UI (e.g., FormField)
├── hooks/            → Custom React hooks (e.g., useLanguage)
├── i18n/             → next-intl configuration and routing
├── messages/         → Translation JSON files (tr, en, de)
├── theme/            → MUI Theme setup, tokens, and stories
└── types/            → Global TypeScript definitions
```

Each feature (like `home`, `about`, `contact`) has its own directory:

```bash
/features/feature-name
├── components/
├── hooks/
├── services/
├── index.tsx
└── index.styles.ts
```

This ensures **isolation**, **clarity**, and **reusability**.

---

## 🌐 Internationalization (i18n)

- Powered by [`next-intl`](https://next-intl-docs.vercel.app/)
- Fully supports locale-based routing (`/tr`, `/en`, `/de`)
- Locale preference stored in cookies
- Extendable by adding translation files in `/src/messages/`

Example translation file:

```json
{
  "component": {
    "header": {
      "nav": {
        "home": "Home",
        "about": "About",
        "contact": "Contact"
      }
    }
  }
}
```

---

## 🎨 Theming (MUI + Tokens)

All design tokens (colors, typography, shape, custom properties) live inside  
`/src/theme/tokens/`.

✅ Token-based structure  
✅ Consistent color & typography management  
✅ Custom palette, shadows, and dark mode support

---

## 📖 Storybook Integration

Storybook is preconfigured for isolated UI development and visual documentation.

Start Storybook:

```bash
pnpm storybook
```

Build Storybook for deployment:

```bash
pnpm build-storybook
```

Preview reusable components with props and design variations interactively.

---

## 🧩 Key Features

| Feature                            | Description                                       |
| ---------------------------------- | ------------------------------------------------- |
| 🧱 **Feature-Based Architecture**  | Scalable and modular structure for each feature   |
| 🌍 **Internationalization (i18n)** | Multi-language support with `next-intl`           |
| 🎨 **Custom MUI 7 Theme**          | Fully tokenized, dark-mode ready theme            |
| 📚 **Storybook Integration**       | Visual documentation and component previews       |
| ⚡ **Next.js 15 (App Router)**     | Uses latest routing and server component patterns |
| 💪 **TypeScript Support**          | Strict typing and developer productivity          |
| 🧩 **Reusable Components**         | Header, Footer, FormField, and more               |

---

## 🧭 Available Pages

| Path       | Description                                                        |
| ---------- | ------------------------------------------------------------------ |
| `/`        | **Home Page** — Overview and feature cards                         |
| `/about-us`   | **About Page** — Project purpose, structure, and design philosophy |
| `/contact` | **Contact Page** — GitHub-inspired dark form layout                |

---

## 💬 Scripts

| Command                | Description                   |
| ---------------------- | ----------------------------- |
| `pnpm dev`             | Start the development server  |
| `pnpm build`           | Build the app for production  |
| `pnpm start`           | Run production build          |
| `pnpm lint`            | Run ESLint                    |
| `pnpm storybook`       | Launch Storybook UI           |
| `pnpm build-storybook` | Export Storybook static files |

---

## 💡 Design Philosophy

- **Clean, predictable folder hierarchy**
- **Feature encapsulation** for isolated development
- **Strong typing** and reusable patterns
- **Dark UI aesthetic** inspired by GitHub
- **Easily extendable** for enterprise or SaaS products

---

## 📬 Contact & License

MIT Licensed — Open Source Project  
Developed by [**Sencer Arslan**](https://www.linkedin.com/in/sencerarslan/)

> 💼 Feel free to connect on [LinkedIn](https://www.linkedin.com/in/sencerarslan/) for collaboration or open-source discussions.

---

## 🏷️ License

This project is licensed under the **MIT License**.  
See the [LICENSE](./LICENSE) file for details.
