function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Designer",
      text: "Absolutely incredible experience. The quality exceeded all expectations."
    },
    {
      name: "Michael Chen",
      role: "Startup Founder",
      text: "One of the most polished digital experiences I've ever seen."
    },
    {
      name: "Emma Wilson",
      role: "Marketing Lead",
      text: "Beautiful design, flawless execution, and amazing attention to detail."
    }
  ];

  return (
    <section className="testimonials">
      <h2>What People Say</h2>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p>"{item.text}"</p>

            <div className="testimonial-user">
              <h4>{item.name}</h4>
              <span>{item.role}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;