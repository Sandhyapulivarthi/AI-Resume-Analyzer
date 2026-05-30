import { useState } from "react";
import axios from "axios";

function Auth({ setIsLoggedIn }) {

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleAuth = async () => {

    try {

      const url = isLogin
        ? "http://127.0.0.1:5000/login"
        : "http://127.0.0.1:5000/signup";

      const payload = isLogin
        ? { email, password }
        : { name, email, password };

      const response = await axios.post(
        url,
        payload
      );

      alert(response.data.message);

      if (response.data.token) {

        localStorage.setItem(
          "token",
          response.data.token
        );

        setIsLoggedIn(true);
      }

    } catch (error) {

      console.log(error);

      alert("Authentication Failed");
    }
  };

  return (

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5"
      }}
    >

      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "15px",
          width: "400px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
        }}
      >

        <h1 style={{ textAlign: "center" }}>
          {isLogin ? "Login" : "Signup"}
        </h1>

        {!isLogin && (

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "20px"
            }}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px"
          }}
        />

        <button
          onClick={handleAuth}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          {isLogin ? "Login" : "Signup"}
        </button>

        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
            cursor: "pointer",
            color: "#2563eb"
          }}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Signup"
            : "Already have an account? Login"}
        </p>

      </div>

    </div>
  );
}

export default Auth;