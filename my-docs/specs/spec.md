# Spec: Airbnb Clone

## User stories

### Story 1 — Search for stays (Priority: P1)

As a traveler, I want to search for stays by location so that I can find accommodation in the place I want to visit.

Why P1: Search is the main action on the Home page.

Acceptance scenarios:

1. Given I am on the Home page, When I type a place in the "Where" field and click the search button, Then only stay cards matching that place are shown.
2. Given I have typed a place that has no matches, When I click the search button, Then "No stays found." is displayed.
3. Given I have not typed anything, When I click the search button, Then all stay cards are shown.

### Story 2 — Browse stays in Seoul (Priority: P1)

As a traveler, I want to browse available stays in Seoul so that I can see my options before booking.

Why P1: The main content of the page is the list of stays.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then 12 stay cards are displayed in a grid (4 per row, 3 rows).
2. Given I am viewing stay cards, When I look at a card, Then I see the place, area, dates, price per night and rating.
3. Given I am viewing stay cards, When I click the heart icon, Then the heart toggles between full and empty.

### Story 3 — Filter stays by type (Priority: P2)

As a traveler, I want to filter stays by accommodation type so that I can see only the kind of stay I want.

Acceptance scenarios:

1. Given I am on the Home page, When I click a chip (Hotels, Motel, Guesthouse, Resort), Then that chip becomes selected.
2. Given I have selected a chip, When I look at the stay cards, Then the cards do not change (filtering is not implemented yet).

### Story 4 — View my reservations (Priority: P2)

As a traveler, I want to see my reservations so that I can check my upcoming and canceled trips.

Acceptance scenarios:

1. Given I am on the Home page, When I scroll to "Your reservations", Then 4 reservation cards are displayed in a horizontal row.
2. Given the 4th reservation card does not fit on screen, When I view the row, Then I can scroll sideways to see it.
3. Given I am viewing a reservation card, When I look at it, Then I see "Your reservation", the status (CANCELED), the stay name and the reservation code.

### Story 5 — Browse inspiration for future trips (Priority: P3)

As a traveler, I want to browse popular destinations so that I can plan future trips.

Acceptance scenarios:

1. Given I am on the Home page, When I scroll to "Inspiration", Then 8 tabs are displayed with "Popular" selected by default.
2. Given I am viewing the Inspiration section, When I click a different tab, Then that tab becomes selected but the list of places stays the same.
3. Given I am viewing the Inspiration section, When I click "Show more", Then nothing happens (not implemented yet).

### Story 6 — View listing details (Priority: P1)

As a traveler, I want to view detailed information about a stay so that I can decide whether to book it.

Why P1: This is the main page for viewing a specific property.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When the page loads, Then I see the stay title, photos, summary, highlights, and reservation card.
2. Given I am viewing the photos, When I look at them, Then I see 1 big picture on the left and 4 small pictures in 2 rows of 2 on the right, with a "사진 모두 보기" button on the last picture.
3. Given I am viewing the reservation card, When I click "Reserve", Then I go to the booking page.
4. Given I am viewing the reservation card, When I look at it, Then I see the old price crossed out, discounted price, rating, reviews, date boxes, guest box, price breakdown, and total.

### Story 7 — View highlights and about section (Priority: P2)

As a traveler, I want to see the property highlights and description so that I can learn more about the stay.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When I scroll to Highlights, Then I see 5 rows with icons, titles, and descriptions.
2. Given I am viewing "About this place", When I look at it, Then I see the first lines of the stay text with a "Show more" button.

### Story 8 — View bedroom details (Priority: P2)

As a traveler, I want to see the bedroom configuration so that I know how many beds are available.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When I scroll to "Where you'll sleep", Then I see 2 bedroom cards with pictures, names, and bed types.

### Story 9 — View guest favourite box (Priority: P2)

As a traveler, I want to see the guest favourite badge so that I know this is a highly rated property.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When I scroll to the Guest favourite box, Then I see "Guest favourite" between two leaf pictures, the text "One of the most loved homes on Airbnb, according to guests", rating "4.98" with 5 stars, and "487 Reviews".

### Story 10 — View translation notice (Priority: P3)

As a traveler, I want to know if the listing info is translated so that I can choose to see the original.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When I scroll to the Translation notice, Then I see a grey box with "Some info has been automatically translated." and a "Show original" link.

## Edge cases

