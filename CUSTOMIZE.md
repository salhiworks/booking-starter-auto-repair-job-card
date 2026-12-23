# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this auto repair shop website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/New_York>
Spelling and currency: <e.g. en-US, USD>
What drivers say when they call you: <e.g. “It pulls to the left”, “The AC blows warm”>
What you tell them before you have seen the car: <e.g. often a stuck caliper; don’t drive it far>
The visits people can book, with minutes and prices: <e.g. a check, an oil service, a brake inspection>
How an ordinary repair day goes at your shop: <e.g. drop off by 8:30, a call before 11, ready by 5>
Which cars you take and which you don’t: <e.g. gasoline and diesel, no hybrids, no motorhomes>
What drivers should do with the key: <e.g. a slot by the office door, hand it to the front desk>
The registration or notice your state asks for: <e.g. a repair shop registration number>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: the question, under the lines, main button, the lines
   - Prices: heading, under the prices
   - The day: heading, under the timeline, moments
   - The parts: heading, beside the heading, lug nuts, wheel and tire, caliper, brake pads, rotor, hub and bearing
   - The call: heading, what you say on the phone, what the driver can say
   - Questions: heading, questions
   - Booking: heading
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page claims no certificate, licence, manufacturer’s approval, warranty, years in business, ratings or reviews. If your state or city requires a registration number or a written estimate notice, add it in your own words before you publish.
- What the card says about each symptom is an everyday first guess, written with “often” and “usually”. Read all six lines and change anything you would not say yourself.
- The lines that tell people to stop driving (a red or flashing light, a soft pedal, a grinding noise) are there on purpose. Keep them or make them stricter.
- The day on the steel post is an example of an ordinary day, and the note under it says that big jobs take longer.
- Which cars you take, whether people can wait, and what you do with parts they bring are example answers.
- Every price is paid at the shop. The page never suggests paying online.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The wall and the booking window list every service in the order of the dashboard. The six lines on the first screen each name one of them, and two lines may name the same one. A line starting with “Good for” in the description is shown only in the booking window.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Each line names the service it books. If you rename a service in the dashboard, change the name in Website → First screen too, or the card falls back to the first service of your list.
- Prices on the wall are for the visit. If you work with fixed prices for whole jobs, rewrite the note under the prices and the “We call” section to match.
- The bench labels are placed for the picture that ships. With a picture of your own, move them in `src/styles/site.css` (`.tagline--nuts` and the five after it).
- If your lift is not black or stands elsewhere in your photograph, set `--post` and `--steel` to match it.
- Add any registration, estimate or warranty notice your state requires. The website does not carry one.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
