import { useState } from "react";
import { Link } from "react-router-dom";
import { Navigation } from "../components/Navigation/Navigation";
import { Card } from "../components/Card/Card";
import { Review } from "../components/Review/Review";
import "./ListingDetail.css";

import bannerImage from "../../my-assets/images/Room Details Hero Banner.png";
import galleryThumb1 from "../../my-assets/images/Gallery-Thumb 1.png";
import galleryThumb2 from "../../my-assets/images/Gallery-Thumb 2.png";
import galleryThumb3 from "../../my-assets/images/Gallery-Thumb 3.png";
import galleryMain from "../../my-assets/images/Gallery-Main.png";
import bedroom1 from "../../my-assets/images/Bedroom 1.png";
import bedroom2 from "../../my-assets/images/Bedroom 2.png";
import privacyChoicesIcon from "../../my-assets/icons/Privacy Choices Icon.svg";
import showAllPhotosBtn from "../../my-assets/icons/Show all photos button.svg";
import iconLaurel from "../../my-assets/icons/Icon-Laurel.svg";
import iconTop10 from "../../my-assets/icons/Top 10.svg";
import iconLocation from "../../my-assets/icons/Location.svg";
import iconRoomyHome from "../../my-assets/icons/Roomy Home.svg";
import iconCleanliness from "../../my-assets/icons/Cleanliness.svg";
import iconHost from "../../my-assets/icons/Host.svg";
import iconLearnMore from "../../my-assets/icons/Learn more about summaries.svg";

const highlights = [
  {
    icon: iconTop10,
    title: "Top 10% of homes",
    text: "This home is highly ranked based on ratings, reviews and reliability.",
  },
  {
    icon: iconLocation,
    title: "Near Anmok Beach",
    text: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.",
  },
  {
    icon: iconRoomyHome,
    title: "Roomy home with a full kitchen",
    text: "A roomy private home with a full kitchen gives your group space to cook and settle in.",
  },
  {
    icon: iconCleanliness,
    title: "Guests praise the cleanliness",
    text: "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.",
  },
  {
    icon: iconHost,
    title: "Hosted by Kahani",
    text: "Superhost · 6 years hosting",
  },
];

const ratingCriteria = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.8 },
  { label: "Check-in", score: 4.8 },
  { label: "Value", score: 4.8 },
];

const priceBreakdown = [
  { label: "$500 x 5 nights", value: "$2,500" },
  { label: "Long stay discount", value: "-$300" },
  { label: "Cleaning fee", value: "$200" },
  { label: "Service fee", value: "$0" },
];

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
  "Architecture",
  "Beach",
  "Mountains",
  "Outdoors",
  "Things to do",
  "Unique stays",
  "Pet-friendly apartments",
];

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

