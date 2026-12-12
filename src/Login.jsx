
import { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAuth = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!email.trim() || !password) {
            setMessage("Please fill in all required fields.");
            return;
        }

        if (isSignup && !name.trim()) {
            setMessage("Please enter your name.");
            return;
        }

        const endpoint = isSignup ? "register" : "login";

        try {
            setLoading(true);

            const response = await fetch(
                `http://localhost:5000/api/auth/${endpoint}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name.trim(),
                        email: email.trim(),
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Authentication failed.");
                return;
            }

            localStorage.setItem("moodifyLoggedIn", "true");
            localStorage.setItem(
                "moodifyUser",
                JSON.stringify(data.user)
            );

            onLogin(data.user);

        } catch (error) {
            console.error("Authentication error:", error);
            setMessage("Cannot connect to server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleGuestLogin = () => {
        localStorage.setItem("moodifyLoggedIn", "true");
        localStorage.removeItem("moodifyUser");
        onLogin(null);
    };

    return (
        <div className="login-container">
            <div className="login-left">
                <h1>MOODIFY</h1>
                <h2>Music For Your Mood.</h2>
                <p>
                    Discover music that matches your mood.
                    Your personal music experience starts here.
                </p>
            </div>

            <div className="login-right">
                <div className="login-box">
                    <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
                    <p>
                        {isSignup
                            ? "Join MOODIFY and discover your music."
                            : "Login to continue your music journey."}
                    </p>

                    <form onSubmit={handleAuth}>
                        {isSignup && (
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        )}

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        {message && (
                            <p role="alert" style={{ color: "#ff7777" }}>
                                {message}
                            </p>
                        )}

                        <button type="submit" disabled={loading}>
                            {loading
                                ? "Please wait..."
                                : isSignup
                                    ? "Sign Up"
                                    : "Login"}
                        </button>
                    </form>

                    <p>
                        {isSignup
                            ? "Already have an account?"
                            : "Don't have an account?"}
                        {" "}
                        <span
                            onClick={() => {
                                setIsSignup(!isSignup);
                                setMessage("");
                            }}
                            style={{ cursor: "pointer" }}
                        >
                            {isSignup ? "Login" : "Sign Up"}
                        </span>
                    </p>

                    {!isSignup && (
                        <button
                            type="button"
                            onClick={handleGuestLogin}
                        >
                            Continue as Guest
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Login;
