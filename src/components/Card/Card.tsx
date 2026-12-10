import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardType =
  | "default"
  | "sleep"
  | "reservation"
  | "confirmation"
  | "discount"
  | "map";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  cardType?: CardType;
  image?: ReactNode | string;
  title?: string;
  subtitle?: string;
  price?: string;
  rating?: number;
  reviews?: number;
  hearted?: boolean;
  onHeartClick?: () => void;
  children?: ReactNode;
  // Reservation-specific props
  nightlyPrice?: string;
  discountedPrice?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  priceBreakdown?: Array<{ label: string; value: string; isDiscount?: boolean }>;
  totalLabel?: string;
  totalValue?: string;
  onReserveClick?: () => void;
  // Discount-specific props
  isSuperhost?: boolean;
  originalPrice?: string;
  savedAmount?: string;
  bedInfo?: string;
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
        fill={filled ? "#FF385C" : "rgba(34, 34, 34, 0.3)"}
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="14"
      height="13"
      viewBox="0 0 13.9913 13.3556"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
        fill="#222222"
      />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg
      width="49"
      height="6"
      viewBox="0 0 49 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="3" cy="3" r="3" fill="white" />
      <circle cx="14" cy="3" r="3" fill="#DDDDDD" />
      <circle cx="25" cy="3" r="3" fill="#DDDDDD" />
      <circle cx="36" cy="3" r="3" fill="#DDDDDD" />
      <circle cx="47" cy="3" r="2" fill="#DDDDDD" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.5 10.5C13.5 10.1022 13.658 9.72064 13.9393 9.43934C14.2206 9.15804 14.6022 9 15 9H22.5V12H15C14.6022 12 14.2206 11.842 13.9393 11.5607C13.658 11.2794 13.5 10.8978 13.5 10.5ZM1.5 13.5H7.5C7.89782 13.5 8.27936 13.658 8.56066 13.9393C8.84196 14.2206 9 14.6022 9 15C9 15.3978 8.84196 15.7794 8.56066 16.0607C8.27936 16.342 7.89782 16.5 7.5 16.5H1.5V13.5Z"
        fill="var(--color-neutral-08)"
      />
      <path
        d="M5.25 0C5.44891 0 5.63968 0.0790176 5.78033 0.21967C5.92098 0.360322 6 0.551088 6 0.75V1.5H18V0.75C18 0.551088 18.079 0.360322 18.2197 0.21967C18.3603 0.0790176 18.5511 0 18.75 0C18.9489 0 19.1397 0.0790176 19.2803 0.21967C19.421 0.360322 19.5 0.551088 19.5 0.75V1.5H21C21.7956 1.5 22.5587 1.81607 23.1213 2.37868C23.6839 2.94129 24 3.70435 24 4.5V21C24 21.7956 23.6839 22.5587 23.1213 23.1213C22.5587 23.6839 21.7956 24 21 24H3C2.20435 24 1.44129 23.6839 0.87868 23.1213C0.316071 22.5587 0 21.7956 0 21V4.5C0 3.70435 0.316071 2.94129 0.87868 2.37868C1.44129 1.81607 2.20435 1.5 3 1.5H4.5V0.75C4.5 0.551088 4.57902 0.360322 4.71967 0.21967C4.86032 0.0790176 5.05109 0 5.25 0ZM1.5 6V21C1.5 21.3978 1.65804 21.7794 1.93934 22.0607C2.22064 22.342 2.60218 22.5 3 22.5H21C21.3978 22.5 21.7794 22.342 22.0607 22.0607C22.342 21.7794 22.5 21.3978 22.5 21V6H1.5Z"
        fill="var(--color-neutral-08)"
      />
    </svg>
  );
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    cardType = "default",
    image,
    title,
    subtitle,
    price,
    rating,
    reviews,
    hearted: heartedProp,
    onHeartClick,
    className,
    children,
    nightlyPrice,
    discountedPrice,
    checkIn,
    checkOut,
    guests,
    priceBreakdown,
    totalLabel = "Total before taxes",
    totalValue,
    onReserveClick,
    isSuperhost,
    originalPrice,
    savedAmount,
    bedInfo,
    ...rest
  },
  ref,
) {
  const [heartedState, setHeartedState] = useState(false);
  const hearted = heartedProp ?? heartedState;

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onHeartClick) {
      onHeartClick();
    } else {
      setHeartedState(!hearted);
    }
  };

  const classes = ["ds-card", `ds-card--${cardType}`, className]
    .filter(Boolean)
    .join(" ");

  const renderImage = () => {
    if (!image && cardType !== "reservation" && cardType !== "discount") {
      return <div className="ds-card__image-placeholder" />;
    }
    if (typeof image === "string") {
      return <img src={image} alt="" className="ds-card__image" />;
    }
    return image;
  };

  const renderHeart = () => (
    <button
      type="button"
      className="ds-card__heart"
      onClick={handleHeartClick}
      aria-label={hearted ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={hearted}
    >
      <HeartIcon filled={hearted} />
    </button>
  );

  const renderRating = () =>
    rating !== undefined && (
      <div className="ds-card__rating">
        <StarIcon />
        <span>{rating.toFixed(2)}</span>
        {reviews !== undefined && <span> ({reviews})</span>}
      </div>
    );

  const renderContent = () => {
    if (children) return children;

    return (
      <>
        {cardType === "default" && (
          <>
            <div className="ds-card__image-container">
              {renderImage()}
              {renderHeart()}
              <div className="ds-card__dots">
                <DotsIcon />
              </div>
            </div>
            <div className="ds-card__content">
              <div className="ds-card__title-row">
                <p className="ds-card__title">{title}</p>
                {renderRating()}
              </div>
              {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
              <p className="ds-card__dates">Oct 23 - 28</p>
              <p className="ds-card__price">
                <span className="ds-card__price-amount">{price}</span> night
              </p>
            </div>
          </>
        )}

        {cardType === "sleep" && (
          <>
            {/* Grey image area - 319×212px */}
            <div className="ds-card__sleep-image">
              {renderImage()}
              {renderHeart()}
            </div>
            {/* Text content below */}
            <div className="ds-card__sleep-content">
              <p className="ds-card__sleep-title">{title}</p>
              {subtitle && <p className="ds-card__sleep-subtitle">{subtitle}</p>}
            </div>
          </>
        )}

        {cardType === "reservation" && (
          <div className="ds-card__reservation-container">
            {/* Price header with rating on the right */}
            <div className="ds-card__reservation-price-header">
              <div className="ds-card__reservation-price-left">
                <div className="ds-card__reservation-original-price">
                  <span className="ds-card__reservation-price-strikethrough">
                    {nightlyPrice}
                  </span>
                  <svg
                    className="ds-card__reservation-strikethrough-line"
                    width="100%"
                    height="2"
                    viewBox="0 0 57 2"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="1"
                      x2="57"
                      y2="1"
                      strokeWidth="2"
                      stroke="#D33753"
                    />
                  </svg>
                </div>
                <div className="ds-card__reservation-discounted-price">
                  <span className="ds-card__reservation-gradient-text">
                    {discountedPrice}
                  </span>
                  <span className="ds-card__reservation-night-label">night</span>
                </div>
              </div>
              {/* Rating on the far right */}
              <div className="ds-card__reservation-rating-row">
                <div className="ds-card__reservation-rating">
                  <StarIcon />
                  <span>{rating?.toFixed(2)}</span>
                </div>
                <svg
                  className="ds-card__reservation-dot"
                  width="2"
                  height="2"
                  viewBox="0 0 2 2"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="1" cy="1" r="1" fill="var(--color-text)" />
                </svg>
                <span className="ds-card__reservation-reviews">
                  {reviews} reviews
                </span>
              </div>
            </div>

            {/* Merged date and guests box */}
            <div className="ds-card__reservation-dates-guests">
              {/* Date picker area */}
              <div className="ds-card__reservation-dates">
                <div className="ds-card__reservation-date-box ds-card__reservation-date-box--left">
                  <span className="ds-card__reservation-date-label">
                    CHECK-IN
                  </span>
                  <span className="ds-card__reservation-date-value">
                    {checkIn}
                  </span>
                </div>
                <div className="ds-card__reservation-date-box ds-card__reservation-date-box--right">
                  <span className="ds-card__reservation-date-label">
                    CHECKOUT
                  </span>
                  <span className="ds-card__reservation-date-value">
                    {checkOut}
                  </span>
                </div>
                <div className="ds-card__reservation-calendar-icon">
                  <CalendarIcon />
                </div>
              </div>
              {/* Divider line */}
              <div className="ds-card__reservation-dates-guests-divider" />
              {/* Guests section - white background */}
              <div className="ds-card__reservation-guests">
                <span className="ds-card__reservation-guests-label">
                  GUESTS
                </span>
                <span className="ds-card__reservation-guests-value">
                  {guests} guest{guests !== 1 ? "s" : ""}
                </span>
              </div>
            </div>

            {/* Reserve button */}
            <button
              type="button"
              className="ds-card__reservation-reserve-btn"
              onClick={onReserveClick}
            >
              Reserve
            </button>

            {/* Notice */}
            <p className="ds-card__reservation-notice">
              You won't be charged yet
            </p>

            {/* Price breakdown */}
            <div className="ds-card__reservation-breakdown">
              {priceBreakdown?.map((item, index) => (
                <div key={index} className="ds-card__reservation-breakdown-row">
                  <span className="ds-card__reservation-breakdown-label">
                    {item.label}
                  </span>
                  <span
                    className={`ds-card__reservation-breakdown-value ${item.isDiscount ? "ds-card__reservation-breakdown-value--discount" : ""}`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <svg
              className="ds-card__reservation-total-line"
              width="325"
              height="1"
              viewBox="0 0 325 1"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line
                y1="0.5"
                x2="325"
                y2="0.5"
                stroke="var(--color-border)"
              />
            </svg>
            <div className="ds-card__reservation-total-row">
              <span className="ds-card__reservation-total-label">
                {totalLabel}
              </span>
              <span className="ds-card__reservation-total-value">
                {totalValue}
              </span>
            </div>
          </div>
        )}

        {cardType === "confirmation" && (
          <>
            <div className="ds-card__image-container">
              {renderImage()}
              {renderHeart()}
            </div>
            <div className="ds-card__content">
              <p className="ds-card__title">{title}</p>
              <p className="ds-card__subtitle">{subtitle}</p>
              {renderRating()}
              <p className="ds-card__price">{price}</p>
            </div>
          </>
        )}

        {cardType === "discount" && (
          <>
            {/* Grey image container with dots */}
            <div className="ds-card__image-container">
              {renderImage()}
              {/* Superhost badge */}
              {isSuperhost && (
                <div className="ds-card__discount-superhost">
                  <span>Superhost</span>
                </div>
              )}
              {renderHeart()}
              <div className="ds-card__dots">
                <DotsIcon />
              </div>
            </div>

            {/* Content area */}
            <div className="ds-card__discount-content">
              {/* Title row with rating */}
              <div className="ds-card__discount-title-row">
                <p className="ds-card__title">{title}</p>
                <div className="ds-card__discount-rating">
                  <StarIcon />
                  <span>{rating?.toFixed(2)}</span>
                </div>
              </div>

              {/* Info section - left aligned */}
              <div className="ds-card__discount-info">
                {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
                {bedInfo && <p className="ds-card__discount-bed">{bedInfo}</p>}
                <p className="ds-card__dates">Oct 23 - 28</p>
              </div>

              {/* Price section - bottom right */}
              <div className="ds-card__discount-price-section">
                <div className="ds-card__discount-price-row">
                  {/* Original price with strikethrough */}
                  {originalPrice && (
                    <div className="ds-card__discount-original-price">
                      <span>${originalPrice}</span>
                      <svg
                        className="ds-card__discount-strikethrough-line"
                        width="100%"
                        height="1"
                        viewBox="0 0 37 1"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        preserveAspectRatio="none"
                      >
                        <line
                          x1="0"
                          y1="0.5"
                          x2="37"
                          y2="0.5"
                          strokeWidth="1"
                          stroke="var(--color-neutral-08)"
                        />
                      </svg>
                    </div>
                  )}
                  {/* Discounted price with gradient */}
                  <p className="ds-card__discount-price">
                    <span className="ds-card__discount-price-amount">{price}</span>
                    <span> </span>
                    <span className="ds-card__discount-night">night</span>
                  </p>
                </div>
                {/* Saved amount */}
                {savedAmount && (
                  <p className="ds-card__discount-saved">Saved {savedAmount} total</p>
                )}
              </div>
            </div>
          </>
        )}

        {cardType === "map" && (
          <>
            <div className="ds-card__image-container">
              {renderImage()}
              {renderHeart()}
            </div>
            <div className="ds-card__content">
              <p className="ds-card__title">{title}</p>
              <p className="ds-card__subtitle">{subtitle}</p>
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {renderContent()}
    </div>
  );
});
