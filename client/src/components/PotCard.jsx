import { DotsThreeIcon } from "@phosphor-icons/react";
import { useState } from "react";

function PotCard({ pot, onEdit, onDelete, onAddMoney, onWithdrawMoney }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const percentageSaved =
        pot.target > 0 ? ((pot.total / pot.target) * 100).toFixed(2) : "0.00";

    return (
        <article>
            <div>
                <h2>{pot.name}</h2>
                <button type="button" onClick={() => setMenuOpen((prev) => !prev)}>
                    <DotsThreeIcon size={32} />
                </button>
            </div>
            {menuOpen && (
                <div>
                    <button
                        type="button"
                        onClick={() => {
                            setMenuOpen(false);
                            onEdit(pot);
                        }}>
                        Edit Pot
                    </button>
                    <hr />

                    <button
                        type="button"
                        onClick={() => {
                            setMenuOpen(false);
                            onDelete(pot)
                        }}>
                        Delete Pot
                    </button>
                </div>
            )}

            <div>
                <div>
                    <p>Total Saved</p>
                    <p>${pot.total}</p>
                </div>
                <progress value={percentageSaved} max={100} />
                <div>
                    <p>{percentageSaved}%</p>
                    <p>Target of ${pot.target}</p>
                </div>
            </div>

            <div>
                <button type="button" onClick={() => onAddMoney(pot)}>+ Add Money</button>
                <button type="button" onClick={() => onWithdrawMoney(pot)}>Withdraw</button>
            </div>
        </article>
    )
}

export default PotCard;