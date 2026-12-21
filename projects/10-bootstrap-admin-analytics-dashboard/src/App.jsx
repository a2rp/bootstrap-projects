import { useState } from "react";
import AppRoutes from "./AppRoutes.jsx";
import Footer from "./components/footer/index.jsx";
import Sidebar from "./components/sidebar/index.jsx";
import Topbar from "./components/topbar/index.jsx";
import { dateRanges } from "./data/dashboardData.js";

export default function App() {
    const [range, setRange] = useState(dateRanges[1]);
    const [search, setSearch] = useState("");

    return (
        <div className="container-fluid vh-100 overflow-hidden bg-body-tertiary p-0">
            <div className="row g-0 h-100">
                <Sidebar />
                <div className="col vh-100 overflow-y-auto d-flex flex-column">
                    <Topbar searchValue={search} onSearchChange={setSearch} />
                    <main className="container-fluid px-3 px-xl-4 py-4 flex-grow-1">
                        <div
                            className="alert alert-primary d-flex align-items-center gap-2 py-2 small mb-4"
                            role="note"
                        >
                            <i className="bi bi-info-circle-fill" aria-hidden="true" />
                            <span>
                                Sample dashboard data for demonstration. Metrics do not represent a
                                live business.
                            </span>
                        </div>
                        <AppRoutes
                            range={range}
                            onRangeChange={setRange}
                            search={search}
                            onSearchChange={setSearch}
                        />
                    </main>
                    <div className="container-fluid px-3 px-xl-4">
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    );
}
