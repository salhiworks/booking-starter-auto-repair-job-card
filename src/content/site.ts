import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Third Bay Motors', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header, on black.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The chosen line, the price wall and every Book button. Text on it is chosen for you.', default: '#ffd100' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The question, the lines a driver can tick, and what each line puts on the job card.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'The question', default: 'What’s it doing?', maxLength: 40, required: true },
        { type: 'text', id: 'hero.intro', label: 'Under the lines', default: 'Pick the closest one. The card says what to book.', maxLength: 110 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book it in', maxLength: 18, required: true },
        {
          type: 'list', id: 'hero.lines', label: 'The lines', itemLabel: 'Line', maxItems: 6,
          fields: [
            { type: 'text', id: 'line', label: 'What the driver says', default: '', maxLength: 28, required: true },
            { type: 'text', id: 'service', label: 'The service it books', help: 'The name of one of your services.', default: '', maxLength: 60, required: true },
            { type: 'text', id: 'say', label: 'What you’d say back', default: '', maxLength: 130 },
            { type: 'text', id: 'ask', label: 'What you’d ask', help: 'Leave empty and the card asks for their own words.', default: '', maxLength: 32 },
            { type: 'text', id: 'answers', label: 'The answers', help: 'Two or three, with a slash between them.', default: '', maxLength: 80 },
          ],
          default: [
            { line: 'Squealing when I brake', service: 'Brake Inspection', say: 'Often the pads telling you they’re low. If it grinds, or the pedal goes soft, don’t drive it. Call us.', ask: 'When does it squeal?', answers: 'First stop of the day / Every stop / In reverse' },
            { line: 'Shaking at speed', service: 'Diagnostic Check', say: 'In your hands it’s usually the front wheels. In the seat it’s usually the back ones.', ask: 'Where do you feel it?', answers: 'In my hands / In the seat / Only when I brake' },
            { line: 'A warning light', service: 'Diagnostic Check', say: 'Steady yellow can wait a few days. Red, or flashing: stop driving and call us.', ask: 'What does it look like?', answers: 'Yellow, steady / Yellow, flashing / Red' },
            { line: 'Won’t start some mornings', service: 'Battery & Charging Check', say: 'Clicking is often just the battery. We measure before we sell you one.', ask: 'What do you hear?', answers: 'Clicking / Slow turning / Nothing at all' },
            { line: 'Nothing, it’s just due', service: 'Oil & Filter Service', say: 'Good. This is the easy kind of visit.', ask: 'When was the last one?', answers: 'This year / Last year / No idea' },
            { line: 'Something else', service: 'Diagnostic Check', say: 'Say it however it comes. “It makes a noise” is a fine start.', ask: '', answers: '' },
          ],
        },
        { type: 'image', id: 'hero.photo', label: 'Picture', help: 'A car on a lift, seen from below, with plain wall under it. The question is written on that wall.', default: { src: '/photos/bay-1440.webp', alt: 'A white hatchback raised on a black two-post lift, seen from underneath, with an empty grey wall below it', width: 1440, height: 853 }, aspectRatio: 1.69 },
      ],
    },
    {
      id: 'services',
      label: 'Prices',
      description: 'The words on the price wall. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', default: 'What a visit costs', maxLength: 40, required: true },
        { type: 'longText', id: 'services.note', label: 'Under the prices', default: 'That’s the visit. If we find something, it gets its own price, parts and labor together, and you hear it before we pick up a tool.', maxLength: 240 },
      ],
    },
    {
      id: 'day',
      label: 'The day',
      description: 'What happens to a car that stays with you for the day.',
      fields: [
        { type: 'text', id: 'day.title', label: 'Heading', default: 'If it stays for the day', maxLength: 40, required: true },
        { type: 'text', id: 'day.note', label: 'Under the timeline', default: 'An ordinary day with one repair. Big jobs take longer, and we say so on the phone.', maxLength: 140 },
        {
          type: 'list', id: 'day.steps', label: 'Moments', itemLabel: 'Moment', maxItems: 8,
          fields: [
            { type: 'text', id: 'time', label: 'Time', help: 'As 8:00 or 15:30 (24-hour). The page prints it your way.', default: '', maxLength: 5, required: true },
            { type: 'text', id: 'title', label: 'What happens', default: '', maxLength: 32, required: true },
            { type: 'text', id: 'text', label: 'One line about it', default: '', maxLength: 110 },
          ],
          default: [
            { time: '8:00', title: 'You hand over the key', text: 'And tell us again, in your own words.' },
            { time: '8:45', title: 'Up it goes', text: 'We look first. Nothing comes off that doesn’t have to.' },
            { time: '9:45', title: 'We call you', text: 'What it is, what it costs, what can wait.' },
            { time: '10:30', title: 'You decide', text: 'Until then your car just sits there.' },
            { time: '13:00', title: 'The repair', text: 'New parts in, old parts in a box for you to see.' },
            { time: '15:30', title: 'Around the block', text: 'Same road, same speed, listening for your noise.' },
            { time: '17:00', title: 'You drive home', text: 'With the card, filled in, saying what we did.' },
          ],
        },
        { type: 'image', id: 'day.photo', label: 'Picture', default: { src: '/photos/wrench-1000.webp', alt: 'Two hands tightening a wheel nut with a long torque wrench', width: 1000, height: 1250 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'parts',
      label: 'The parts',
      description: 'One corner of a car on the bench. The labels are placed for this picture, in this order.',
      fields: [
        { type: 'text', id: 'parts.title', label: 'Heading', default: 'One corner of your car, in the order it comes off', maxLength: 60, required: true },
        { type: 'text', id: 'parts.note', label: 'Beside the heading', default: 'So the words mean something when we call.', maxLength: 90 },
        { type: 'text', id: 'parts.nuts', label: 'Lug nuts', default: 'Hold the wheel on. Tightened by hand, last thing, every time.', maxLength: 90 },
        { type: 'text', id: 'parts.wheel', label: 'Wheel and tire', default: 'If it shakes at speed, we start here.', maxLength: 90 },
        { type: 'text', id: 'parts.caliper', label: 'Caliper', default: 'The clamp. Your foot squeezes it, from a long way off.', maxLength: 90 },
        { type: 'text', id: 'parts.pads', label: 'Brake pads', default: 'Made to wear out. The squeal is a small steel tab saying they’re low.', maxLength: 90 },
        { type: 'text', id: 'parts.rotor', label: 'Rotor', default: 'What the pads grab. Leave the pads too long and this goes too.', maxLength: 90 },
        { type: 'text', id: 'parts.hub', label: 'Hub and bearing', default: 'What it all spins on. A hum that rises with speed is often this.', maxLength: 90 },
        { type: 'image', id: 'parts.photo', label: 'Picture', help: 'Part of the design: the labels point at the parts in it.', default: { src: '/photos/bench-1800.webp', alt: 'Lug nuts, a wheel, a brake caliper, two brake pads, a rotor and a wheel hub laid out in a row on a grey bench', width: 1800, height: 771 }, aspectRatio: 2.33 },
      ],
    },
    {
      id: 'call',
      label: 'The call',
      description: 'What a phone call from you sounds like.',
      fields: [
        { type: 'text', id: 'call.title', label: 'Heading', default: 'We call before we do anything', maxLength: 40, required: true },
        { type: 'longText', id: 'call.says', label: 'What you say on the phone', default: '“Your front pads are nearly gone. The rotors are still good. The back can wait until spring. Here’s what the front costs, all in.”', maxLength: 220 },
        {
          type: 'list', id: 'call.answers', label: 'What the driver can say', itemLabel: 'Answer', maxItems: 4,
          fields: [
            { type: 'text', id: 'answer', label: 'They say', default: '', maxLength: 28, required: true },
            { type: 'text', id: 'then', label: 'Then', default: '', maxLength: 110, required: true },
          ],
          default: [
            { answer: '“Go ahead.”', then: 'We fix it today, for the price you just heard.' },
            { answer: '“Not now.”', then: 'It goes on the card, and the car goes home with you. If we wouldn’t drive it ourselves, we say so.' },
            { answer: '“Say that again?”', then: 'We say it again. No sighing.' },
          ],
        },
        { type: 'image', id: 'call.photo', label: 'Picture', help: 'Dark on the left: the heading is written there.', default: { src: '/photos/rotor-1440.webp', alt: 'The worn face of a brake rotor, very close, light catching its fine grooves', width: 1440, height: 810 }, aspectRatio: 1.78 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      description: 'The back of the card.',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', default: 'The small print, at a normal size', maxLength: 48, required: true },
        {
          type: 'list', id: 'questions.items', label: 'Questions', itemLabel: 'Question', maxItems: 8,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 70, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 320, rows: 3 },
          ],
          default: [
            { question: 'Do I need to know what’s wrong?', answer: 'No. That’s the job. Tell us what it does, when it does it and whether it’s getting worse.' },
            { question: 'Can I wait for it?', answer: 'For anything under an hour, yes. There are chairs, coffee, and a window onto the bay so you can watch.' },
            { question: 'How do I know I need it?', answer: 'Come and look. We hold the worn part next to a new one, and you’ll see it. If you can’t see it, ask again.' },
            { question: 'Is it all right to drive it to you?', answer: 'If the brake pedal is soft, a red light is on, or something smells of burning, leave it where it is and call. We’ll talk about a tow.' },
            { question: 'Which cars do you work on?', answer: 'Everyday gasoline cars, vans and light trucks. For a hybrid, call first. We don’t open high-voltage systems.' },
            { question: 'Can I bring my own parts?', answer: 'Call us before you buy them. Sometimes that works out fine, and sometimes it’s the wrong part twice.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The empty bay, and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', default: 'The bay’s clear. Bring it in.', maxLength: 48, required: true },
        { type: 'image', id: 'book.photo', label: 'Picture', help: 'Plain wall in the middle: the heading and the card go there.', default: { src: '/photos/empty-1440.webp', alt: 'The repair bay with its two black lift posts, empty', width: 1440, height: 810 }, aspectRatio: 1.78 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', default: 'Keys on the hook', maxLength: 40, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'We’re the low brick building with three roll-up doors. Park in front of the third and leave it unlocked. If you’re early, there’s a slot for keys by the office door.', maxLength: 320 },
        { type: 'image', id: 'visit.photo', label: 'Picture', help: 'Dark in the lower half: the address is written there.', default: { src: '/photos/keys-1440.webp', alt: 'Car keys hanging from a row of steel hooks on a black board, three hooks empty', width: 1440, height: 810 }, aspectRatio: 1.78 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'One car in the bay at a time.', maxLength: 60 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Third Bay Motors · Auto repair on Parsons Avenue, Columbus', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'Tell us what your car is doing and see which visit it needs, how long it takes and what it costs. Book it online. We call before we do anything extra.', maxLength: 170, required: true },
      ],
    },
  ],
});
