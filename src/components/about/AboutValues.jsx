const values = [
  {
    number: "01",
    title: "Quality",
    description:
      "We believe quality is the foundation of lasting customer relationships.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Trust",
    description:
      "We value the confidence our customers place in our brand.",
    icon: "♡",
  },
  {
    number: "03",
    title: "Tradition",
    description:
      "We respect the culinary traditions that make ghee an important part of Indian culture.",
    icon: "❖",
  },
  {
    number: "04",
    title: "Commitment",
    description:
      "We strive to provide a positive experience to every customer and business partner.",
    icon: "✓",
  },
];

function AboutValues() {
  return (
    <section className="about-values section-padding">
      <div className="about-section-heading">
        <p className="about-eyebrow">WHAT WE BELIEVE IN</p>

        <h2>
          Our Core <span>Values</span>
        </h2>

        <p>
          The principles that guide our journey and shape our
          relationship with every customer.
        </p>
      </div>

      <div className="about-values-grid">
        {values.map((value) => (
          <div className="about-value-card" key={value.number}>
            <div className="about-value-top">
              <span className="about-value-icon">{value.icon}</span>
              <span className="about-value-number">
                {value.number}
              </span>
            </div>

            <h3>{value.title}</h3>

            <p>{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AboutValues;