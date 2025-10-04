import { useState } from 'react';
import './ReflectionModal.css';

const ReflectionModal = ({ task, onSave, onClose }) => {
  const [reflection, setReflection] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (reflection.trim()) {
      onSave(task.id, reflection);
    }
  };

  return (
    <div className="reflection-modal-overlay" onClick={onClose}>
      <div className="reflection-modal" onClick={(e) => e.stopPropagation()}>
        <div className="reflection-header">
          <h2>✨ Task Completed!</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="reflection-content">
          <div className="celebration">
            <div className="celebration-emoji">🎉</div>
            <p className="celebration-text">
              Congratulations on completing <strong>{task.title}</strong>!
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="reflection-prompt">
              <label htmlFor="reflection">
                📝 Take a moment to reflect on your achievement:
              </label>
              <textarea
                id="reflection"
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="What did you learn? How do you feel? What would you do differently next time?"
                rows="6"
                autoFocus
                required
              />
            </div>

            <div className="reflection-info">
              <p>✨ Reflecting on your completed tasks helps your animal ascend to its final form! 🌈</p>
            </div>

            <div className="reflection-actions">
              <button type="button" onClick={onClose} className="btn-skip">
                Skip for now
              </button>
              <button type="submit" className="btn-ascend">
                Ascend to Glory 🌈
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReflectionModal;

