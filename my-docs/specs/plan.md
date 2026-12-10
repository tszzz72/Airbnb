# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/hQq9sd71SnG9O0PRSZb7Rq/Airbnb-UI-Kit--Community-
- Mood words: Clean, modern, travel-inspired

### Token intent

- Main action: Airbnb red (#FF385C) for primary buttons and active states
- Text: Dark gray (#222222) for primary text, medium gray (#717171) for secondary
- Notes from the documents: Colors already imported from Figma. 80px page margins, 80px between sections, 12px card corners, fully round chips and search bar.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | Search button, service tabs, "Show more" button, "Reserve" button, "사진 모두 보기" button | FR-001, FR-007, FR-010 |
| Tabs | Service tabs (All, Homes, Hotels, Experiences, Services), Inspiration tabs | FR-007 |
| Tag | Accommodation type chips (Hotels, Motel, Guesthouse, Resort) | FR-006 |
| Card | Stay cards, Reservation cards, Bedroom cards, Photo cards | FR-003, FR-005, FR-010, FR-012 |
| TextInput | Search fields (Where, Check-in, Check-out, Who) | FR-001 |
| IconButton | Globe icon, menu button, heart toggle, share button | FR-004, FR-008, FR-010 |
| Link | "Become a Host", footer links, inspiration place links, "Show original", "리스팅 신고하기" | FR-008, FR-009, FR-010, FR-014, FR-015 |
| Text | Section titles, labels, stay details | All sections |
| Navigation | Header with logo, search, and user actions | FR-008, FR-010 |
| Review | Rating scale and review comments | FR-010 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Search for stays, view reservations, browse Seoul accommodations | Story 1-5, FR-001 to FR-009 |
| Listing Detail | /listing | Listing Detail | View one stay with photos, details, bedrooms and price | Story 6-10, FR-010 to FR-015 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton, Text | "Become a Host" |
| Hero | Tabs, TextInput, Button | "Start Your Trip with Airbnb", "Where", "Check-in", "Check-out", "Who" |
| Hero — Service tabs | Tabs | "All", "Homes", "Hotels", "Experiences", "Services" |
| Your reservations | Card, Text | "Your reservation", "CANCELED", "Reservation code:" |
| Stay in Seoul | Tag, Card, Text | "Stay in Seoul", "Hotels", "Motel", "Guesthouse", "Resort" |
| Stay in Seoul — Cards | Card, Text, IconButton | "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night", "4.91" |
| Inspiration | Tabs, Link, Button | "Inspiration for future getaways", "Show more" |
| Inspiration — Tabs | Tabs | "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments" |
| Footer | Link, Text | "Support", "Hosting", "Airbnb", "© 2026 Airbnb, Inc." |

#### Listing Detail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton, Text | "Become a Host" |
| Title row | Text, IconButton | "공유하기", "저장" |
| Photos | Card, Button | "사진 모두 보기" |
| Summary | Text | "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms" |
| Guest favourite | Text, IconButton | "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.98", "487", "Reviews" |
| Highlights | Text, IconButton | "Top 10% of homes", "Near Anmok Beach", "Roomy home with a full kitchen", "Guests praise the cleanliness", "Hosted by (host name) · Superhost · 6 years hosting", "Learn more about summaries" |
| Translation notice | Text, Link | "Some info has been automatically translated.", "Show original" |
| About this place | Text, Button | "This is' stay 2572 ', located on the way to Anmok Coffee Street.", "We will try to provide a complete 'rest' for our guests.", "Stay 2572 provides a 40-pyeong space used by the host as a private house.", "(This is for 4 people)", "Show more" |
| Where you'll sleep | Card, Text | "Bedroom 1", "1 queen bed", "Bedroom 2", "1 queen bed" |
| Reservation card | Card, Button, Text | "$500", "$440", "night", "4.99", "337 reviews", "CHECK-IN", "2/6/2023", "CHECKOUT", "2/11/2023", "GUESTS", "1 guest", "Reserve", "You won't be charged yet", "500 x 5 nights", "$2,500", "Long stay discount", "-$300", "Cleaning fee", "$200", "Service fee", "$0", "Total before taxes", "$2,400", "리스팅 신고하기" |
| Inspiration | Tabs, Link, Button | Same as Home page |
| Footer | Link, Text | Same as Home page |

### Data and actions

- Search: Filters stay cards by place name. Demo data only.
- Heart toggle: Toggles full/empty on stay cards and listing detail "저장" button. Not saved.
- Tab selection: Service tabs and inspiration tabs switch visually. No content change.
- Chip selection: Accommodation type chips switch visually. No filtering yet.
- Reservation row: Scrolls horizontally. Cards are not clickable.
- Reserve button: Goes to /booking page.
- All other buttons/links: Do nothing, just show them.
