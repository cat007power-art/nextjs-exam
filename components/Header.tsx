import Link from "next/link";
import UserInfo from "./UserInfo";

export default function Header() {
    return (
        <header
            style={{
                backgroundColor: "#111827",
                padding: "20px 30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                flexWrap: "wrap",
                borderBottom: "3px solid #e50914",
            }}
        >
            <Link
                href="/"
                style={{
                    color: "#e50914",
                    fontSize: "26px",
                    fontWeight: "bold",
                    textDecoration: "none",
                }}
            >
                🎬 Movies App
            </Link>

            <nav aria-label="Головна навігація">
                <Link
                    href="/"
                    style={{
                        color: "white",
                        textDecoration: "none",
                        fontSize: "16px",
                        fontWeight: "500",
                    }}
                >
                    Головна
                </Link>
            </nav>

            <UserInfo />
        </header>
    );
}