import storytellingPost from "../assets/storytelling-post.svg";
import campaignTeaser from "../assets/campaign-teaser.svg";
import productReveal from "../assets/product-reveal.svg";
import moodboardLayout from "../assets/moodboard-layout.svg";
import engagementGraphic from "../assets/engagement-graphic.svg";
import promotionalCarousel from "../assets/promotional-carousel.svg";

export default function ProjectPage({ page, onBack }) {
  const pages = {
    social: {
      title: "Social Media Design",
      badge: "Vol-01",
      description:
        "A bold social media campaign collection built for high-impact storytelling and premium visual engagement.",
      cards: [
        "Storytelling Post",
        "Campaign Teaser",
        "Product Reveal",
        "Moodboard Layout",
        "Engagement Graphic",
        "Promotional Carousel",
      ],
    },
    fashion: {
      title: "Fashion Poster Design",
      badge: "Vol-02",
      description:
        "Stylish poster compositions for fashion campaigns, runway announcements, and editorial showcases.",
      cards: [
        "Runway Poster",
        "Lookbook Cover",
        "Event Invite",
        "Editorial Spread",
        "Brand Announcement",
        "Visual Moodboard",
      ],
    },
    product: {
      title: "Product Ads Design",
      badge: "Vol-03",
      description:
        "High-contrast product advertisements with modern composition, dramatic lighting, and strong brand voice.",
      cards: [
        "Hero Ad",
        "Feature Graphic",
        "Launch Poster",
        "Lifestyle Visual",
        "Product Collage",
        "Offer Creative",
      ],
    },
    sports: {
      title: "Sports Poster Design",
      badge: "Vol-04",
      description:
        "Dynamic sports posters created to drive energy, movement, and premium brand perception.",
      cards: [
        "Event Poster",
        "Team Showcase",
        "Match Promo",
        "Athlete Spotlight",
        "Championship Graphic",
        "Action Montage",
      ],
    },
    instagram: {
      title: "Instagram Carousel Design",
      badge: "Vol-05",
      description:
        "Carousel concepts designed to captivate users through layered storytelling and polished visual flow.",
      cards: [
        "Carousel Cover",
        "Slide Sequence",
        "Product Story",
        "Quote Frame",
        "Feature Reveal",
        "Call-to-Action",
      ],
    },
    course: {
      title: "Course Promotion Poster",
      badge: "Vol-06",
      description:
        "High-impact course promotion creatives crafted to communicate value and encourage conversions.",
      cards: [
        "Course Launch",
        "Instructor Profile",
        "Key Benefits",
        "Visual Timeline",
        "Student Testimonial",
        "Enrollment CTA",
      ],
    },
  };

  const data = pages[page];

  const cardImages = {
    "Storytelling Post": storytellingPost,
    "Campaign Teaser": campaignTeaser,
    "Product Reveal": productReveal,
    "Moodboard Layout": moodboardLayout,
    "Engagement Graphic": engagementGraphic,
    "Promotional Carousel": promotionalCarousel,
  };

  if (!data) {
    return null;
  }

  return (
    <section className="min-h-screen bg-[#070707] text-white py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm uppercase tracking-[0.35em] text-zinc-300 transition hover:border-lime-400 hover:text-white"
        >
          Back to Portfolio
        </button>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.35em] text-lime-400">{data.badge}</p>
              <h1 className="text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
                {data.title}
              </h1>
              <p className="max-w-3xl text-base leading-8 text-zinc-300 sm:text-lg">
                {data.description}
              </p>
            </div>
            <div className="rounded-full border border-lime-400/30 bg-lime-400/10 px-5 py-2 text-sm uppercase tracking-[0.35em] text-lime-300">
              {data.cards.length} pieces
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {data.cards.map((card) => (
              <div
                key={card}
                className="rounded-[1.75rem] border border-white/10 bg-[#0c0c0c] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:border-lime-400/50"
              >
                <div className="overflow-hidden rounded-[1.5rem] bg-white/5 shadow-inner shadow-black/20">
                  <img
                    src={cardImages[card] || storytellingPost}
                    alt={card}
                    className="h-52 w-full object-cover"
                  />
                </div>
                <div className="mt-5">
                  <p className="text-lg font-semibold text-white">{card}</p>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    A premium concept block for the {card.toLowerCase()} visual direction.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
