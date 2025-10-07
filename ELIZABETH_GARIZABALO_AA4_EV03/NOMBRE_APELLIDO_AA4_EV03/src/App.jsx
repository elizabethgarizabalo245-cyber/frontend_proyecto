import React from 'react'
import Checklist from './components/Checklist'

/**
 * App - Componente principal de la aplicación
 * Contiene la descripción del módulo y el componente Checklist (listas de chequeo).
 */
export default function App() {
  // Datos de ejemplo que podrían derivarse de historias de usuario / prototipos.
  const items = [
    { id: 1, text: 'Diagrama de clases completado', done: true },
    { id: 2, text: 'Historias de usuario definidas', done: true },
    { id: 3, text: 'Prototipos aprobados', done: false },
    { id: 4, text: 'Plan de trabajo técnico redactado', done: true },
  ]

  return (
    <div className="app-container">
      <header>
        <h1>Módulo Frontend - Proyecto Formativo</h1>
        <p className="subtitle">Implementación con React (Vite) — Lista de chequeo</p>
      </header>

      <main>
        <section className="module-card">
          <h2>Resumen</h2>
          <p>
            Este módulo implementa una lista de chequeo reactiva para evidenciar artefactos del ciclo de
            software (diagramas, historias, prototipos, informe técnico, etc.).
          </p>
        </section>

        <section className="checklist-section">
          <h2>Listas de Chequeo</h2>
          <Checklist items={items} />
        </section>
      </main>

      <footer>
        <small>Nombre Aprendiz - AA4_EV03</small>
      </footer>
    </div>
  )
}
