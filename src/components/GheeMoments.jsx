import "../styles/GheeMoments.css";

import gheeRoti from "../assets/images/ghee-roti.jpg";
import gheeSweets from "../assets/images/ghee-sweets.jpg";
import gheeCooking from "../assets/images/ghee-cooking.jpg";

const moments = [
  {
    image: gheeRoti,
    title: "A Simple Touch of Goodness",
    subtitle: "EVERYDAY MEALS",
    description:
      "A spoonful of ghee over warm rotis can make an everyday meal feel a little more special.",
  },
  {
    image: gheeSweets,
    title: "Made for Sweet Traditions",
    subtitle: "FESTIVE MOMENTS",
    description:
      "From ladoos to halwa, ghee has a special place in the sweets and celebrations we cherish.",
  },
  {
    image: gheeCooking,
    title: "The Heart of Indian Cooking",
    subtitle: "IN YOUR KITCHEN",
    description:
      "Bring richness and flavour to traditional recipes and the everyday cooking you love.",
  },
];

function GheeMoments() {
  return (
    <section className="ghee-moments-section">
      <div className="ghee-moments-container">
        <div className="ghee-moments-header">
          <span className="ghee-moments-eyebrow">
            A TASTE OF TRADITION
          </span>

          <h2>
            The Art of
            <span>Enjoying Ghee.</span>
          </h2>

          <p>
            From everyday meals to festive celebrations,
            ghee brings a little tradition to every moment.
          </p>
        </div>

        <div className="ghee-moments-grid">
          {moments.map((moment, index) => (
            <article
              className={`ghee-moment-card ghee-moment-${index + 1}`}
              key={moment.title}
            >
              <div className="ghee-moment-image">
                <img
                  src={moment.image}
                  alt={moment.title}
                  loading="lazy"
                />

                <span className="ghee-moment-number">
                  0{index + 1}
                </span>
              </div>

              <div className="ghee-moment-content">
                <span className="ghee-moment-subtitle">
                  {moment.subtitle}
                </span>

                <h3>{moment.title}</h3>

                <p>{moment.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GheeMoments;