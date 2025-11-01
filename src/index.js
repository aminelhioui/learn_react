import React from 'react';
import ReactDOM from 'react-dom/client';
// CSS global Bootstrap (doc "Get Started" de react-bootstrap)
// Permet d'utiliser la grille, les composants et les utilitaires de style
import 'bootstrap/dist/css/bootstrap.min.css';
// Styles propres à l'application
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Point d'entrée React: on monte <App /> dans #root
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Mesure des performances (optionnel)
// Exemple: reportWebVitals(console.log)
// Doc: https://bit.ly/CRA-vitals
reportWebVitals();
