
import "../styles/WhyChoosePMV.css";

const features = [
  {
    number: "01",
    title: "A Legacy Since 1916",
    description:
      "A name inspired by generations of tradition and a journey that continues to bring ghee to homes.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Made for Every Kitchen",
    description:
      "From everyday meals to festive recipes, ghee remains a timeless part of Indian cooking.",
    icon: "❋",
  },
  {
    number: "03",
    title: "A Ghee for Every Taste",
    description:
      "Explore Bilona, Buffalo and Cow Ghee, each bringing its own character to your kitchen.",
    icon: "◈",
  },
  {
    number: "04",
    title: "Rooted in Tradition",
    description:
      "Inspired by the familiar flavours, recipes and food traditions that connect generations.",
    icon: "✧",
  },
];

function WhyChoosePMV() {
  return (
    <section className="why-pmv-section">
      <div className="why-pmv-container">

        {/* HEADER */}
        <div className="why-pmv-header">
          <span className="why-pmv-eyebrow">
            THE PMV DIFFERENCE
          </span>

          <h2>
            More Than Ghee,
            <span>A Tradition.</span>
          </h2>

          <p>
            The little things that make ghee a part of
            everyday life, family traditions and memories.
          </p>
        </div>

        {/* FEATURES */}
        <div className="why-pmv-grid">
          {features.map((feature) => (
            <article
              className="why-pmv-card"
              key={feature.number}
            >
              <div className="why-pmv-card-top">
                <span className="why-pmv-number">
                  {feature.number}
                </span>

                <span className="why-pmv-icon">
                  {feature.icon}
                </span>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="why-pmv-line"></div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChoosePMV;
