import { useState } from "react";
import Transactions from "../components/transactions/index.jsx";

export default function TransactionsPage() {
    const [search, setSearch] = useState("");

    return (
        <>
            <header className="mb-4">
                <div className="small text-secondary mb-2">SALES ACTIVITY</div>
                <h1 className="h2 fw-bold mb-2">Transactions</h1>
                <p className="text-secondary mb-0">Search, filter, and review the latest sample customer payments.</p>
            </header>
            <Transactions search={search} onSearchChange={setSearch} />
        </>
    );
}
