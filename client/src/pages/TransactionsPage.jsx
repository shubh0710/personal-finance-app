import { useState, useEffect } from "react";
import { fetchTransactions } from "../services/api.js";

function TransactionsPage() {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Transactions");
    const [sort, setSort] = useState("latest");
    const [transactions, setTransactions] = useState([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 10;

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadData() {
            try {
                setLoading(true);
                setError(null);

                const result = await fetchTransactions({ search, category, sort, page, limit });
                setTransactions(result.data);
                setTotalPages(result.totalPages);
            } catch (err) {
                setError("Something went wrong with API fetch");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [search, category, sort, page, limit]);

    return (
        <>
            <header>
                <h1>Transactions</h1>
            </header>

            <main>
                <div>
                    <input type="text"
                        placeholder="Search transaction"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }} />

                    <div>
                        <label htmlFor="sortBy">Sort by</label>
                        <select name="sortBy"
                            id="sortBy"
                            value={sort}
                            onChange={(e) => {
                                setSort(e.target.value);
                                setPage(1);
                            }}>
                            <option value="latest">Latest</option>
                            <option value="oldest">Oldest</option>
                            <option value="a-to-z">A to Z</option>
                            <option value="z-to-a">Z to A</option>
                            <option value="highest">Highest</option>
                            <option value="lowest">Lowest</option>
                        </select>

                        <label htmlFor="category">Category</label>
                        <select name="category"
                            id="category"
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value);
                                setPage(1);
                            }}>
                            <option value="All Transactions">All Transactions</option>
                            <option value="Entertainment">Entertainment</option>
                            <option value="Bills">Bills</option>
                            <option value="Groceries">Groceries</option>
                            <option value="Dining Out">Dining Out</option>
                            <option value="Transportation">Transportation</option>
                            <option value="Personal Care">Personal Care</option>
                            <option value="Education">Education</option>
                            <option value="Lifestyle">Lifestyle</option>
                            <option value="Shopping">Shopping</option>
                            <option value="General">General</option>
                        </select>
                    </div>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Recipient/Sender</th>
                            <th>Category</th>
                            <th>Transaction Date</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={4}>Loading transactions...</td>
                            </tr>
                        ) : error ? (
                            <tr>
                                <td colSpan={4}>{error}</td>
                            </tr>
                        ) : transactions?.length > 0 ? (
                            transactions.map((transaction) => (
                                <tr key={transaction._id}>
                                    <td>{transaction.name}</td>
                                    <td>{transaction.category}</td>
                                    <td>{new Date(transaction.date).toLocaleDateString('en-GB', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric'
                                    })}</td>
                                    <td>{transaction.amount < 0 ? '-$' : '+$'}{Math.abs(transaction.amount).toFixed(2)}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4}>No transactions found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <div>
                    <button onClick={() => setPage((currPage) => Math.max(currPage - 1, 1))} disabled={page === 1}>Prev</button>
                    <span>Page {page} of {totalPages}</span>
                    <button onClick={() => setPage((currPage) => Math.min(currPage + 1, totalPages))} disabled={page === totalPages}>Next</button>
                </div>
            </main>
        </>
    );
}

export default TransactionsPage;