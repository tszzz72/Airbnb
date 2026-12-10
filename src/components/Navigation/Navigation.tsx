import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";
import airbnbLogo from "../../../my-assets/images/airbnb-logo.png";
import globeIcon from "../../../my-assets/icons/Globe.svg";
import hamburgerIcon from "../../../my-assets/icons/Hamburger.svg";
import searchButtonIcon from "../../../my-assets/icons/Search Button.svg";

export type NavigationType = "main" | "stays" | "expanded";

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  type?: NavigationType;
  logoSrc?: string;
  onSearchClick?: () => void;
  onLoginClick?: () => void;
  onMenuClick?: () => void;
}

function SearchIcon() {
  return <img src={searchButtonIcon} alt="" width={32} height={32} />;
}

function Divider() {
  return (
    <svg
      width="1"
      height="24"
      viewBox="0 0 1 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        x1="0.5"
        y1="0"
        x2="0.5"
        y2="24"
        stroke="var(--color-neutral-02)"
      />
    </svg>
  );
}

function GlobeIcon() {
  return <img src={globeIcon} alt="" width={18} height={18} />;
}

function MenuIcon() {
  return <img src={hamburgerIcon} alt="" width={14} height={10} />;
}

function ProfileIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
        strokeWidth="1.5"
        stroke="currentColor"
      />
      <path
        d="M19.8451 19.215C18.6601 17.1075 16.6501 15.54 14.2501 14.9175V14.3775C15.5926 13.5975 16.5001 12.1575 16.5001 10.5C16.5001 8.0175 14.4826 6 12.0001 6C9.51756 6 7.50006 8.0175 7.50006 10.5C7.50006 12.165 8.40756 13.605 9.75006 14.3775V14.9175C7.38006 15.5325 5.37756 17.07 4.18506 19.1475"
        strokeWidth="1.5"
        stroke="currentColor"
      />
    </svg>
  );
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(
  function Navigation(
    {
      type = "main",
      logoSrc = airbnbLogo,
      onSearchClick,
      onLoginClick,
      onMenuClick,
      className,
      ...rest
    },
    ref,
  ) {
    const classes = ["ds-navigation", `ds-navigation--${type}`, className]
      .filter(Boolean)
      .join(" ");

    return (
      <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
        {/* Logo - only for main navigation */}
        {type === "main" && (
          <div className="ds-navigation__logo">
            <img src={logoSrc} alt="Airbnb" />
          </div>
        )}

        {/* Search area */}
        {type === "main" && (
          <>
            <div className="ds-navigation__search-dropdown">
              <div className="ds-navigation__search-items">
                <button
                  type="button"
                  className="ds-navigation__search-item"
                  onClick={onSearchClick}
                >
                  Anywhere
                </button>
                <Divider />
                <button
                  type="button"
                  className="ds-navigation__search-item"
                  onClick={onSearchClick}
                >
                  Any week
                </button>
                <Divider />
                <button
                  type="button"
                  className="ds-navigation__search-item"
                  onClick={onSearchClick}
                >
                  Add guests
                </button>
              </div>
              <button
                type="button"
                className="ds-navigation__search-button"
                onClick={onSearchClick}
                aria-label="Search"
              >
                <SearchIcon />
              </button>
            </div>

            <div className="ds-navigation__actions">
              <a href="#" className="ds-navigation__become-host">
                Become a Host
              </a>
              <button
                type="button"
                className="ds-navigation__globe-button"
                onClick={onMenuClick}
                aria-label="Language"
              >
                <GlobeIcon />
              </button>
              <button
                type="button"
                className="ds-navigation__user-menu-button"
                onClick={onMenuClick}
                aria-label="User menu"
              >
                <span className="ds-navigation__avatar">
                  <ProfileIcon />
                  <span className="ds-navigation__notification-dot" />
                </span>
                <MenuIcon />
              </button>
            </div>
          </>
        )}

        {type === "stays" && (
          <div className="ds-navigation__stays-bar">
            <span className="ds-navigation__stays-text">Anywhere</span>
            <Divider />
            <span className="ds-navigation__stays-text">Any week</span>
            <Divider />
            <span className="ds-navigation__stays-text">Add guests</span>
            <button
              type="button"
              className="ds-navigation__search-button"
              onClick={onSearchClick}
              aria-label="Search"
            >
              <SearchIcon />
            </button>
          </div>
        )}

        {type === "expanded" && (
          <div className="ds-navigation__expanded-bar">
            <div className="ds-navigation__expanded-field">
              <span className="ds-navigation__field-label">Where to?</span>
              <span className="ds-navigation__field-value">
                Search destinations
              </span>
            </div>
            <Divider />
            <div className="ds-navigation__expanded-field">
              <span className="ds-navigation__field-label">Check-in</span>
              <span className="ds-navigation__field-value">Add dates</span>
            </div>
            <Divider />
            <div className="ds-navigation__expanded-field">
              <span className="ds-navigation__field-label">Check-out</span>
              <span className="ds-navigation__field-value">Add dates</span>
            </div>
            <Divider />
            <div className="ds-navigation__expanded-field ds-navigation__expanded-field--who">
              <span className="ds-navigation__field-label">Who?</span>
              <span className="ds-navigation__field-value">Add guests</span>
            </div>
            <button
              type="button"
              className="ds-navigation__search-button"
              onClick={onSearchClick}
              aria-label="Search"
            >
              <SearchIcon />
            </button>
          </div>
        )}
      </nav>
    );
  },
);
