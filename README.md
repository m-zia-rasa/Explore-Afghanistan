# Explore Afghanistan: small-group and private journeys through Afghanistan

A travel site for a fictional Afghanistan tour operator. The home page opens
on a photo card over the Bamiyan valley, then a discover section, a
scroll-filled statement, the peach "Why Afghanistan" band, numbered
promises, signature tours, destinations and reviews. Behind it sit the pages
a real operator ships: tour finder, tour detail with live departures, a
three-step booking request, destinations with a month-by-month season chart
and an interactive route map, reviews you can add to, contact with FAQ, visa
and entry guidance, responsible travel and community impact, stories from the
road, and My trips.

## Features

- Afghanistan content throughout: culture, heritage, history, landmarks and
  beautiful places.
- Dari and Pashto language switcher with right-to-left layout.
- Interactive Leaflet map of destinations and the classic Kabul to Mazar route.
- Responsible travel page explaining how trips support local guides and
  guesthouses.
- Floating WhatsApp button for one-tap enquiry.
- Stories section with culture, heritage and trip reports.
- Real review flow: visitors write reviews that are stored on this device and
  shown as verified reviews.
- Safety FAQ with official travel-advice links and a 24-hour Kabul office
  contact.

## Run it

```sh
bun install
bun run dev        # http://localhost:5318 (Vite + the Worker in workerd)
bun run typecheck
bun run build      # dist/client (assets) + dist/tour_operator/index.js (Worker)
```

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home |
| `/tours` | Tour finder: search, destination, length, style, sort (kept in the URL) |
| `/tours/:slug` | Tour detail: highlights, gallery, itinerary, inclusions, departures, reviews |
| `/book/:slug` | Booking request in three steps; draft kept on this device |
| `/destinations`, `/destinations/:slug` | Regions, best months, tours per region, route map |
| `/reviews` | Rating summary, filters, write a review |
| `/contact` | Enquiry / tailor-made form, office details, FAQ (`#faq`) |
| `/visa` | Visa and entry requirements |
| `/responsible` | Responsible travel and community impact |
| `/stories` | Culture, heritage and trip reports |
| `/trips` | Requested trips (cancel) and saved tours |
| `/styleguide` | Tokens and every component in every state |

## Edit it

- `src/data.ts` holds every string and all seed data: brand, contact
  details, tours, itineraries, destinations, reviews, FAQ, visa, responsible
  travel and stories. Start there.
- `src/lib/images.ts` routes every photograph. The files in `public/images`
  are Afghanistan photographs sourced from Wikimedia Commons and resized for
  the web. Replace them under the same keys and every page picks them up.
- `src/lib/language.tsx` holds the Dari and Pashto translations for the
  interface.
- `src/styles.css` holds the design tokens (colours, radii, shadows, motion).
  `/styleguide` (linked in the footer) shows them all, plus every component.
- `src/shared/` is used by both the pages and the Worker: departure dates
  (computed from today), prices and form validation.
- State lives in `localStorage` (`exploreaf.*` keys): booked trips, saved
  tours, reviews written in this browser and the booking draft.

## The Worker

`src/worker/index.ts` validates every form and returns a reference. Connect
the routes to email, a booking system or a D1 table to keep the requests.

| Route | Returns |
| --- | --- |
| `GET /api/health` | `{ ok: true }` |
| `GET /api/tours/:slug/departures` | the next 10 departures, 404 for an unknown tour |
| `POST /api/bookings` | 201 `{ reference, total, deposit }`, 422 with `fieldErrors`, 400 for bad JSON |
| `POST /api/enquiries`, `/api/reviews`, `/api/subscribe` | 201, 422 or 400 |
| any other `/api/*` | JSON 404 |

No payment is taken anywhere.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.