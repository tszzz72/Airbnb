import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Navigation } from "../components/Navigation/Navigation";
import { Callout } from "../components/Callout/Callout";
import { Card } from "../components/Card/Card";
import "./Home.css";

import heroBanner from "../../my-assets/images/Home Hero Banner.png";
import iconAll from "../../my-assets/icons/Service Icon/Type=All.svg";
import iconHomes from "../../my-assets/icons/Service Icon/Type=Homes.svg";
import iconHotels from "../../my-assets/icons/Service Icon/Type=Hotels.svg";
import iconExperiences from "../../my-assets/icons/Service Icon/Type=Experiences.svg";
import iconServices from "../../my-assets/icons/Service Icon/Type=Services.svg";

const serviceTabs = [
  { label: "All", icon: iconAll },
  { label: "Homes", icon: iconHomes },
  { label: "Hotels", icon: iconHotels },
  { label: "Experience", icon: iconExperiences },
  { label: "Services", icon: iconServices },
];

// High-resolution Unsplash photos for each card (w=1200 for crisp HD)
const cardImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&h=800&fit=crop",
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&h=800&fit=crop",
];

const reservationImage = "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=1200&h=800&fit=crop";

const stayCards = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  title: i < 4 ? "Private room in California" : "Groveland, California",
  subtitle:
    i < 4
      ? "Private Room & Balcony-Connected…"
      : "Yosemite National Park",
  dates: "Oct 23 - 28",
  price: "$289",
  rating: 4.91,
  reviews: 120,
  isSuperhost: i < 4,
  originalPrice: i < 4 ? "339" : undefined,
  savedAmount: i < 4 ? "$120" : undefined,
  bedInfo: i < 4 ? "1 queen bed" : undefined,
  image: cardImages[i],
}));

const inspirationDestinations = [
  { city: "Washington", type: "Apartment rentals" },
  { city: "West Palm Beach", type: "Cottage rentals" },
  { city: "Savannah", type: "Villa rentals" },
  { city: "Manhattan", type: "Vacation rentals" },
  { city: "Kansas City", type: "Apartment rentals" },
  { city: "Destin", type: "House rentals" },
  { city: "Amsterdam", type: "Cabin rentals" },
  { city: "St. Petersburg", type: "Vacation rentals" },
  { city: "Las Vegas", type: "House rentals" },
  { city: "Cartagena", type: "Villa rentals" },
  { city: "Milan", type: "Condo rentals" },
  { city: "Pocono Mountains", type: "Monthly Rentals" },
  { city: "Sacramento", type: "Apartment rentals" },
  { city: "Jersey City", type: "House rentals" },
  { city: "Broken Bow", type: "Cottage rentals" },
  { city: "Osaka", type: "House rentals" },
  { city: "Sarasota", type: "House rentals" },
];

const inspirationTabs = [
  "Popular",
  "Arts & culture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Travel tips & inspiration",
  "Airbnb-friendly apartments",
];

const stayChips = ["Hotels", "Motel", "Guesthouse", "Resort"];

const footerColumns = {
  support: [
    "Help Center",
    "Get help with a safety issue",
    "AirCover",
    "Travel insurance",
    "Anti-discrimination",
    "Disability support",
    "Cancellation options",
    "Report neighborhood concern",
  ],
  hosting: [
    "Airbnb your home",
    "Airbnb your hotel",
    "Airbnb your experience",
    "Airbnb your service",
    "AirCover for Hosts",
    "Earnings Protection",
    "Hosting resources",
    "Community Center",
    "Hosting responsibly",
    "Airbnb-friendly apartments",
    "Join a free hosting class",
    "Find a co-host",
    "Refer a host",
  ],
  airbnb: [
    "2026 Summer Release",
    "Newsroom",
    "Careers",
    "Investors",
    "Gift cards",
    "Airbnb.org emergency stays",
  ],
};

