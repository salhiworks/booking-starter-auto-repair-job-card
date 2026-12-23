# Design: Job Card

Third Bay Motors, a fictional repair shop on Parsons Avenue in Columbus, Ohio. One bay, one lift, one car at a time.

## The idea

People don't know which service they need. They know what the car is doing. So the page asks that, and nothing else, in very large type. Each answer writes itself on a job card, which is the paper a repair shop runs on: what it's doing, which visit that needs, how long it holds the bay, what it costs. The card is not a picture of a form. It is the form, and everything on it goes into the booking.

You stand under your own car. The first screen is the view a driver never gets.

## Colour

| Name | Value | Used for |
| --- | --- | --- |
| Safety yellow | `#ffd100` (`--accent`, the owner's colour) | Book, the tape under the picked line, the copy sheet behind the card, the price wall. Black text on it: 13:1 |
| Card stock | `#fbfbf9` (`--card`) | The job card, its back, the booking window |
| Primer | `#c9cccb` (`--primer`), `#cfd2d5` (`--wall`) | The painted wall. `--wall` is the same paint as the camera saw it, wherever a photograph runs into the page |
| Ink | `#121212` (`--ink`) | Text, the printed lines of the card |
| Steel | `#1d1e20` (`--steel`) | The header and the hour post, matched to the lift |
| Black | `#060606`, `#1f2021` | The call and the key board, matched to their photographs |

Yellow means "this one" or "Book". The price wall is the one place it is allowed to be big.

## Type

- **IBM Plex Sans Condensed**, 700 and 600: headings, the lines, names and prices. Large and tight.
- **IBM Plex Sans**: reading text, 15 px and up.
- **IBM Plex Mono**, 500: only what is typed on the card, and what the visitor types in the booking window.

## Composition

1. **First screen**: the car hangs from the top edge, the question stands on the bare wall under it, the card is clipped to the lift post. The header is the same black as the post, so the two read as one piece of steel.
2. **What a visit costs**: a yellow block wall, six lines painted edge to edge. The whole line is the link.
3. **If it stays for the day**: the hours marked down a steel post, to scale. The empty hours are really empty. While the shop is open, a yellow mark shows the time there now.
4. **One corner of your car**: six parts on a bench in the order they come off, a name and one sentence under each.
5. **We call before we do anything**: a brake rotor in the dark, what we say on the phone, and three things you can say back.
6. **The small print**: the back of the card, punched holes on the other side.
7. **The bay's clear**: the empty bay between its two posts, with the visitor's own card standing where the car goes.
8. **Keys on the hook**, then the foot of the same board.

## The signature: the job card

- State lives in `src/lib/useJobCard.ts` and is shared by the first screen and the empty bay.
- The lines are a real radio group. Arrow keys move the tape. The first line is picked when the page opens, so the card is complete at rest.
- Service, minutes and price come from the engine. The line only names a service; rename it in the dashboard and the card still finds something to book.
- The question on the card has two or three boxes to tick. "Something else" has a field for the visitor's own words.
- Book carries it along: "It's doing this: a warning light. Yellow, flashing. Car: 2014 hatchback."
- The card keeps its size whichever line is picked. It hangs from `--post`, which is where the photograph has the lift post at every width.

## Motion

The tape is pulled across the wall in a third of a second and the new values land on the card like a stamp. A tick is drawn. On the price wall a line turns black under the pointer. Nothing fades up on scroll and nothing loops. With reduced motion everything is simply there.

## Phones and tablets

- Phones: the rear wheel and the lift arm, the question, the six lines, and a slip with the visit, the price and Book, all in the first screen. The rest of the card is a second slip under it. Short phones get a tighter version of the same.
- Tablets keep the composition of the computer, with a taller cut of the photograph.
- The bench is wider than a phone on purpose and slides under the thumb.

## What not to do

- No maker's badge, no recognisable car face, no readable plate. Check lug nuts, calipers, pads and lift arms before using a new picture: drivers don't notice, mechanics do.
- No spanner icons, no checkered flags, no carbon fibre, no speed lines.
- No sentence that promises a result, a certificate or a manufacturer's approval.
- Never print a repair price. The price is for the visit; what is found is quoted on the phone.
- Square corners. Shadows only under paper.

## Changed from the first plan

The plan put the car behind the card. It now hangs from the top edge instead, because that leaves a real wall to write on and puts the visitor under the car. The parts and the prices swapped order with the day: prices come straight after the first screen.

## Review rounds

1. **Composition.** The hint under the lines sat on the edge of the floor. The yellow wall was duller than the buttons, so its paint was lifted to the same yellow. The hand on the torque wrench was cropped away: the picture now stays beside the hours while they pass. The bench heading took four lines and half a screen, now two. "We call before we do anything" ran over the rusty edge of the rotor, so the rotor moved.
2. **Phones, tablets, the demo bar.** The demo bar covered words at three sizes, a price among them. The card now comes apart on phones, with Book on the first slip, and tablets got a full-height first screen with their own cut of the photograph. A sliver of lift post at the edge of the phone was moved out. The posts of the empty bay were outside the phone's frame and came back in.
3. **States.** The card jumped by a line of text between picks; its rows now keep their height. Keyboard focus drew a box through two lines; it now outlines the tape. The hours were cramped beside the picture on tablets, so they stack. The menu icon said nothing when open. Everything touchable on phones is 44 px.
4. **Large screens and booking switched off.** Type and card grow above 1700 px. Without a connected calendar the card says "A look at it" with no empty price boxes, and Book leads to the phone number.
5. **Last look.** "from" beside a starting price was under 12 px on phones and is now 16. "The bay's clear." broke into three lines between the lift posts and is back on two.
