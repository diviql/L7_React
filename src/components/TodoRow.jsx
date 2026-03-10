import { useState } from 'react'

export default function TodoRow({ todo, onDelete, onUpdate }) {
  const [editField, setEditField] = useState(null)

  const save = (e) => {
    onUpdate(todo.id, editField, e.target.value)
    setEditField(null)
  }

  return (
    <tr>
      <td onClick={() => setEditField('title')}>
        {editField === 'title'
          ? (
            <input
              autoFocus
              defaultValue={todo.title}
              onBlur={save}
            />
          )
          : todo.title}
      </td>

      <td onClick={() => setEditField('status')}>
        {editField === 'status'
          ? (
            <select
              autoFocus
              defaultValue={todo.status}
              onChange={save}
              onBlur={() => setEditField(null)}
            >
              <option value="active">Активная задача</option>
              <option value="completed">Задача выполнена</option>
              <option value="canceled">Задача отменена</option>
            </select>
          )
          : todo.status}
      </td>

      <td>
        <button onClick={() => onDelete(todo.id)}>🗑</button>
      </td>
    </tr>
  )
}
