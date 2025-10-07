// Punto de entrada de la aplicación
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// Crear el root y renderizar la App.
const container = document.getElementById('root')
const root = createRoot(container)
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
