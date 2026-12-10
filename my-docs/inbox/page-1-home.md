# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Home page only.
The Listing Detail page and the Booking Confirmation page get their own files later.
Every answer in parts 1, 2, 3 and 5 was read from the refined Home design (Page 1 Home_2) and Figma frame "Home" (1440 x 3367).
Part 4 is not in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check.
-->

## 1. What pages are you building?

- Home
  - Address: /
  - Tab title: Home
  - For: showing a centered hero search bar, a single full-width reservation card and stays in Seoul

## 2. Do you have a Figma link for each page?

- Home: @https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=336-2731&m=dev

## 3. What sections does each page have?

**Home**

1. Header: logo picture on the left. On the right: link "Become a Host", a globe icon button, a menu button with a profile picture.
2. Hero: full-width background photo (`home-hero-banner.png`), centered big white title "Start Your Trip with Airbnb", centered row of 5 service tabs with white square icon boxes and white labels below: "All" (selected), "Homes", "Hotels", "Experience", "Services". Overlapping the bottom edge of the Hero banner (half over the hero photo, half over the white background below) is a centered, narrower white pill search bar with 3 fields separated by thin vertical dividers — "Where" / "Search destinations", "When" / "Add dates", "Who" / "Add guests" — and a round pink/red search button on the right.
3. Your reservation: 1 full-width bordered card (not 4 horizontal scrolling cards). Inside the card: title "Your reservation" at top-left, a rounded grey thumbnail placeholder on the left, and stacked text to its right: red status label "CANCELED", bold stay name "tiny house, tiny farm", and "Reservation code: XMPQKAPZ6D".
4. Stay in Seoul: title "Stay in Seoul", 4 pill chips "Hotels" (selected, dark fill with light text), "Motel", "Guesthouse", "Resort", followed by 12 stay cards in 3 rows of 4:
   - Row 1 (cards 1 to 4 — Superhost discounted cards): grey rounded photo placeholder with a white pill badge "Superhost" at top-left, heart icon at top-right, and small white pagination dots at bottom-center; below photo: title "Private room in California" with "★ 4.91" on the right, subtitle "Private Room & Balcony, Downtown", bed info "1 queen bed", dates "Oct 23 - 28", crossed-out old price "$320" next to bold "$289" "night", and a green discount line "Save $31 (10%)" underneath.
   - Rows 2 and 3 (cards 5 to 12 — standard cards): grey rounded photo placeholder (no Superhost badge) with heart icon at top-right and small white pagination dots at bottom-center; below photo: title "Groveland, California" with "★ 4.91" on the right, subtitle "Yosemite National Park", dates "Oct 23 - 28", and price "$289 night".
5. Inspiration: title "Inspiration for future getaways", 8 tabs "Popular" (selected, underlined), "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments", 17 place links in 6 columns, and "Show more" with a down arrow in the 6th column of the 3rd row.
6. Footer: 3 link columns "Support", "Hosting", "Airbnb". Bottom line: "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices" (with small blue icon), "English (US)", "₩ KRW", and 3 social icons.

**Things the pages show** (stays, menu items, products…)

Hero banner:

- Background photo: `home-hero-banner.png`

Stay cards (12 cards total in 3 rows of 4):

- Row 1 (4 cards): Private room in California · Private Room & Balcony, Downtown · 1 queen bed · Oct 23 - 28 · $320 crossed out, $289 night · Save $31 (10%) · rating 4.91 · Superhost badge · picture none
- Rows 2 & 3 (8 cards): Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91 · picture none

Reservation card (1 full-width card):

- tiny house, tiny farm · CANCELED · Reservation code: XMPQKAPZ6D · picture none

Inspiration place links, tab "Popular" (place · small text):

- Washington · Apartment rentals
- West Palm Beach · Cottage rentals
- Savannah · Villa rentals
- Manhattan · Vacation rentals
- Kansas City · Apartment rentals
- Destin · House rentals
- Amsterdam · Cabin rentals
- St. Petersburg · Vacation rentals
- Las Vegas · House rentals
- Cartagena · Villa rentals
- Milan · Condo rentals
- Pocono Mountains · Monthly Rentals
- Sacramento · Apartment rentals
- Jersey City · House rentals
- Broken Bow · Cottage rentals
- Osaka · House rentals
- Sarasota · House rentals

Footer links:

- Support: Help Center, Get help with a safety issue, AirCover, Travel insurance, Anti-discrimination, Disability support, Cancellation options, Report neighborhood concern
- Hosting: Airbnb your home, Airbnb your hotel, Airbnb your experience, Airbnb your service, AirCover for Hosts, Earnings Protection, Hosting resources, Community Center, Hosting responsibly, Airbnb-friendly apartments, Join a free hosting class, Find a co‑host, Refer a host
- Airbnb: 2026 Summer Release, Newsroom, Careers, Investors, Gift cards, Airbnb.org emergency stays

## 4. What does each section do?

**Home**

- Header, logo: goes to /
- Header, "Become a Host" link: nothing, just shows it
- Header, globe button: nothing, just shows it
- Header, menu button: nothing, just shows it
- Hero, service tabs: the clicked tab becomes the selected tab. Nothing else changes.
- Hero, "Where" field: people can type a place
- Hero, "When" and "Who" fields: nothing, just shows them
- Hero, search button: shows only the stay cards whose place has the typed word. If nothing matches, shows "No stays found."
- Your reservation, the single full-width card: nothing, just shows it
- Stay in Seoul, chips: the clicked chip becomes the selected chip. The cards don't change.
- Stay in Seoul, a stay card: goes to /listing
- Stay in Seoul, heart: turns full or empty when clicked. Not saved after the page reloads.
- Stay in Seoul, picture dots: nothing, just shows them
- Inspiration, tabs: the clicked tab becomes the selected tab. The list doesn't change.
- Inspiration, place links: nothing, just shows them
- Inspiration, "Show more" button: nothing, just shows it
- Footer, links, language button, currency button, social icons: nothing, just shows them

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Left and right page margin: 80px in Header, Hero, Your reservation and Stay in Seoul. 48px in Inspiration and Footer.
- Space between sections: compact vertical spacing — ~48px–56px between the bottom of the overlapping search bar and the "Your reservation" card, ~48px–56px between "Your reservation" and "Stay in Seoul", and ~64px–80px between "Stay in Seoul" and "Inspiration for future getaways".
- Space between cards (gap): 22px horizontally between stay cards in one row; ~32px–36px vertically between card rows (keep consistent visual rhythm even though Row 1 Superhost cards have two extra price/discount lines).
- Widest content: 1280px (the page frame is 1440px wide).
- Cards in one row: 4 stay cards per row in Stay in Seoul; 1 full-width card in Your reservation. This page is designed for a computer only (1440px).
- Other rules:
  - Hero title and 5 service tabs are horizontally centered inside the Hero banner, with compact spacing (~24px–28px between title and service tabs, ~36px–48px horizontally between the 5 service tabs).
  - The 3-field search bar is centered and overlaps the bottom edge of the Hero banner (half inside the banner, half extending below it) with a soft shadow.
  - ~12px–16px gap between filter chips ("Hotels", "Motel", "Guesthouse", "Resort") and ~20px–24px below the chips to the first row of stay cards.
  - Corners: 12px on cards and pictures. Chips and the search bar are fully round (pill shape).

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.