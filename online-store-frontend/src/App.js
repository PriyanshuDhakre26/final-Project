import React, { useState, useEffect } from 'react';

function NavBar({ setSection }) {
  return (
    <nav className="navbar">
      <button onClick={() => setSection('login')}>Login</button>
      <button onClick={() => setSection('customer')}>Customer</button>
      <button onClick={() => setSection('product')}>Product</button>
      <button onClick={() => setSection('payment')}>Payment</button>
    </nav>
  );
}

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Loading...');

    try {
      const res = await fetch('http://localhost:7071/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message || 'Login successful');
      } else {
        setMessage(data.error || 'Login failed');
      }
    } catch (error) {
      setMessage('Error connecting to server');
    }
  };

  return (
    <div className="section">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Username:
          <input
            type="text"
            className="inputField"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Password:
          <input
            type="password"
            className="inputField"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <br />
        <button type="submit" className="btn">Login</button>
      </form>
      <p>{message}</p>
    </div>
  );
}

function Customer() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await fetch('http://localhost:7071/api/customers');
        if (res.ok) {
          const data = await res.json();
          setCustomers(data);
          setError('');
        } else {
          setError('Failed to load customers');
        }
      } catch (err) {
        setError('Error connecting to server');
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  return (
    <div className="section">
      <h2>Customer Info</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        <ul>
          {customers.map((customer) => (
            <li key={customer.id}>
              {customer.name} ({customer.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Product({ addToCart }) {
  const products = [
    { id: 1, name: "Product A" },
    { id: 2, name: "Product B" },
    { id: 3, name: "Product C" }
  ];

  return (
    <div className="section">
      <h2>Product List</h2>
      <ul className="productList">
        {products.map(product => (
          <li key={product.id} className="productItem">
            {product.name}
            <button onClick={() => addToCart(product)} className="btn btnAdd">Add to cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Payment() {
  return (
    <div className="section">
      <h2>Payment</h2>
      <form>
        <label>
          Card Number:
          <input type="text" className="inputField" />
        </label>
        <br />
        <label>
          Expiry Date:
          <input type="text" className="inputField" />
        </label>
        <br />
        <label>
          CVV:
          <input type="password" className="inputField" />
        </label>
        <br />
        <button type="submit" className="btn">Pay Now</button>
      </form>
    </div>
  );
}

export default function App() {
  const [section, setSection] = useState('login');
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <div className="app">
      <h1>Online Store</h1>
      <NavBar setSection={setSection} />
      {section === 'login' && <Login />}
      {section === 'customer' && <Customer />}
      {section === 'product' && <Product addToCart={addToCart} />}
      {section === 'payment' && <Payment />}
      <div className="cart">
        <h3>Cart</h3>
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>{item.name}</li>
          ))}
        </ul>
      </div>

      <style>{`
        .app {
          font-family: Arial, sans-serif;
          max-width: 700px;
          margin: 20px auto;
          padding: 10px 20px;
          border: 2px solid #4a90e2;
          border-radius: 8px;
          background-color: #f0f8ff;
        }
        h1 {
          text-align: center;
          color: #2c3e50;
        }
        .navbar {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin-bottom: 20px;
        }
        .navbar button {
          background-color: #4a90e2;
          border: none;
          padding: 10px 18px;
          color: white;
          font-weight: bold;
          border-radius: 4px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        .navbar button:hover {
          background-color: #357abd;
        }
        .section {
          background: white;
          border-radius: 6px;
          padding: 15px 20px;
          box-shadow: 0 0 8px rgba(0,0,0,0.1);
          margin-bottom: 20px;
        }
        .inputField {
          width: 100%;
          padding: 8px 12px;
          margin-top: 5px;
          margin-bottom: 12px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 14px;
        }
        .btn {
          background-color: #4a90e2;
          color: white;
          padding: 8px 16px;
          border: none;
          border-radius: 4px;
          font-weight: bold;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-top: 5px;
        }
        .btn:hover {
          background-color: #357abd;
        }
        .productList {
          list-style: none;
          padding: 0;
        }
        .productItem {
          padding: 8px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #ddd;
        }
        .btnAdd {
          background-color: #27ae60;
        }
        .btnAdd:hover {
          background-color: #1e874b;
        }
        .cart {
          background: white;
          border-radius: 6px;
          padding: 15px 20px;
          box-shadow: 0 0 8px rgba(0,0,0,0.1);
        }
        ul {
          padding-left: 18px;
        }
      `}</style>
    </div>
  );
}
