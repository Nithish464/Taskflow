import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { fetchBoards, createBoard } from '../store/slices/boardSlice'
import Navbar from '../components/common/Navbar'

const COLORS = ['#0079bf','#d29034','#519839','#b04632','#89609e','#cd5a91','#4bbf6b','#00aecc']

const DashboardPage = () => {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const { items, loading } = useSelector((s) => s.boards)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', background: '#0079bf' })

  useEffect(() => { dispatch(fetchBoards()) }, [dispatch])

  const handleCreate = async (e) => {
    e.preventDefault()
    const result = await dispatch(createBoard(form))
    if (result.meta.requestStatus === 'fulfilled') {
      setShowModal(false)
      setForm({ title: '', description: '', background: '#0079bf' })
    }
  }

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>My Boards</h1>
          <button className="btn-create" onClick={() => setShowModal(true)}>+ Create Board</button>
        </div>

        {loading ? (
          <p style={{ color: '#6b778c' }}>Loading boards...</p>
        ) : items.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '4rem', color: '#6b778c' }}>
            <p style={{ fontSize: '18px', marginBottom: '8px' }}>No boards yet</p>
            <p>Create your first board to get started!</p>
          </div>
        ) : (
          <div className="boards-grid">
            {items.map((board) => (
              <div
                key={board._id}
                className="board-card"
                style={{ background: board.background }}
                onClick={() => navigate(`/board/${board._id}`)}
              >
                <div className="board-card-title">{board.title}</div>
                <div className="board-card-members">
                  {board.members?.slice(0, 4).map((m) => (
                    <img
                      key={m.user._id}
                      src={m.user.avatar || `https://ui-avatars.com/api/?name=${m.user.name}&size=26&background=ffffff&color=0079bf`}
                      alt={m.user.name}
                      className="member-avatar-sm"
                      title={m.user.name}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create Board</h2>
            <form onSubmit={handleCreate}>
              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label>Board Title *</label>
                <input type="text" value={form.title} placeholder="Enter board title"
                  onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label>Description</label>
                <input type="text" value={form.description} placeholder="Optional description"
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label>Color</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                  {COLORS.map((c) => (
                    <div key={c} onClick={() => setForm({ ...form, background: c })}
                      style={{ width: 32, height: 32, borderRadius: 6, background: c, cursor: 'pointer',
                        border: form.background === c ? '3px solid #172b4d' : '3px solid transparent' }} />
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default DashboardPage
