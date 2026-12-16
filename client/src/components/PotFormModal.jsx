import { useEffect, useState } from "react";
import Modal from "./Modal.jsx";
import { createPot, updatePot } from "../services/api.js";

function PotFormModal({ isOpen, onClose, pot, onSuccess }) {
    const isEditMode = Boolean(pot);

    const title = isEditMode ? "Edit Pot" : "Add New Pot";
    const description = isEditMode ? "If your saving targets change, feel free to update your pots." : "Create a pot to set savings targets. These can help keep you on track as you save for special purchases.";

    const [name, setName] = useState("");
    const [target, setTarget] = useState("");
    const [theme, setTheme] = useState("#277C78");

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setError(null);

        if (pot) {
            setName(pot.name);
            setTarget(pot.target);
            setTheme(pot.theme);
        } else {
            setName("");
            setTarget("");
            setTheme("#277C78");
        }
    }, [pot, isOpen]);

    async function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim()) {
            setError("Pot name is required");
            return;
        };

        const numericTarget = Number(target);
        if (Number.isNaN(numericTarget) || numericTarget < 1) {
            setError("Target must be atleast 1");
            return;
        };

        try {
            setSubmitting(true);
            setError(null);

            const payload = {
                name: name.trim(),
                target: numericTarget,
                theme,
            };

            const savedPot = isEditMode
                ? await updatePot(pot._id, payload)
                : await createPot(payload);

            onSuccess(savedPot);
        } catch (err) {
            setError(err.message || (isEditMode ? "Failed to save pot" : "Failed to create pot"))
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} description={description}>
            <form onSubmit={handleSubmit}>
                <label>Pot Name</label>
                <input
                    type="text"
                    maxLength={30}
                    placeholder={isEditMode ? "" : "e.g. Rainy Days"}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <p>{30 - name.length} characters left</p>

                <label>Target</label>
                <input
                    type="number"
                    min="1"
                    step="any"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    required
                />

                <label>Theme</label>
                <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                    <option value="#277C78">Green</option>
                    <option value="#F2CDAC">Yellow</option>
                    <option value="#82C9D7">Cyan</option>
                    <option value="#626070">Navy</option>
                    <option value="#C94736">Red</option>
                    <option value="#826CB0">Purple</option>
                    <option value="#597C7C">Turquoise</option>
                    <option value="#93674F">Brown</option>
                    <option value="#934F6F">Magenta</option>
                    <option value="#3F82B2">Blue</option>
                    <option value="#97A0AC">Navy Grey</option>
                    <option value="#7F9161">Army Green</option>
                    <option value="#AF81BA">Pink</option>
                    <option value="#CAB361">Gold</option>
                    <option value="#BE6C49">Orange</option>
                </select>

                {error && <p>{error}</p>}

                <button type="submit" disabled={submitting}>
                    {submitting
                        ? isEditMode
                            ? "Saving..."
                            : "Adding..."
                        : isEditMode
                            ? "Save Changes"
                            : "Add Pot"}
                </button>
            </form>
        </Modal>
    )
}

export default PotFormModal;