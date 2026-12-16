import { useState, useEffect } from "react";
import { fetchPots } from "../services/api.js";
import PotCard from "../components/PotCard.jsx";
import PotFormModal from "../components/PotFormModal.jsx";
import DeleteConfirmModal from "../components/DeleteConfirmModal.jsx";
import PotMoneyModal from "../components/PotMoneyModal.jsx";

function PotsPage() {
    const [pots, setPots] = useState([]);
    const [modal, setModal] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadPotData() {
            try {
                setLoading(true);
                setError(null);

                const result = await fetchPots();
                setPots(result.data);
            } catch (err) {
                setError("Something went wrong with API fetch");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadPotData();
    }, []);

    function handlePotSaved(savedPot) {
        if (modal?.type === "create") {
            setPots((prev) => [...prev, savedPot]);
        } else {
            setPots((prev) =>
                prev.map(((p) => (p._id === savedPot._id ? savedPot : p)))
            );
        }

        setModal(null);
    };

    function handlePotDeleted(deletedPotId) {
        setPots((prev) => prev.filter((p) => p._id !== deletedPotId));
        setModal(null);
    };

    return (
        <>
            <header>
                <h1>Pots</h1>
                <button type="button" onClick={() => setModal({ type: "create" })}>+Add New Pot</button>
            </header>

            <main>
                {loading ? (
                    <p>Loading Pots...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : pots?.length > 0 ? (
                    <div>
                        {pots.map((pot) => (
                            <PotCard
                                key={pot._id}
                                pot={pot}
                                onEdit={(selectedPot) => setModal({ type: "edit", pot: selectedPot })}
                                onDelete={(selectedPot) => setModal({ type: "delete", pot: selectedPot })}
                                onAddMoney={(selectedPot) => setModal({ type: "add", pot: selectedPot })}
                                onWithdrawMoney={(selectedPot) => setModal({ type: "withdraw", pot: selectedPot })}
                            />
                        ))}
                    </div>
                ) : (
                    <p>No pot found</p>
                )}
            </main>

            <PotFormModal
                isOpen={modal?.type === "create" || modal?.type === "edit"}
                onClose={() => setModal(null)}
                pot={modal?.type === "edit" ? modal.pot : null}
                onSuccess={handlePotSaved}
            />

            <DeleteConfirmModal
                isOpen={modal?.type === "delete"}
                onClose={() => setModal(null)}
                pot={modal?.type === "delete" ? modal.pot : null}
                onSuccess={handlePotDeleted}
            />

            <PotMoneyModal
                isOpen={modal?.type === "add" || modal?.type === "withdraw"}
                onClose={() => setModal(null)}
                pot={modal?.type === "add" || modal?.type === "withdraw" ? modal.pot : null}
                mode={modal?.type === "add" ? "add" : "withdraw"}
                onSuccess={handlePotSaved}
            />
        </>
    )
}

export default PotsPage;