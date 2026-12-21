import { siteData } from "../../data/siteData.js";

export default function Footer() {
    return (
        <footer className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 border-top py-4 mt-auto small text-secondary">
            <span>{siteData.footer.copyright}</span>
            <span>
                Built by{" "}
                <a
                    className="fw-semibold text-decoration-none"
                    href={siteData.footer.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                >
                    {siteData.footer.author}
                </a>
            </span>
        </footer>
    );
}
