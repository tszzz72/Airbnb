import { useState } from "react";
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

  const handleHeartClick = (cardId: number) => {
    setLikedCards((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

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

        {/* Search Bar — Expanded Navigation, fixed position in hero */}
        <Navigation type="expanded" className="ds-home__search-bar" />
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
              <svg width="26" height="12" viewBox="0 0 26 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="ds-home__footer-privacy-icon">
                <g clipPath="url(#clip0_336_3004_footer)">
                  <path d="M20 0.5H6C2.96243 0.5 0.5 2.96243 0.5 6C0.5 9.03757 2.96243 11.5 6 11.5H20C23.0376 11.5 25.5 9.03757 25.5 6C25.5 2.96243 23.0376 0.5 20 0.5Z" fill="white"/>
                  <path d="M14 1H21C22.3261 1 23.5979 1.52678 24.5355 2.46447C25.4732 3.40215 26 4.67392 26 6C26 7.32608 25.4732 8.59785 24.5355 9.53553C23.5979 10.4732 22.3261 11 21 11H11L14 1Z" fill="#0066FF"/>
                  <path d="M4.5 6.5L6.274 8.274C6.30092 8.30061 6.33353 8.32075 6.36937 8.33292C6.40521 8.34509 6.44335 8.34896 6.4809 8.34424C6.51846 8.33952 6.55445 8.32634 6.58617 8.30568C6.61789 8.28503 6.6445 8.25744 6.664 8.225L9.5 3.5" strokeLinecap="round" stroke="#0066FF"/>
                  <path d="M16.5 3.5L19 6M19 6L21.5 8.5M19 6L21.5 3.5M19 6L16.5 8.5" strokeLinecap="round" stroke="white"/>
                  <path d="M6 0.5H20C23.0376 0.5 25.5 2.96243 25.5 6C25.5 9.03757 23.0376 11.5 20 11.5H6C2.96243 11.5 0.5 9.03757 0.5 6C0.5 2.96243 2.96243 0.5 6 0.5Z" stroke="#0066FF"/>
                </g>
                <defs>
                  <clipPath id="clip0_336_3004_footer">
                    <rect width="26" height="12" fill="white"/>
                  </clipPath>
                </defs>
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
