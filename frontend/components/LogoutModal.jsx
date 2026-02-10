import { createPortal } from 'react-dom';

function LogoutModal({ onConfirm, onCancel }) {
  const modalContent = (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Logout</h3>
        <p>Are you sure you want to log out?</p>

        <div className="modal-buttons">
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-logout-confirm" onClick={onConfirm}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export default LogoutModal;