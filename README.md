# Printopia - Premium African-Themed Art E-commerce Platform

Welcome to the frontend repository for Printopia, a high-end e-commerce platform dedicated to celebrating African culture through art. This project is built to deliver a gallery-quality aesthetic while maintaining robust e-commerce functionality.

## 🚀 Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Vanilla CSS (following a strict Design System)
- **Routing:** React Router v6
- **State Management:** React Context API
- **Animations:** Framer Motion & CSS Transitions

## 🎨 Design System

The application uses a custom premium design system implemented in `src/index.css`.
- **Primary Dark:** Deep charcoal/navy (`#1a1f3a`)
- **Accent Gold:** Gold/Copper (`#d4a574`)
- **Secondary Teal:** Deep teal/forest green (`#2d5f4f`)
- **Background:** Off-white/cream (`#f5f3f0`)
- **Typography:** Montserrat (Headings & Body), Playfair Display (Taglines)

## 📁 Project Structure

```text
src/
├── assets/          # Images and static assets
├── components/      # Reusable UI components (Header, Footer, ProductCard)
├── context/         # React Context (ShopContext for Cart/Wishlist)
├── pages/           # Route-level components (Home, Gallery, Commissions)
├── App.jsx          # Root component with routing layout
├── main.jsx         # Entry point
└── index.css        # Global design system & variables
```

## 🛠️ Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Not-A-Phony/Printopia.git
   cd Printopia
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## 🔗 Backend Integration

This frontend is designed to be easily integrated with a Spring Boot backend. 
- The `ShopContext` acts as the central state manager where API calls (via `fetch` or `axios`) should be injected.
- The `ProductCard` component currently uses mock JSON data matching the expected schema from the backend. 
- Environmental variables (like API endpoints) should be added to a `.env.local` file (which is safely ignored from version control).

## 📄 License

This project is proprietary and confidential.
