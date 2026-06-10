function Features() {
  const features = [
    {
      icon: "🚀",
      title: "Innovation",
      text: "Building future-ready digital experiences."
    },
    {
      icon: "✨",
      title: "Creativity",
      text: "Designs that capture attention instantly."
    },
    {
      icon: "💎",
      title: "Premium",
      text: "Elegant solutions crafted to perfection."
    }
  ];

  return (
    <section className="features">
      <h2>Designed To Impress</h2>

      <div className="feature-grid">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;