# Jaeden Servantez – Interactive Portfolio

A multi-page student portfolio for CSA 2328 Web Page Development. The site uses semantic HTML, a shared external stylesheet, Flexbox, CSS Grid, responsive media queries, and JavaScript interactions.

## Open the website
1. Keep `index.html`, `hobbies.html`, `contact.html`, `style.css`, `script.js`, and the `images` folder together.
2. Open `index.html` in a browser. No build tools are required.
3. Open the browser Developer Tools Console to see the Part A practice messages.

## Part B – Interactive components
- **B1 – Time-based greeting:** The header greeting changes based on the visitor's local time and includes my name.
- **B2 – Dark mode:** The header button switches the whole portfolio to a dark navy palette, and the preference is remembered after refresh.
- **B3 – Clickable cards:** The four project cards reveal details about my portfolio, responsive layout, hobbies page, and contact form when selected.
- **B4 – Add-to-list:** Visitors can add personal development goals, press Enter to add them, and remove goals individually; blank and duplicate goals are rejected.
- **B5 – Character counter:** The contact message counter updates as someone types and warns when the message reaches 900 of its 1,000 characters.
- **B6 – Contact form thank-you:** After the browser validates the form, a personalized thank-you message includes the visitor's name and selected reason; the form and counter reset.

## Part A – JavaScript practice
The `script.js` file includes the connection message, variables, skills array, function examples, three DOM selectors, and a header click event. These messages can be checked in the browser Console.

## Part C – Bonus challenges completed
- **C1:** Back-to-top button appears after scrolling and smoothly returns the visitor to the top.
- **C2:** Like counter increases each time the visitor clicks the button.
- **C3:** Development goals cannot be added twice, even if capitalization differs.
- **C4:** Opening one project card closes any other open card.
- **C5:** Dark mode preference is saved with localStorage and restored after refresh.

## Testing notes
Test the project cards with a mouse and keyboard, add and remove goals, try a blank goal and a duplicate goal, type into the message field until the counter turns red, and submit the contact form with valid information. Also test required fields and an invalid email address to confirm the browser's built-in validation still appears. The contact form is a front-end class demonstration: it does not send or store messages.

## Files
- `index.html` – portfolio and interactive components
- `hobbies.html` – personal interests
- `contact.html` – contact information
- `style.css` – shared layout, responsive styles, interactive states, and dark palette
- `script.js` – Part A practice, all six required features, and bonus challenges
- `images/profile.jpg` – profile photo

## Responsive breakpoints
- Tablet/medium screens: `max-width: 850px`
- Mobile screens: `max-width: 520px`

## Acknowledgment
I used coding references and assistance to help me understand the JavaScript features. I reviewed the code, adapted the content to my portfolio, and tested the interactions in the browser.
