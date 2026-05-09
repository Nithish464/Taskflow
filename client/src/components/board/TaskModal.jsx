import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateTask, deleteTask } from '../../store/slices/taskSlice'

const TaskModal = ({ task, onClose }) => {
  const dispatch = useDispatch()
  const [form, setForm] = useState({
    title: task.title,
    description: task.description || '',
    dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
  })
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await dispatch(updateTask({ id: task._id, ...form }))
    setSaving(false)
    onClose()
  }

  const handleDelete = async () => {
    if (window.confirm('Delete this task?')) {
      await dispatch(deleteTask(task._id))
      onClose()
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="task-modal" onClick={(e) => e.stopPropagation()}>
        <input className="task-modal-title" value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })} />

        <div style={{ marginBottom: '8px' }}>
          <label style={{ fontSize: '13px', fontWeight: 500, color: '#344563' }}>Description</label>
        </div>
        <textarea className="task-modal-desc" value={form.description}
          placeholder="Add a description..."
          onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '13px', fontWeight: 500, color: '#344563' }}>Due Date</label>
          <input type="date" value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            style={{ marginTop: '4px', padding: '8px', border: '1.5px solid #dfe1e6',
              borderRadius: '6px', fontSize: '14px', outline: 'none' }} />
        </div>

        {task.assignee && (
          <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src={task.assignee.avatar || `https://ui-avatars.com/api/?name=${task.assignee.name}&size=32`}
              alt={task.assignee.name} style={{ width: 32, height: 32, borderRadius: '50%' }} />
            <span style={{ fontSize: '13px', color: '#344563' }}>{task.assignee.name}</span>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
          <button onClick={handleDelete}
            style={{ padding: '8px 14px', background: '#ffebe6', color: '#bf2600',
              border: 'none', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' }}>
            Delete
          </button>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-cancel" onClick={onClose}>Cancel</button>
            <button className="btn-submit" onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskModal
