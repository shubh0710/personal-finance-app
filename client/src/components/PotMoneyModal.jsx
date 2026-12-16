import { useEffect, useState } from "react";
import Modal from "./Modal.jsx";
import { addMoneyToPot, withdrawMoneyFromPot } from "../services/api.js";

function PotMoneyModal({ isOpen, onClose, mode, pot, onSuccess }) {
    const isAddMode = mode === "add";

    const [amount, setAmount] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setAmount("");
        setError(null);
    }, [pot, mode, isOpen]);

    if (!pot) return null;

    const title = isAddMode ? `Add to '${pot.name}'` : `Withdraw from '${pot.name}'`;
    const description = isAddMode
        ? "Add money to your pot to keep it separate from your main balance. As soon as you add this money, it will be deducted from your current balance."
        : "Withdraw from your pot to put money back in your main balance. This will reduce the amount you have in this pot.";

    const numericAmount = Number(amount) || 0;
    const previewTotal = isAddMode
        ? pot.total + numericAmount
        : Math.max(0, pot.total - numericAmount);

    const previewPercentage = pot.target > 0 ? Math.min(100, (previewTotal / pot.target) * 100).toFixed(2) : "0.00";

    async function handleSubmit(e) {
        e.preventDefault();

        const parsedAmount = Number(amount);
        if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
            setError("Please enter an amount greater than 0");
            return;
        };

        if (!isAddMode && parsedAmount > pot.total) {
            setError(`Cannot withdraw more than $${pot.total.toFixed(2)}`);
            return;
        };

        try {
            setSubmitting(true);
            setError(null);

            const updatedPot = isAddMode
                ? await addMoneyToPot(pot._id, parsedAmount)
                : await withdrawMoneyFromPot(pot._id, parsedAmount);

            onSuccess(updatedPot);
        } catch (err) {
            setError(err.message || (isAddMode ? "Failed to add money" : "Failed to withdraw money"));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} description={description}>
            <div>
                <div>
                    <p>New Amount</p>
                    <p>{previewTotal.toFixed(2)}</p>
                </div>
                <progress value={previewPercentage} max={100} />
                <div>
                    <p>{previewPercentage}%</p>
                    <p>Target of ${pot.target}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <label>{isAddMode ? "Amount to Add" : "Amount to Withdraw"}</label>
                <input
                    type="number"
                    min="0.01"
                    step="any"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />

                {error && <p>{error}</p>}

                <button type="submit">
                    {submitting
                        ? isAddMode
                            ? "Adding..."
                            : "Withdrawing..."
                        : isAddMode
                            ? "Confirm Addition"
                            : "Confirm Withdrawal"}
                </button>
            </form>
        </Modal>
    )
}

export default PotMoneyModal;