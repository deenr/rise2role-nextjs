# Rise2Role

### A simple way to organize your job applications

![Version](https://img.shields.io/github/package-json/v/deenr/rise2role)
![Build Status](https://img.shields.io/github/actions/workflow/status/deenr/rise2role/ci.yml?branch=main)

---

## 🚀 About Rise2Role

In today's competitive job market, staying organized is key to landing your dream role. **Rise2Role** transforms your job search from a scattered process into a streamlined journey. With our intuitive Kanban board interface, you can visualize your entire job search pipeline at a glance.

**Why Rise2Role?**

- 📊 **Visual Progress:** Track your applications across different stages with our intuitive drag-and-drop Kanban board (coming soon), designed for seamless user interaction.
- 🧪 **Demo mode:** The app runs entirely in your browser. Your changes are saved in local storage, on your device only.
- 📱 **Responsive Design:** Built with Next.js, Rise2Role offers a fully responsive experience, allowing you to manage your job search from any device, whether it's a desktop, tablet, or mobile.
- ⚡ **Fast Performance:** Leveraging Next.js's static site generation, Rise2Role delivers fast load times and optimal performance, enhancing your user experience.
- 🎯 **Focus-Driven:** Enjoy a clean, distraction-free interface that keeps you focused on what matters most—landing your dream job.

Whether you're a recent graduate exploring opportunities or a seasoned professional making a career move, Rise2Role adapts to your needs, transforming job tracking into a streamlined and efficient process.

## 🖥️ Demo

This repository is a demo of Rise2Role. It originally stored data on Supabase; it now has no backend, so there is nothing to configure or host besides the pages themselves.

- Sign in with `demo@example.com` and password `demo1234` (the form is already filled in). Sign-ups are closed.
- On the first visit the example board in [`src/demo/seed.json`](src/demo/seed.json) is copied to local storage. All of it is made up.
- Changes stay in your browser. "Reset demo" in the dashboard brings the example board back.
- A shared board link only works in the browser that holds the board.

## 🛠️ Built With

- [React](https://reactjs.org) – Framework for creating interactive UIs
- [Next.js](https://nextjs.org) – React framework for server-side rendering
- [Tailwind CSS](https://tailwindcss.com) – Utility-first CSS framework for custom styling
- [Shadcn](https://ui.shadcn.dev) – Radix Primitives with Tailwind CSS
- [Lucide Icons](https://lucide.dev) – Simple, customizable icon library

## 🚦 Getting Started

### Prerequisites

- **Node.js**: Make sure you have Node.js installed. [Download Node.js](https://nodejs.org/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/deenr/rise2role-nextjs.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd rise2role-nextjs
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Run the app:**
   ```bash
   npm run dev
   ```

The app will run on `http://localhost:3000`. Now you're ready to start managing your job applications!

## 💻 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

### Project Structure

```
rise2role/
├── src/                        # Main source code directory
│   ├── app/                    # Application routing and pages
│   │   ├── dashboard/          # Dashboard-related components and pages
│   │   ├── board/              # Kanban board components and pages
│   │   ├── (auth-pages)/       # Authentication-related pages (sign up, sign in, etc.)
│   │   └── (landing)/          # Landing page components and pages
│   ├── demo/                   # Example data and the local storage store
│   ├── hooks/                  # Custom React hooks for reusable logic
│   ├── lib/                    # Utility functions and libraries
│   └── types/                  # TypeScript type definitions
├── public/                     # Static assets (images, fonts, etc.)
├── .gitignore                  # Specifies files and directories to ignore in Git
├── README.md                   # Project documentation
└── package.json                # Project metadata and dependencies
```

## 🤝 Contributing

Contributions make the open source community thrive! Here's how you can help:

1. **Fork the repository**
2. **Create your Feature Branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your Changes** (`git commit -m 'Add some amazing feature'`)
4. **Push to the Branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

Every contribution, no matter how small, helps make Rise2Role better for everyone!

## 📫 Contact

- **X:** [@deanreymen](https://x.com/deanreymen)
- **LinkedIn:** [/in/dean-reymen](https://linkedin.com/in/dean-reymen)

## 🙏 Acknowledgments

Built with appreciation for:

- [React](https://reactjs.org) - The library that makes it all possible
- [Next.js](https://nextjs.org) - For server-side rendering capabilities
- [Tailwind CSS](https://tailwindcss.com) - For making styling a breeze
- [Lucide Icons](https://lucide.dev) - For the beautiful icons
- All our contributors and supporters

---
