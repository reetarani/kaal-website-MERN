import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "40px",
            }}
        >
            <h1
                style={{
                    fontSize: "80px",
                    margin: 0,
                    color: "#172033",
                }}
            >
                404
            </h1>

            <h2>Page Not Found</h2>

            <p>
                The page you are looking for does not exist.
            </p>

            <Link
                to="/"
                style={{
                    marginTop: "20px",
                    padding: "12px 24px",
                    background: "#172033",
                    color: "#fff",
                    borderRadius: "30px",
                    textDecoration: "none",
                }}
            >
                Back to Home
            </Link>
        </div>
    );
}

export default NotFound;