import { useClipboard } from "../../hooks/useClipboard.js";

export default function CodeExample({ code, language = "html" }) {
    const { copied, copy } = useClipboard();
    return (
        <div className="rounded-3 overflow-hidden border bg-dark text-light">
            <div className="px-3 py-2 border-bottom border-secondary d-flex align-items-center justify-content-between small text-white-50">
                <span>{language.toUpperCase()}</span>
                <button
                    className="btn btn-sm btn-outline-light"
                    type="button"
                    onClick={() => copy(code)}
                >
                    <i
                        className={`bi ${copied ? "bi-check2" : "bi-copy"} me-1`}
                        aria-hidden="true"
                    />
                    {copied ? "Copied" : "Copy code"}
                </button>
            </div>
            <pre className="m-0 p-3 overflow-auto">
                <code>{code}</code>
            </pre>
            <span className="visually-hidden" role="status">
                {copied ? "Code copied to clipboard" : ""}
            </span>
        </div>
    );
}
