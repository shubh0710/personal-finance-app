import { XCircleIcon } from "@phosphor-icons/react";

function Modal({ isOpen, onClose, title, description, children }) {
    if (!isOpen) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div>
                    <h2>{title}</h2>
                    <button type="button" onClick={onClose}><XCircleIcon size={32} /></button>
                </div>

                <p>{description}</p>

                <div>{children}</div>
            </div>
        </div>
    )
}

export default Modal;