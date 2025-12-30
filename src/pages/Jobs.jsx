import jobs from "../data/jobs";

export default function Jobs() {
  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <h1>Nabídky práce</h1>
      <div style={{ display: "grid", gap: 16 }}>
        {jobs.map((j) => (
          <div key={j.id} style={{ border: "1px solid #ddd", padding: 16, borderRadius: 10 }}>
            <div style={{ fontWeight: 700 }}>{j.title}</div>
            <div style={{ opacity: 0.8 }}>{j.company} • {j.location}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
