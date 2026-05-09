import { useState } from 'react';
import TaskModal from './TaskModal';

const TaskCard = ({ task, isDragging }) => {
  const [showModal, setShowModal] = useState(false);

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();

  return (
    <>
      <div
        className={`task-card ${isDragging ? 'dragging' : ''}`}
        onClick={() => setShowModal(true)}
      >
        {/* Labels */}
        {task.labels?.length > 0 && (
          <div className="task-labels">
            {task.labels.map((label, i) => (
              <span key={i} className="label-pill" style={{ background: label.color }}>
                {label.text}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <p className="task-title">{task.title}</p>

        {/* Footer */}
        <div className="task-footer">
          {task.dueDate && (
            <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
              📅 {new Date(task.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            </span>
          )}
          {task.comments?.length > 0 && (
            <span className="comment-count">💬 {task.comments.length}</span>
          )}
          {task.attachments?.length > 0 && (
            <span className="attach-count">📎 {task.attachments.length}</span>
          )}
          {task.assignee && (
            <img
              src={task.assignee.avatar || `https://ui-avatars.com/api/?name=${task.assignee.name}&size=24`}
              alt={task.assignee.name}
              className="assignee-avatar"
              title={task.assignee.name}
            />
          )}
        </div>
      </div>

      {showModal && <TaskModal task={task} onClose={() => setShowModal(false)} />}
    </>
  );
};

export default TaskCard;
