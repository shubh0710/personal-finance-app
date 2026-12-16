import { useState, useEffect } from "react";
import Modal from "./Modal.jsx";
import { deletePot } from "../services/api.js";

function DeleteConfirmModal({ isOpen, onClose, pot, onSuccess }) {
    const title = pot ? `Delete ${pot.name}?` : "Delete Pot?";
    const description = "Are you sure you want to delete this pot? This action cannot be reversed, and all the data inside it will be removed forever.";

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setError(null);
    }, [pot, isOpen]);

    async function handleConfirmDelete() {
        if (!pot?._id) return

        try {
            setSubmitting(true);
            setError(null);

            await deletePot(pot._id);
            onSuccess(pot._id);
        } catch (err) {
            setError(err.message || "Failed to delete pot");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} description={description}>
            {error && <p>{error}</p>}

            <div>
                <button
                    type="button"
                    onClick={handleConfirmDelete}
                    disabled={submitting}
                >
                    {submitting ? "Deleting..." : "Yes, Confirm Deletion"}
                </button>

                <button
                    type="button"
                    onClick={onClose}
                    disabled={submitting}
                >
                    No, Go Back
                </button>
            </div>
        </Modal>
    )
}

export default DeleteConfirmModal;