export default function ListingDetail() {
  const [saved, setSaved] = useState(false);
  const [selectedInspirationTab, setSelectedInspirationTab] = useState("Popular");

  return (
    <div className="ds-listing">
      {/* Header */}
      <Navigation type="main" className="ds-listing__nav" />

      {/* Room Details Banner */}
      <section className="ds-listing__banner">
        <div className="ds-listing__banner-background">
          <img src={bannerImage} alt="" className="ds-listing__banner-image" />
          <div className="ds-listing__banner-overlay" />
        </div>
        <div className="ds-listing__banner-content">
          <h1 className="ds-listing__banner-title">Room Details</h1>
          <a href="#" className="ds-listing__banner-subtitle">Kahani's guesthouse TAHAA</a>
        </div>
      </section>

      {/* Title & Action Row — right-aligned above gallery */}
      <div className="ds-listing__title-row-wrapper">
        <div className="ds-listing__title-row">
          <div className="ds-listing__actions">
            <button className="ds-listing__action-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
              </svg>
              Share
            </button>
            <button
              className="ds-listing__action-btn"
              onClick={() => setSaved(!saved)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "#FF385C" : "none"} stroke={saved ? "#FF385C" : "currentColor"} strokeWidth="2">
                <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" />
              </svg>
              Save
            </button>
          </div>
        </div>
      </div>

      {/* Photo Gallery — full width, 1258px x 570px */}
      <div className="ds-listing__gallery-wrapper">
        <div className="ds-listing__gallery">
          <div className="ds-listing__gallery-left">
            <div className="ds-listing__gallery-small">
              <img src={galleryThumb1} alt="" />
            </div>
            <div className="ds-listing__gallery-small">
              <img src={galleryThumb2} alt="" />
            </div>
            <div className="ds-listing__gallery-small">
              <img src={galleryThumb3} alt="" />
            </div>
          </div>
          <div className="ds-listing__gallery-right">
            <img src={galleryMain} alt="" className="ds-listing__gallery-main" />
            <img src={showAllPhotosBtn} alt="Show all photos" className="ds-listing__gallery-all-photos-btn" />
          </div>
        </div>
      </div>

      {/* Main Content: Left Column + Right Reservation Card — below gallery */}
      <div className="ds-listing__main">
        <div className="ds-listing__content">
          {/* Summary */}
          <div className="ds-listing__summary">
            <h2 className="ds-listing__summary-title">Entire home in Busan, South Korea</h2>
            <p className="ds-listing__summary-info">4 guests · 2 bedrooms · 2 beds · 2 bathrooms</p>
          </div>

          {/* Guest Favourite Box — 3-column: laurel | description | rating+reviews with divider */}
          <div className="ds-listing__guest-favourite">
            <div className="ds-listing__guest-favourite-left">
              <img src={iconLaurel} alt="Guest favourite" className="ds-listing__guest-favourite-laurel" />
            </div>
            <div className="ds-listing__guest-favourite-middle">
              <p className="ds-listing__guest-favourite-text">One of the most loved homes on Airbnb, according to guests</p>
            </div>
            <div className="ds-listing__guest-favourite-right">
              <div className="ds-listing__guest-favourite-rating-col">
                <span className="ds-listing__guest-favourite-score">4.98</span>
                <div className="ds-listing__guest-favourite-stars">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
              </div>
              <div className="ds-listing__guest-favourite-divider" />
              <div className="ds-listing__guest-favourite-reviews-col">
                <span className="ds-listing__guest-favourite-reviews-count">487</span>
                <span className="ds-listing__guest-favourite-reviews-label">Reviews</span>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="ds-listing__highlights">
            {highlights.map((item, i) => (
              <div key={i} className="ds-listing__highlight-row">
                <img src={item.icon} alt="" className="ds-listing__highlight-icon" />
                <div className="ds-listing__highlight-content">
                  <h3 className="ds-listing__highlight-title">{item.title}</h3>
                  <p className="ds-listing__highlight-text">{item.text}</p>
                </div>
              </div>
            ))}
            <div className="ds-listing__highlight-info">
              <img src={iconLearnMore} alt="" className="ds-listing__highlight-info-icon" />
              <a href="#" className="ds-listing__highlight-info-link">Learn more about summaries</a>
            </div>
          </div>

          {/* Divider between highlights and Where you'll sleep */}
          <div className="ds-listing__highlight-divider" />

          {/* Where You'll Sleep */}
          <div className="ds-listing__sleep">
            <div className="ds-listing__sleep-header">
              <h2 className="ds-listing__sleep-title">Where you'll sleep</h2>
              <div className="ds-listing__sleep-arrows">
                <button className="ds-listing__sleep-arrow ds-listing__sleep-arrow--disabled" disabled aria-disabled="true" aria-label="Previous">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button className="ds-listing__sleep-arrow" aria-label="Next">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="ds-listing__sleep-cards">
              <div className="ds-listing__bedroom-card">
                <img src={bedroom1} alt="" className="ds-listing__bedroom-image" />
                <h3 className="ds-listing__bedroom-title">Bedroom 1</h3>
                <p className="ds-listing__bedroom-bed">1 queen bed</p>
              </div>
              <div className="ds-listing__bedroom-card">
                <img src={bedroom2} alt="" className="ds-listing__bedroom-image" />
                <h3 className="ds-listing__bedroom-title">Bedroom 2</h3>
                <p className="ds-listing__bedroom-bed">1 queen bed</p>
              </div>
            </div>
          </div>

          {/* Divider between Where you'll sleep and Reviews */}
          <div className="ds-listing__section-divider" />

          {/* Reviews */}
          <div className="ds-listing__reviews">
            <h2 className="ds-listing__reviews-title">Reviews</h2>
            <Review
              variant="review"
              name="Chloe"
              date="January 2023"
              comment="We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee. Highly recommend this to anyone visiting!"
            />
            <Review
              variant="scale"
              items={ratingCriteria}
            />
          </div>
        </div>

        {/* Reservation Card + Report — shared sticky wrapper */}
        <div className="ds-listing__reservation-sticky">
          <Card
            cardType="reservation"
            nightlyPrice="$500"
            discountedPrice="$440"
            rating={4.99}
            reviews={337}
            checkIn="2/6/2023"
            checkOut="2/11/2023"
            guests={1}
            priceBreakdown={priceBreakdown}
            totalValue="$2,400"
          />
          <button className="ds-listing__report-btn">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 1.5C8.028 1.5 8.46 1.908 8.498 2.425L8.5 2.5V3.5H14C14.314 3.5 14.545 3.782 14.495 4.081L14.482 4.137L13.52 7.5L14.482 10.863C14.562 11.145 14.385 11.425 14.114 11.487L14.059 11.497L14 11.5H8.5C7.974 11.5 7.542 11.092 7.504 10.575L7.5 10.5V9.5H2.5V15.5H1.5V1.5H7.5ZM8.5 4.5H7.5V8.5H8.5V4.5Z" fill="currentColor"/>
            </svg>
            Report this listing
          </button>
        </div>
      </div>

      {/* Inspiration */}
      <section className="ds-listing__inspiration">
        <div className="ds-listing__inspiration-inner">
          <h2 className="ds-listing__inspiration-title">Inspiration for future getaways</h2>
          <div className="ds-listing__inspiration-tabs">
            {inspirationTabs.map((tab) => (
              <button
                key={tab}
                className={`ds-listing__inspiration-tab ${selectedInspirationTab === tab ? "ds-listing__inspiration-tab--active" : ""}`}
                onClick={() => setSelectedInspirationTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="ds-listing__inspiration-grid">
            {inspirationDestinations.map((dest, i) => (
              <a key={i} href="#" className="ds-listing__inspiration-link">
                <span className="ds-listing__inspiration-city">{dest.city}</span>
                <span className="ds-listing__inspiration-type">{dest.type}</span>
              </a>
            ))}
            <a href="#" className="ds-listing__inspiration-link ds-listing__inspiration-link--show-more">
              <span className="ds-listing__inspiration-city">Show more</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer — full-bleed #F7F7F7 background, identical to Home */}
      <footer className="ds-listing__footer">
        <div className="ds-listing__footer-inner">
          <div className="ds-listing__footer-columns">
            <div className="ds-listing__footer-column">
              <h3>Support</h3>
              <ul>
                {footerColumns.support.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
            <div className="ds-listing__footer-column">
              <h3>Hosting</h3>
              <ul>
                {footerColumns.hosting.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
            <div className="ds-listing__footer-column">
              <h3>Airbnb</h3>
              <ul>
                {footerColumns.airbnb.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="ds-listing__footer-bottom">
            <div className="ds-listing__footer-bottom-left">
              <span>© 2026 Airbnb, Inc.</span>
              <span className="ds-listing__footer-dot">·</span>
              <a href="#">Privacy</a>
              <span className="ds-listing__footer-dot">·</span>
              <a href="#">Terms</a>
              <span className="ds-listing__footer-dot">·</span>
              <a href="#">Your Privacy Choices</a>
              <img src={privacyChoicesIcon} alt="" className="ds-listing__footer-privacy-icon" />
            </div>
            <div className="ds-listing__footer-bottom-right">
              <button className="ds-listing__footer-lang-btn">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1C4.136 1 1 4.136 1 8C1 11.864 4.136 15 8 15C11.864 15 15 11.864 15 8C15 4.136 11.864 1 8 1ZM13.5 8C13.5 8.5 13.4 8.9 13.2 9.3L10.5 9.3C10.5 8.8 10.5 8.4 10.5 8C10.5 7.6 10.5 7.2 10.5 6.7L13.2 6.7C13.4 7.1 13.5 7.5 13.5 8ZM8 13.5C7.5 13.5 7.1 13.4 6.7 13.2L6.7 10.5C7.2 10.5 7.6 10.5 8 10.5C8.4 10.5 8.8 10.5 9.3 10.5L9.3 13.2C8.9 13.4 8.5 13.5 8 13.5ZM2.5 8C2.5 7.5 2.6 7.1 2.8 6.7L5.5 6.7C5.5 7.2 5.5 7.6 5.5 8C5.5 8.4 5.5 8.8 5.5 9.3L2.8 9.3C2.6 8.9 2.5 8.5 2.5 8ZM8 2.5C8.5 2.5 8.9 2.6 9.3 2.8L9.3 5.5C8.8 5.5 8.4 5.5 8 5.5C7.6 5.5 7.2 5.5 6.7 5.5L6.7 2.8C7.1 2.6 7.5 2.5 8 2.5Z" fill="currentColor" />
                </svg>
                English (US)
              </button>
              <span className="ds-listing__footer-currency">₩ KRW</span>
              <div className="ds-listing__footer-social">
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
