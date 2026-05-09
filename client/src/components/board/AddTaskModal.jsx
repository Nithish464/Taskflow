import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createTask } from '../../store/slices/taskSlice'

const AddTaskModal = ({ boardId, columnId, onClose }) => {
  const dispatch = useDispatch()
  const [form, setForm] = useState({ title: '', description: '', dueDate: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    setLoading(true)
    await dispatch(createTask({ ...form, board: boardId, columnId }))
    setLoading(false)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add Task</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '12px' }}>
            <label>Title *</label>
            <input type="text" value={form.title} placeholder="Task title"
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              autoFocus required />
          </div>
          <div className="form-group" style={{ marginBottom: '12px' }}>
            <label>Description</label>
            <textarea value={form.description} placeholder="Add description..."
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              style={{ width: '100%', minHeight: '80px', padding: '8px', border: '1.5px solid #dfe1e6',
                borderRadius: '6px', fontFamily: 'inherit', fontSize: '14px', resize: 'vertical', outline: 'none' }} />
          </div>
          <div className="form-group" style={{ marginBottom: '12px' }}>
            <label>Due Date</label>
            <input type="date" value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTaskModal
