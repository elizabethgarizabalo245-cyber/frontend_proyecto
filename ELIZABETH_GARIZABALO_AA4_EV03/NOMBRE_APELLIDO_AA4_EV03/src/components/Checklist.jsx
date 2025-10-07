import React, { useState } from 'react'
import PropTypes from 'prop-types'

/**
 * Checklist
 * Componente que recibe una lista de items y permite marcar/desmarcar elementos.
 *
 * Props:
 * - items: Array de objetos {id, text, done}
 *
 * Buenas prácticas aplicadas:
 * - Uso de PropTypes para validación básica de props.
 * - Componentización y manejo local de estado inmutable.
 * - Comentarios explicativos.
 */
export default function Checklist({ items }) {
  // Estado local que representa los elementos (copia para evitar mutar props)
  const [localItems, setLocalItems] = useState(items.map(i => ({ ...i })))

  // Alternar el estado 'done' de un item por id
  const toggleDone = (id) => {
    setLocalItems(prev => prev.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }

  // Contador simple para estadísticas rápidas (podría derivarse a un hook separado)
  const completedCount = localItems.filter(i => i.done).length

  return (
    <div className="checklist">
      <div className="checklist-stats">
        <strong>{completedCount}</strong> / {localItems.length} completados
      </div>

      <ul>
        {localItems.map(item => (
          <li key={item.id} className={item.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleDone(item.id)}
                aria-label={`Marcar ${item.text}`}
              />
              <span className="item-text">{item.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

Checklist.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    done: PropTypes.bool
  })).isRequired
}
