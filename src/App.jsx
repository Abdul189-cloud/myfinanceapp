import { useState, useEffect } from "react"
import { Routes, Route, Link } from "react-router-dom"
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react'
import { supabase } from "./supabase"
import Dashboard from "./Dashboard"
import Checkout from "./Checkout"
import Analytics from "./Analytics"

function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTransactions() {
      const { data, error } = await supabase
        .from("transactions")
        .select("*")
      if (error) console.error(error)
      else setTransactions(data)
      setLoading(false)
    }
    fetchTransactions()
  }, [])

  const filtered = transactions.filter(t =>
    t.party?.toLowerCase().includes(search.toLowerCase()) ||
    t.id?.toString().includes(search)
  )

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Transactions</h1>
      <input
        placeholder="Search..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: "8px", marginBottom: "1rem", width: "300px", fontSize: "14px" }}
      />
      {loading ? (
        <p>Loading transactions...</p>
      ) : transactions.length === 0 ? (
        <p style={{ color: "#888" }}>No transactions yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Date</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Type</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Party</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Amount</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px", color: "#888", fontSize: "13px" }}>{t.id}</td>
                <td style={{ padding: "10px" }}>{t.date}</td>
                <td style={{ padding: "10px" }}>{t.type}</td>
                <td style={{ padding: "10px" }}>{t.party}</td>
                <td style={{ padding: "10px", color: t.amount > 0 ? "green" : "red" }}>
                  {t.amount > 0 ? "+" : ""}${Math.abs(t.amount).toLocaleString()}
                </td>
                <td style={{ padding: "10px" }}>{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default function App() {
  return (
    <>
      <nav style={{ background: "#1a1a2e", padding: "1rem 2rem", display: "flex", gap: "2rem", alignItems: "center" }}>
        <span style={{ color: "white", fontWeight: "bold", marginRight: "1rem" }}>MyFinanceApp</span>
        <SignedIn>
          <Link to="/" style={{ color: "#aaa", textDecoration: "none" }}>Dashboard</Link>
          <Link to="/transactions" style={{ color: "#aaa", textDecoration: "none" }}>Transactions</Link>
          <Link to="/checkout" style={{ color: "#aaa", textDecoration: "none" }}>Checkout</Link>
          <Link to="/analytics" style={{ color: "#aaa", textDecoration: "none" }}>Analytics</Link>
          <div style={{ marginLeft: "auto" }}><UserButton /></div>
        </SignedIn>
        <SignedOut>
          <div style={{ marginLeft: "auto" }}>
            <SignInButton mode="modal">
              <button style={{ background: "white", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>
                Sign in
              </button>
            </SignInButton>
          </div>
        </SignedOut>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </>
  )
}