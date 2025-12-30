import companies from "../data/companies";

export default function Companies() {
  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h1>Firmy</h1>
      <div style={{ display: "grid", gap: 16 }}>
        {companies.map((c) => (
          <div key={c.id} style={{ border: "1px solid #ddd", padding: 16, borderRadius: 10 }}>
            <div style={{ fontWeight: 700 }}>{c.name}</div>
            <div style={{ opacity: 0.8 }}>{c.city}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
