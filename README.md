# 📦 InteraUI

Welcome to **InteraUI**!  
🚀 This is a collection of reusable React components designed to enhance UI development efficiently and quickly.


# ✨ Features

✔️ Reusable and modular components.  
✔️ Compatible with any React or Next.js project.  
✔️ Customizable styles using CSS, Styled Components, or Tailwind CSS.  
✔️ Optimized code for performance and accessibility.  


# 📌 Installation

You can install this library in your project using npm or yarn:

```bash
npm install @elizabthpazp/intera-ui
```

Or with yarn:

```bash
yarn add @elizabthpazp/intera-ui
```

Or with pnpm:

```bash
pnpm add @elizabthpazp/intera-ui
```

# 🚀 Usage
Import and use the components in your React application:

```jsx
import "@elizabthpazp/intera-ui/dist/globals.css";
import { ButtonCard } from "@elizabthpazp/intera-ui";

function App() {
 const [userData, setUserData] = useState(null);

 const handleLogin = (email, password, rememberMe) => {
   setUserData({ email, password, rememberMe }); 
 };

 return <ButtonCard title={'Login'} darkMode={true} onLogin={handleLogin}></ButtonCard>;
}

export default App;
```

## Styling individual components

`SeatAtlas`, `FocusDial`, `PennySplit`, `ShadowBench`, `MeridianBoard`, `PressPrint`, `InkDuos` and `ProofDeck` accept a per-instance theme and overrides for named parts.

```jsx
import { SeatAtlas } from "@elizabthpazp/intera-ui";

<SeatAtlas
  className="booking"
  theme={{
    background: "#131b30",
    text: "#f7faff",
    primary: "#b6eddb",
    fontFamily: "Inter, sans-serif",
    border: "1px solid #526184",
    borderRadius: 16,
    padding: 24,
    shadow: "0 8px 32px #0002",
  }}
  classNames={{ seat: "booking-seat", confirmButton: "rounded-full" }}
  styles={{ selectedSeat: { backgroundColor: "#ffd783", borderRadius: 8 } }}
  labels={{ heading: "Choose your seats", confirm: "Continue" }}
/>
```

Use `style` for final root overrides. Each part accepts CSS through `styles` and classes through `classNames`. State styles take precedence over base part styles. Inspect `data-slot` and `data-state` or use the TypeScript suggestions to find names. For example, use `.booking-seat:hover:not(:disabled)` for hover effects. Inline styles take precedence over normal CSS classes.

Use `icons` to replace icon components, `labels` for interface copy and `locale` for number or date formatting in PennySplit and MeridianBoard. In PressPrint, `posterStyle` sets the paper color, brand, edition label and canvas fonts in both the preview and exported PNG.

# 📂 Project Structure
```plaintext 
intera-ui/
│── src/
│   ├── components/  # Individual components
│   │   ├── Button.js
│   │   ├── Card.js
│   │   ├── index.js  # Library entry point
│   ├── styles/       # Global styles (optional)
│── .gitignore
│── package.json
│── README.md
│── tsconfig.json     # (If using TypeScript)
```

# 🛠️ Development

If you want to contribute or modify the components, clone the repository and use the following commands:

Clone the repository

```sh
git clone https://github.com/elizabthpazp/intera-ui.git
cd intera-ui
npm install
```

# ✅ Contributions
Contributions are welcome! To improve this library:

Fork the repository.

Create a new branch (git checkout -b feature/new-component).

Make your changes and commit them (git commit -m "Add new component").

Submit a pull request 🚀.

# 📜 License
This project is licensed under the MIT License. You can use it freely in personal and commercial projects.

# 📬 Contact

If you have any questions or suggestions, contact me at [https://t.me/elijs_dev].
