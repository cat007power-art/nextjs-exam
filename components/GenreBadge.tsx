import Link from "next/link";

interface GenreBadgeProps {
    id: number;
    name: string;
}

export default function GenreBadge({
                                       id,
                                       name,
                                   }: GenreBadgeProps) {
    return (
        <Link
            href={`/?genre=${id}`}
            style={{
                display: "inline-block",
                backgroundColor: "#e50914",
                color: "white",
                padding: "8px 14px",
                borderRadius: "20px",
                fontSize: "14px",
                fontWeight: "500",
                textDecoration: "none",
            }}
        >
            {name}
        </Link>
    );
}