import React, { useState, useEffect } from "react";

// ==================== BASE CONFIG (LOCAL BACKEND) ====================
// Local Azure Functions URL
// ==================== BASE CONFIG (DEPLOYED BACKEND) ====================

const BASE_URL = "https://serverless-functions-gdf3cxebbueqhpeb.centralus-01.azurewebsites.net";

export const AUTH_URL = `${BASE_URL}/api/authService`;
export const CUSTOMER_URL = `${BASE_URL}/api/customerService`;
export const PRODUCT_URL = `${BASE_URL}/api/productService`;
export const PAYMENT_URL = `${BASE_URL}/api/paymentService`;



// ==================== NAVIGATION BAR ====================
function NavBar({ setSection }) {
  return (
    <nav className="navbar">
      <button onClick={() => setSection("login")}>Login</button>
      <button onClick={() => setSection("customer")}>Customer</button>
      <button onClick={() => setSection("product")}>Product</button>
      <button onClick={() => setSection("payment")}>Payment</button>
    </nav>
  );
}

// ==================== LOGIN COMPONENT ====================
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Authenticating...");

    try {
      const res = await fetch(AUTH_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      setMessage(res.ok ? data.message : data.error || "Login failed");
    } catch (err) {
      console.error(err);
      setMessage("⚠️ Error connecting to server");
    }
  };

  return (
    <div className="section">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          className="inputField"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="inputField"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn">
          Login
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
}

// ==================== CUSTOMERS COMPONENT ====================
function Customer() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const res = await fetch(CUSTOMER_URL);
        const data = await res.json();
        setCustomers(data);
      } catch {
        setError("⚠️ Error loading customers");
      }
      setLoading(false);
    };

    loadCustomers();
  }, []);

  return (
    <div className="section">
      <h2>Customers</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {customers.map((c, i) => (
          <li key={i}>
            {c.name} — {c.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ==================== PRODUCT COMPONENT ====================
function Product({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch(PRODUCT_URL);
        const data = await res.json();
        setProducts(data);
      } catch {
        setError("⚠️ Error loading products");
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="section">
      <h2>Products</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} — ₹{p.price}
            <button className="btnAdd" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ==================== PAYMENT COMPONENT ====================
function Payment() {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("");
  const [userId, setUserId] = useState("");
  const [result, setResult] = useState("");

  const handlePay = async (e) => {
    e.preventDefault();
    setResult("Processing...");

    try {
      const res = await fetch(PAYMENT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, method, userId }),
      });

      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch {
      setResult("⚠️ Payment failed");
    }
  };

  return (
    <div className="section">
      <h2>Payment</h2>

      <form onSubmit={handlePay}>
        <input
          className="inputField"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          className="inputField"
          placeholder="Method"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        />

        <input
          className="inputField"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <button className="btn">Pay</button>
      </form>

      <pre>{result}</pre>
    </div>
  );
}

// ==================== MAIN APP ====================
export default function App() {
  const [section, setSection] = useState("login");
  const [cart, setCart] = useState([]);

  return (
    <div className="app">
      <h1>Online Store</h1>

      <NavBar setSection={setSection} />

      {section === "login" && <Login />}
      {section === "customer" && <Customer />}
      {section === "product" && (
        <Product addToCart={(p) => setCart([...cart, p])} />
      )}
      {section === "payment" && <Payment />}

      <div className="section">
        <h3>Cart</h3>
        <ul>
          {cart.map((item, i) => (
            <li key={i}>{item.name}</li>
          ))}
        </ul>
      </div>

      {/* STYLES */}
      <style>{`
        .app {
          font-family: Arial;
          max-width: 750px;
          margin: 20px auto;
          background: #eef7ff;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 0 12px #ccc;
        }
        .navbar {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 20px;
        }
        .navbar button,
        .btn {
          background: #0078d4;
          color: white;
          border: none;
          padding: 10px 14px;
          border-radius: 6px;
          cursor: pointer;
        }
        .navbar button:hover,
        .btn:hover {
          background: #005fa3;
        }
        .section {
          background: white;
          padding: 15px;
          margin: 15px 0;
          border-radius: 8px;
          box-shadow: 0 0 6px rgba(0,0,0,0.1);
        }
        .inputField {
          width: 100%;
          padding: 10px;
          margin: 6px 0;
          border: 1px solid #ccc;
          border-radius: 6px;
        }
        .btnAdd {
          background: #28a745;
          color: white;
          padding: 6px 10px;
          margin-left: 10px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
        .btnAdd:hover {
          background: #1e7e34;
        }
      `}</style>
    </div>
  );
}