export default function Home() {
  const [selectedServiceTab, setSelectedServiceTab] = useState("All");
  const [selectedStayChip, setSelectedStayChip] = useState("Hotels");
  const [selectedInspirationTab, setSelectedInspirationTab] = useState("Popular");
  const [likedCards, setLikedCards] = useState<Record<number, boolean>>({});
  const [searchExpanded, setSearchExpanded] = useState(false);

  const handleHeartClick = (cardId: number) => {
    setLikedCards((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  // Scroll-triggered search bar expansion with hysteresis
  useEffect(() => {
    let ticking = false;
    const EXPAND_THRESHOLD = 120;
    const COLLAPSE_THRESHOLD = 60;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (scrollY > EXPAND_THRESHOLD) {
            setSearchExpanded(true);
          } else if (scrollY < COLLAPSE_THRESHOLD) {
            setSearchExpanded(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="ds-home">
      {/* Header — Navigation with center search hidden */}
      <Navigation type="main" className="ds-home__nav" />

      {/* Hero Section — 426px height */}
      <section className="ds-home__hero">
        <div className="ds-home__hero-background">
          <img src={heroBanner} alt="" className="ds-home__hero-image" />
        </div>
        <div className="ds-home__hero-content">
          <h1 className="ds-home__hero-title">Start Your Trip with Airbnb</h1>

          {/* Service Tabs — 62x62px white boxes with white text labels below */}
          <div className="ds-home__service-tabs">
            {serviceTabs.map((tab) => {
              const isSelected = selectedServiceTab === tab.label;
              return (
                <button
                  key={tab.label}
                  className={`ds-home__service-item ${isSelected ? "ds-home__service-item--selected" : ""}`}
                  onClick={() => setSelectedServiceTab(tab.label)}
                  type="button"
                >
                  <div className="ds-home__service-icon-box">
                    <div className={`ds-home__service-icon-wrapper ${isSelected ? "ds-home__service-icon-wrapper--selected" : ""}`}>
                      <img src={tab.icon} alt="" className="ds-home__service-icon" />
                    </div>
                  </div>
                  <span className={`ds-home__service-label ${isSelected ? "ds-home__service-label--selected" : ""}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Bar — Expanded Navigation, scroll-triggered */}
        <Navigation type="expanded" className={`ds-home__search-bar ${searchExpanded ? "ds-home__search-bar--expanded" : ""}`} />
      </section>

      {/* Your Reservation — Callout with real photo */}
      <div className="ds-home__container">
        <section className="ds-home__reservation-section">
          <Callout
            variant="cancelation"
            title="Your reservation"
            status="CANCELED"
            stayName="tiny house, tiny farm"
            reservationCode="XMPQKAPZ6D"
            image={reservationImage}
          />
        </section>

        {/* Stay in Seoul */}
        <section className="ds-home__stays">
          <h2 className="ds-home__section-title">Stay in Seoul</h2>
          <div className="ds-home__chips">
            {stayChips.map((chip) => (
              <button
                key={chip}
                className={`ds-home__chip ${selectedStayChip === chip ? "ds-home__chip--active" : ""}`}
                onClick={() => setSelectedStayChip(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
          <div className="ds-home__stays-grid">
            {stayCards.map((stay) => (
              <Link
                key={stay.id}
                to="/listing"
                className="ds-home__card-link"
              >
                {stay.isSuperhost ? (
                  <Card
                    cardType="discount"
                    title={stay.title}
                    subtitle={stay.subtitle}
                    price={stay.price}
                    rating={stay.rating}
                    reviews={stay.reviews}
                    isSuperhost={stay.isSuperhost}
                    originalPrice={stay.originalPrice}
                    savedAmount={stay.savedAmount}
                    bedInfo={stay.bedInfo}
                    image={stay.image}
                    hearted={likedCards[stay.id] || false}
                    onHeartClick={() => handleHeartClick(stay.id)}
                  />
                ) : (
                  <Card
                    cardType="default"
                    title={stay.title}
                    subtitle={stay.subtitle}
                    price={stay.price}
                    rating={stay.rating}
                    reviews={stay.reviews}
                    image={stay.image}
                    hearted={likedCards[stay.id] || false}
                    onHeartClick={() => handleHeartClick(stay.id)}
                  />
                )}
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Inspiration for future getaways — full-bleed #F7F7F7 background */}
      <section className="ds-home__inspiration">
        <div className="ds-home__inspiration-inner">
          <h2 className="ds-home__inspiration-title">Inspiration for future getaways</h2>
          <div className="ds-home__inspiration-tabs">
            {inspirationTabs.map((tab) => (
              <button
                key={tab}
                className={`ds-home__inspiration-tab ${selectedInspirationTab === tab ? "ds-home__inspiration-tab--active" : ""}`}
                onClick={() => setSelectedInspirationTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="ds-home__inspiration-grid">
            {inspirationDestinations.map((dest, i) => (
              <a key={i} href="#" className="ds-home__inspiration-link">
                <span className="ds-home__inspiration-city">{dest.city}</span>
                <span className="ds-home__inspiration-type">{dest.type}</span>
              </a>
            ))}
            <a href="#" className="ds-home__inspiration-link ds-home__inspiration-link--show-more">
              <span className="ds-home__inspiration-city">Show more</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer — full-bleed #F7F7F7 background */}
      <footer className="ds-home__footer">
        <div className="ds-home__footer-inner">
          <div className="ds-home__footer-columns">
            <div className="ds-home__footer-column">
              <h3>Support</h3>
              <ul>
                {footerColumns.support.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
            <div className="ds-home__footer-column">
              <h3>Hosting</h3>
              <ul>
                {footerColumns.hosting.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
            <div className="ds-home__footer-column">
              <h3>Airbnb</h3>
              <ul>
                {footerColumns.airbnb.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="ds-home__footer-bottom">
            <div className="ds-home__footer-bottom-left">
              <span>© 2026 Airbnb, Inc.</span>
              <span className="ds-home__footer-dot">·</span>
              <a href="#">Privacy</a>
              <span className="ds-home__footer-dot">·</span>
              <a href="#">Terms</a>
              <span className="ds-home__footer-dot">·</span>
              <a href="#">Your Privacy Choices</a>
              <svg width="24" height="14" viewBox="0 0 24 14" fill="none" className="ds-home__footer-privacy-icon">
                <rect width="24" height="14" rx="7" fill="#004CC4" />
                <circle cx="17" cy="7" r="5" fill="white" />
              </svg>
            </div>
            <div className="ds-home__footer-bottom-right">
              <button className="ds-home__footer-lang-btn">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1C4.136 1 1 4.136 1 8C1 11.864 4.136 15 8 15C11.864 15 15 11.864 15 8C15 4.136 11.864 1 8 1ZM13.5 8C13.5 8.5 13.4 8.9 13.2 9.3L10.5 9.3C10.5 8.8 10.5 8.4 10.5 8C10.5 7.6 10.5 7.2 10.5 6.7L13.2 6.7C13.4 7.1 13.5 7.5 13.5 8ZM8 13.5C7.5 13.5 7.1 13.4 6.7 13.2L6.7 10.5C7.2 10.5 7.6 10.5 8 10.5C8.4 10.5 8.8 10.5 9.3 10.5L9.3 13.2C8.9 13.4 8.5 13.5 8 13.5ZM2.5 8C2.5 7.5 2.6 7.1 2.8 6.7L5.5 6.7C5.5 7.2 5.5 7.6 5.5 8C5.5 8.4 5.5 8.8 5.5 9.3L2.8 9.3C2.6 8.9 2.5 8.5 2.5 8ZM8 2.5C8.5 2.5 8.9 2.6 9.3 2.8L9.3 5.5C8.8 5.5 8.4 5.5 8 5.5C7.6 5.5 7.2 5.5 6.7 5.5L6.7 2.8C7.1 2.6 7.5 2.5 8 2.5Z" fill="currentColor" />
                </svg>
                English (US)
              </button>
              <span className="ds-home__footer-currency">₩ KRW</span>
              <div className="ds-home__footer-social">
                <a href="#" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M9.5 3H11V0.5C10.74 0.46 9.88 0.38 8.88 0.38C6.79 0.38 5.36 1.65 5.36 3.98V6H3.14V8.5H5.36V15.62H7.85V8.5H9.96L10.29 6H7.85V4.22C7.85 3.5 8.03 2.98 9.12 2.98L9.5 3Z" />
                  </svg>
                </a>
                <a href="#" aria-label="X">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M12.6 1H14.8L9.7 6.8L15.7 15H11L7.3 10L3 15H0.8L6.3 8.7L0.6 1H5.4L8.7 5.5L12.6 1ZM11.8 13.6H13.1L4.7 2.3H3.3L11.8 13.6Z" />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="12" height="12" rx="3" />
                    <circle cx="8" cy="8" r="3" />
                    <circle cx="12" cy="4" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
