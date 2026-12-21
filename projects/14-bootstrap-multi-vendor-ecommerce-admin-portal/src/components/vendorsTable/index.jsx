import { vendorStatuses } from "../../data/vendorsData.js";

const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});
const statusTone = { Approved: "success", "Pending review": "warning", Paused: "secondary" };

export default function VendorsTable({ vendors, onStatusChange }) {
    return (
        <div className="table-responsive">
            <table className="table table-hover mb-0">
                <thead>
                    <tr>
                        <th scope="col" className="ps-3 ps-xl-4">
                            Vendor
                        </th>
                        <th scope="col">Category</th>
                        <th scope="col" className="d-none d-lg-table-cell">
                            Location
                        </th>
                        <th scope="col">Products</th>
                        <th scope="col">Sales</th>
                        <th scope="col">Status</th>
                        <th scope="col" className="pe-3 pe-xl-4">
                            Manage status
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {vendors.map((vendor) => (
                        <tr key={vendor.id}>
                            <td className="ps-3 ps-xl-4">
                                <div className="d-flex align-items-center gap-3">
                                    <span
                                        className={`rounded-circle d-inline-flex align-items-center justify-content-center bg-${vendor.color}-subtle text-${vendor.color}-emphasis fw-bold small`}
                                        style={{ width: 42, height: 42 }}
                                    >
                                        {vendor.initials}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="d-block fw-semibold text-nowrap">
                                            {vendor.name}
                                        </span>
                                        <span className="d-block small text-body-secondary">
                                            {vendor.email}
                                        </span>
                                    </span>
                                </div>
                            </td>
                            <td className="text-nowrap">{vendor.category}</td>
                            <td className="d-none d-lg-table-cell text-body-secondary">
                                {vendor.location}
                            </td>
                            <td>{vendor.products}</td>
                            <td className="fw-semibold text-nowrap">
                                {currency.format(vendor.revenue)}
                            </td>
                            <td>
                                <span
                                    className={`status-pill bg-${statusTone[vendor.status]}-subtle text-${statusTone[vendor.status]}-emphasis`}
                                >
                                    <i
                                        className="bi bi-circle-fill"
                                        style={{ fontSize: "0.4rem" }}
                                        aria-hidden="true"
                                    />
                                    {vendor.status}
                                </span>
                            </td>
                            <td className="pe-3 pe-xl-4">
                                <label
                                    className="visually-hidden"
                                    htmlFor={`vendor-status-${vendor.id}`}
                                >
                                    Set status for {vendor.name}
                                </label>
                                <select
                                    id={`vendor-status-${vendor.id}`}
                                    className="form-select form-select-sm"
                                    style={{ minWidth: 140 }}
                                    value={vendor.status}
                                    onChange={(event) =>
                                        onStatusChange(vendor.id, event.target.value)
                                    }
                                >
                                    {vendorStatuses.map((status) => (
                                        <option key={status}>{status}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
