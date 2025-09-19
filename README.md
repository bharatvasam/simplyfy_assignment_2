# React User Profiles - Assignment 2

A responsive React application that displays user profile cards with interactive features, built using Ant Design components.

## 🚀 Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Interactive User Cards**: Like, edit, and delete functionality
- **Real-time Editing**: Modal form for updating user information
- **API Integration**: Fetches user data from JSONPlaceholder API
- **Dynamic Avatars**: Generated using DiceBear Avatars API
- **Modern UI**: Built with Ant Design components
- **State Management**: Implements "Lifting State Up" pattern

## 🛠️ Technologies Used

- **React** (v18+)
- **Ant Design** - UI Component Library
- **JavaScript (ES6+)**
- **CSS3** with modern features
- **JSONPlaceholder API** - Mock user data
- **DiceBear API** - Avatar generation

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/react-user-profiles-assignment.git
cd react-user-profiles-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🎯 Assignment Requirements

This project fulfills all Assignment 2 requirements:

✅ **Responsive Design** - Mobile, tablet, and desktop support  
✅ **Ant Design Integration** - Icons, Buttons, Cards, Grid, Modal, Form  
✅ **Event Handling** - Like, edit, delete actions  
✅ **Form Management** - User editing with validation  
✅ **State Management** - Lifting state up pattern  
✅ **API Integration** - Real user data fetching  
✅ **Modern React** - Hooks (useState, useEffect)  

## 🌐 API Endpoints

- **Users Data**: `https://jsonplaceholder.typicode.com/users`
- **Avatars**: `https://avatars.dicebear.com/v2/avataaars/{username}.svg`

## 📱 Responsive Breakpoints

- **Mobile**: xs (< 576px) - 1 card per row
- **Tablet**: sm (≥ 576px) - 2 cards per row
- **Desktop**: md (≥ 768px) - 3 cards per row
- **Large Desktop**: lg (≥ 992px) - 4 cards per row

## 🎨 Key Components

### App.js
Main component handling state management and API calls

### UserCard.js
Individual user profile card with interactive buttons

### EditUserModal.js
Modal form for editing user details with validation

## Available Scripts

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm test`

Launches the test runner in the interactive watch mode.

## 📄 License

This project is created for educational purposes as part of a React development assignment.

## 👨‍💻 Author

Created as part of Samplyfi Softech React Developer Assignment 2.
