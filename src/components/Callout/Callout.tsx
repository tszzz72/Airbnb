import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export type CalloutVariant = "cancelation";

export interface CalloutProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CalloutVariant;
  title?: string;
  status?: string;
  stayName?: string;
  reservationCode?: string;
  image?: ReactNode | string;
  children?: ReactNode;
}

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  {
    variant = "cancelation",
    title,
    status,
    stayName,
    reservationCode,
    image,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  const renderImage = () => {
    if (!image) {
      return <div className="ds-callout__image-placeholder" />;
    }
    if (typeof image === "string") {
      return <img src={image} alt="" className="ds-callout__image" />;
    }
    return image;
  };

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      {children || (
        <>
          {title && <p className="ds-callout__title">{title}</p>}
          <div className="ds-callout__content">
            {renderImage()}
            <div className="ds-callout__info">
              {status && (
                <p className="ds-callout__status">{status}</p>
              )}
              <div className="ds-callout__details">
                {stayName && (
                  <p className="ds-callout__stay-name">{stayName}</p>
                )}
                {reservationCode && (
                  <p className="ds-callout__reservation-code">
                    Reservation code: {reservationCode}
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
});
