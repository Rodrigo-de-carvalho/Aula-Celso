//Importa a biblioteca principal do React
import React from 'react';
//Importa a biblioteca de renderização do react no navegador
import ReactDOM from 'react-dom/client';
//Importa o arquivo estilo css
import './index.css';
//Importa o componente principal do aplicativo
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
