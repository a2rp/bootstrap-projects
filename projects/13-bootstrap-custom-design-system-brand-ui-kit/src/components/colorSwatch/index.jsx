import { useClipboard } from "../../hooks/useClipboard.js";

export default function ColorSwatch({ name, token, value }) {
    const { copied, copy } = useClipboard();
    return (
        <article className="card h-100 border-0 shadow-sm overflow-hidden">
            <div
                className="ratio ratio-16x9 border-bottom"
                style={{ backgroundColor: `var(${token}, ${value})` }}
                aria-label={`${name} color preview`}
            />
            <div className="card-body">
                <div className="d-flex justify-content-between gap-2 align-items-start">
                    <div>
                        <h3 className="h6 mb-1">{name}</h3>
                        <code className="small text-body-secondary">{token}</code>
                    </div>
                    <button
                        className="btn btn-sm btn-outline-secondary"
                        type="button"
                        onClick={() => copy(value)}
                        aria-label={`Copy ${name} color value`}
                    >
                        <i
                            className={`bi ${copied ? "bi-check2" : "bi-copy"}`}
                            aria-hidden="true"
                        />
                    </button>
                </div>
                <div className="mt-3 small font-monospace">{value}</div>
            </div>
        </article>
    );
}
