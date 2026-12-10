# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
This file follows the "one file per page" way. It covers the Listing Detail page only.
Every answer in parts 1, 2, 3 and 5 was read from the refined Listing Detail design (Page 2 Detail) and Figma frame "Detail" (1440 x 3601).
Part 4 is not in Figma. Figma shows what a thing looks like, not what it does, so every line in part 4 is a choice to check.
The Figma frame holds a real host name, an Instagram name and a licence number. They are left out here, because this site can become public.
-->

## 1. What pages are you building?

- Listing Detail
  - Address: /listing
  - Tab title: Listing Detail
  - For: showing one stay with its banner, photos, details, bedrooms, reviews and price

## 2. Do you have a Figma link for each page?

- Listing Detail: @https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=2341-4224&m=dev

## 3. What sections does each page have?

**Listing Detail**

1. Header: logo picture on the left. In the middle a search pill with "Anywhere", "Any week", "Add guests" and a round search button. On the right: link "Become a Host", a globe icon button, a menu button with a profile picture.
2. Room Details banner: full-width banner image below the header with a subtle dark/muted overlay, centered large white title "Room Details" and a smaller underlined subtitle/link below it (e.g. "Kahani's guesthouse TAHAA").
3. Title & action row: above the photo grid on the right side, action controls for "Share" and "Save" (with heart icon).
4. Photos: split gallery layout — on the left, a vertical stack of 3 smaller photos with button "사진 모두 보기" at the bottom-right of the third (bottom) small photo; on the right, 1 large main photo with rounded corners.
5. Summary: title "Entire home in Busan, South Korea", small text "4 guests · 2 bedrooms · 2 beds · 2 bathrooms".
6. Guest favourite box: bordered card with "Guest favourite" between two leaf/laurel icons on the left, text "One of the most loved homes on Airbnb, according to guests", rating "4.98" with stars, and "487" "Reviews".
7. Highlights: 5 rows, each with an icon/small picture on the left (trophy/award, pin, utensils, badge, small host avatar), a title and one line of text, followed by a small line with a circular info icon below. (Do NOT include a translation notice box or a separate "About this place" / "Show more" block below highlights.)
8. Where you'll sleep: title "Where you'll sleep" with two small circular left/right arrow buttons on the right, followed by 2 bedroom cards in one row (photo, bedroom title, bed description).
9. Reviews: title "Reviews" below a divider line. Top item shows a circular grey avatar placeholder on the left, reviewer name "Chloe" and date "January 2023" next to it, and the review paragraph underneath ("We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee. Highly recommend this to anyone visiting!"). Below the comment, a 6-row rating scale breakdown with a horizontal line/bar and score ("4.9") on the right for each criterion: Cleanliness, Accuracy, Communication, Location, Check-in, and Value.
10. Reservation card (on the right column, next to sections 5 to 8): crossed-out old price "$500", main price "$440" "/ night", rating "4.99" and "(337 reviews)", input boxes for "CHECK-IN" ("2/6/2023") and "CHECKOUT" ("2/11/2023") with calendar icon, "GUESTS" ("1 guest"), pink/red button "Reserve", small text "You won't be charged yet", 4 price breakdown lines, and "Total before taxes" "$2,400". Below the card: link "리스팅 신고하기" with a flag icon.
11. Inspiration: "Inspiration for future getaways" with category tabs ("Popular", "Architecture", "Beach", "Mountains", "Outdoors", "Things to do", "Unique stays", "Pet-friendly apartments") and multi-column destination links, tightly spaced below the main content without a large empty gap.
12. Footer: the same as on the Home page.

**Things the pages show** (stays, menu items, products…)

Room Details banner:

- Banner image: `Room Details Hero Banner.png`

Highlights (title · text · icon/picture):

- Top 10% of homes · This home is highly ranked based on ratings, reviews and reliability. · trophy/award icon
- Near Anmok Beach · Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing. · pin icon
- Roomy home with a full kitchen · A roomy private home with a full kitchen gives your group space to cook and settle in. · utensils icon
- Guests praise the cleanliness · Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home. · badge icon
- Hosted by (host name) · Superhost · 6 years hosting · small avatar

Bedrooms:

- Bedroom 1 · 1 queen bed · `Bedroom 1.png`
- Bedroom 2 · 1 queen bed · `Bedroom 2.png`

Review scale criteria (label · score):

- Cleanliness · 4.9
- Accuracy · 4.9
- Communication · 4.9
- Location · 4.9
- Check-in · 4.9
- Value · 4.9

Price lines in the reservation card:

- 500 x 5 nights · $2,500
- Long stay discount · -$300
- Cleaning fee · $200
- Service fee · $0

Photos:

- Left top small photo: `Gallery-Thumb 1.png`
- Left middle small photo: `Gallery-Thumb 2.png`
- Left bottom small photo: `Gallery-Thumb 3.png` (with `"사진 모두 보기"` button at bottom-right)
- Right large main photo: `Gallery-Main.png`

## 4. What does each section do?

**Listing Detail**

- Header, logo: goes to /
- Header, search pill: nothing, just shows it
- Header, "Become a Host" link, globe button, menu button: nothing, just shows them
- Room Details banner: nothing, just shows it
- Title & action row, share control: nothing, just shows it
- Title & action row, save control: the heart turns full or empty when clicked. Not saved after the page reloads.
- Photos, a picture: nothing, just shows it
- Photos, "사진 모두 보기" button: nothing, just shows it
- Guest favourite box: nothing, just shows it
- Highlights, a row: nothing, just shows it
- Highlights, info row: nothing, just shows it
- Where you'll sleep, arrow buttons and bedroom cards: nothing, just shows them
- Reviews section and rating bars: nothing, just shows them
- Reservation card, "CHECK-IN", "CHECKOUT" and "GUESTS" boxes: nothing, just shows them
- Reservation card, "Reserve" link: goes to /booking
- Reservation card, price lines: nothing, just shows them
- Reservation card, "리스팅 신고하기" link: nothing, just shows it
- Inspiration and Footer: the same as on the Home page

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

- Page layout & vertical spacing: keep vertical spacing compact and consistent between sections (do NOT add a 250px empty gap above Inspiration).
- Left and right page margin: 80px for the Header, Room Details banner and photo area; 160px for main content sections (5 to 10); 48px in Inspiration and Footer.
- Space between cards / items (gap): 8px–12px between gallery photos, 16px between bedroom cards, 20px–24px between highlight rows, compact spacing between review scale bars.
- Widest content: 1280px for the gallery, 1120px for main content (left column 653px, reservation card 373px).
- Photo gallery structure: left column with 3 stacked small photos + right column with 1 large photo; 2 bedroom cards in one row under "Where you'll sleep".
- Other rules:
  - The reservation card is 373px wide, with 12px corners and a soft shadow.
  - Corners: 12px on boxes and cards, 8px on thumbnails and the "Reserve" button.
  - This page is designed for a computer only (1440px).

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.