- Search with no matches: Shows "No stays found."
- Reservation row overflow: The 4th card extends past the right edge, so the row scrolls horizontally.
- Heart toggle: Not saved after page reload (stay cards and listing detail "저장" button).
- Filter chips: Do not actually filter cards yet (visual only).
- Listing detail "공유하기" button: Does nothing, just shows it.
- Listing detail "사진 모두 보기" button: Does nothing, just shows it.
- Listing detail "Show more" button: Does nothing, just shows it.
- Listing detail "Show original" link: Does nothing, just shows it.
- Listing detail "리스팅 신고하기" link: Does nothing, just shows it.

## Functional requirements

- FR-001: The site MUST display a search bar with "Where", "Check-in", "Check-out" and "Who" fields.
- FR-002: The site MUST filter stay cards when the user types a place and clicks search.
- FR-003: The site MUST display 12 stay cards in a 4-column grid.
- FR-004: The site MUST allow users to toggle the heart icon on stay cards.
- FR-005: The site MUST display 4 reservation cards in a horizontally scrollable row.
- FR-006: The site MUST display 4 accommodation type chips (Hotels, Motel, Guesthouse, Resort).
- FR-007: The site MUST display 8 inspiration tabs with "Popular" selected by default.
- FR-008: The site MUST have a header with logo, "Become a Host" link, globe icon and menu button.
- FR-009: The site MUST have a footer with 3 link columns and copyright notice.
- FR-010: The Listing Detail page MUST display photos (1 big + 4 small), summary, highlights, and reservation card.
- FR-011: The Listing Detail page MUST show 5 highlight rows with icons and descriptions.
- FR-012: The Listing Detail page MUST show 2 bedroom cards.
- FR-013: The Listing Detail page MUST show the guest favourite box with rating and review count.
- FR-014: The Listing Detail page MUST show the translation notice with "Show original" link.
- FR-015: The Listing Detail page MUST show the "리스팅 신고하기" link with flag icon under the reservation card.

## Key entities

- Stay card: place, area, dates, price per night, rating, heart (full/empty)
- Reservation card: stay name, status, reservation code
- Inspiration place: place name, category (e.g. "Apartment rentals")
- Listing detail: title, photos, summary, highlights, bedrooms, reservation card
- Highlight: title, description, icon
- Bedroom: name, bed type, picture
- Price line: label, value, isDiscount

## Success criteria

- SC-001: User can search for stays by typing a place name
- SC-002: User can browse 12 stay cards in a grid
- SC-003: User can toggle hearts on stay cards
- SC-004: User can view 4 reservation cards in a scrollable row
- SC-005: User can switch between inspiration tabs
- SC-006: User can view listing details with photos and reservation card
- SC-007: User can see highlights and bedroom information
- SC-008: User can see guest favourite box with rating
- SC-009: User can see translation notice and "Show original" link

## Clarifications

### Session 2026-12-10

- Q: What pages are you building? → A: Home page (/) and Listing Detail page (/listing)
- Q: What sections does the Home page have? → A: Header, Hero, Your reservations, Stay in Seoul, Inspiration, Footer
- Q: What sections does the Listing Detail page have? → A: Header, Title row, Photos, Summary, Guest favourite box, Highlights, Translation notice, About this place, Where you'll sleep, Reservation card, Inspiration, Footer
- Q: What do things do? → A: Search filters stays, tabs/chips toggle visually, hearts toggle on click (stay cards and "저장" button), reservation row scrolls sideways, Reserve button goes to /booking, all other buttons/links do nothing
- Q: Design rules for Home? → A: 80px margins (48px for Inspiration/Footer), 80px between sections, 4 cards per row, desktop only (1440px)
- Q: Design rules for Listing Detail? → A: 80px margins for Header/Title/Photos, 160px for sections 4-10, 48px for Inspiration/Footer, 40px between Header and Title, 80px between Photos and Summary, reservation card 373×532px with 12px corners and shadow, Photos block 567px tall, 250px empty space before Inspiration, 1280px max width for Photos, 1120px for sections 4-10 (left column 653px, reservation card 373px)
- Q: What are the highlight items? → A: "Top 10% of homes", "Near Anmok Beach", "Roomy home with a full kitchen", "Guests praise the cleanliness", "Hosted by (host name) · Superhost · 6 years hosting"
- Q: What are the bedroom items? → A: "Bedroom 1 · 1 queen bed", "Bedroom 2 · 1 queen bed"
- Q: What are the price lines in the reservation card? → A: "500 x 5 nights · $2,500", "Long stay discount · -$300", "Cleaning fee · $200", "Service fee · $0", "Total before taxes · $2,400"
- Q: What are the About this place lines? → A: "This is' stay 2572 ', located on the way to Anmok Coffee Street.", "We will try to provide a complete 'rest' for our guests.", "Stay 2572 provides a 40-pyeong space used by the host as a private house.", "(This is for 4 people)"
