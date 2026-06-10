function Stats() {
  const stats = [
    { number: "10K+", label: "Happy Clients" },
    { number: "98%", label: "Success Rate" },
    { number: "50+", label: "Countries" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <section className="stats">
      {stats.map((stat, index) => (
        <div className="stat-card" key={index}>
          <h2>{stat.number}</h2>
          <p>{stat.label}</p>
        </div>
      ))}
    </section>
  );
}

export default Stats;