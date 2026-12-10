import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Review.css";

export interface ReviewScaleItem {
  label: string;
  score: number;
  maxScore?: number;
}

export interface ReviewProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "review" | "scale";
  items?: ReviewScaleItem[];
  avatarSrc?: string;
  name?: string;
  date?: string;
  comment?: string;
}

const defaultItems: ReviewScaleItem[] = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.8 },
  { label: "Communication", score: 4.8 },
  { label: "Location", score: 4.8 },
  { label: "Check-in", score: 4.8 },
  { label: "Value", score: 4.8 },
];

export const Review = forwardRef<HTMLDivElement, ReviewProps>(
  function Review(
    {
      variant = "scale",
      items = defaultItems,
      avatarSrc,
      name,
      date,
      comment,
      className,
      ...rest
    },
    ref,
  ) {
    const classes = [
      "ds-review",
      variant === "review" ? "ds-review--review" : "ds-review--scale",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if (variant === "review") {
      return (
        <div ref={ref} className={classes} data-testid="ds-review" {...rest}>
          <div className="ds-review__header">
            <div className="ds-review__avatar-container">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt=""
                  className="ds-review__avatar"
                />
              ) : (
                <div className="ds-review__avatar" />
              )}
            </div>
            <div className="ds-review__content">
              {name && <p className="ds-review__name">{name}</p>}
              {date && <p className="ds-review__date">{date}</p>}
            </div>
          </div>
          {comment && <p className="ds-review__comment">{comment}</p>}
        </div>
      );
    }

    return (
      <div ref={ref} className={classes} data-testid="ds-review" {...rest}>
        {items.map((item) => {
          const maxScore = item.maxScore ?? 5;
          const percentage = (item.score / maxScore) * 100;

          return (
            <div key={item.label} className="ds-review__row">
              <span className="ds-review__label">{item.label}</span>
              <div className="ds-review__bar-container">
                <div className="ds-review__bar-bg" />
                <div
                  className="ds-review__bar-fill"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="ds-review__score">{item.score.toFixed(1)}</span>
            </div>
          );
        })}
      </div>
    );
  },
);
