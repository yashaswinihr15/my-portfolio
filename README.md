# Modern Developer Portfolio

A premium, elegant, and fully responsive developer portfolio built with React (Vite), Tailwind CSS, Framer Motion, and Lucide React. 

## 🌟 Features

- **Modern & Premium UI:** Sleek dark mode design with glassmorphism, soft shadows, and clean typography.
- **Fully Responsive:** Flawless experience across desktop, laptop, tablet, and mobile devices.
- **Smooth Animations:** Built-in scroll animations, hover effects, and page transitions using Framer Motion.
- **Modular Architecture:** Clean code structure with reusable React components for easy maintenance and customization.
- **Ready for Customization:** Organized placeholder data – just drop in your actual projects, skills, and personal information!

## 🚀 Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Utilities:** clsx, tailwind-merge

## 📂 Project Structure

```
src/
├── assets/        # Images, fonts, and static assets
├── components/    # Reusable UI components (Button, Card, Section, etc.)
├── data/          # JSON/JS files for portfolio content
├── hooks/         # Custom React hooks
├── sections/      # Major page sections (Hero, About, Projects, etc.)
├── utils/         # Helper functions (e.g., class merging)
├── App.jsx        # Main application layout and assembly
├── main.jsx       # React entry point
└── index.css      # Global styles and Tailwind configuration
```

## 🛠️ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository (or extract the project):**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🎨 Customization Guide

To personalize this portfolio, update the components in the `src/sections/` directory with your real data. The project uses placeholder text, images, and data arrays which you can easily replace.

- **Colors:** You can modify the core theme variables in `src/index.css`.
- **Fonts:** Google Fonts (Inter and Poppins) are included in `index.html`.

## 📄 License
This project is open-source and available under the MIT License.
