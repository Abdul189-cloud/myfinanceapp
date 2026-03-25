export default function Dashboard() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to MyFinanceApp</h1>
      <p style={{ color: "#888" }}>Your financial dashboard is ready.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginTop: "2rem" }}>
        <div style={{ background: "#f5f5f5", padding: "1.5rem", borderRadius: "8px" }}>
          <p style={{ color: "#888", margin: 0 }}>Total balance</p>
          <h2 style={{ margin: "0.5rem 0" }}>$24,500</h2>
        </div>
        <div style={{ background: "#f5f5f5", padding: "1.5rem", borderRadius: "8px" }}>
          <p style={{ color: "#888", margin: 0 }}>Total transactions</p>
          <h2 style={{ margin: "0.5rem 0" }}>5</h2>
        </div>
        <div style={{ background: "#f5f5f5", padding: "1.5rem", borderRadius: "8px" }}>
          <p style={{ color: "#888", margin: 0 }}>This month</p>
          <h2 style={{ margin: "0.5rem 0" }}>$3,200</h2>
        </div>
      </div>
    </div>
  )
}