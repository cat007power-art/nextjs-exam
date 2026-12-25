export default function UserInfo() {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
            }}
        >
            <div
                style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    backgroundColor: "#e50914",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "18px",
                }}
            >
                U
            </div>

            <span
                style={{
                    color: "white",
                    fontSize: "15px",
                    fontWeight: "500",
                }}
            >
                User
            </span>
        </div>
    );
}