# **Dash Portfolio**

this is a react/vite project for a portfolio website inspired by the xbox 360 dashboard specifically the one from 2008 - 2011 (reference attached). use info in attached pdf resume/Users/kenjifahselt/Desktop/Y4/Kenji_Fahselt_Resume_Tech_Consulting.pdf  *IMPLEMENTATION

User flow

1. Boot & Arrival
The Action: A visitor navigates to your portfolio URL.
The Visuals: The screen fades in from black. The sweeping, vibrant green gradient and the glossy grey floor render immediately. Faint, bokeh-style bubbles drift slowly in the background.
The Content: The top-left vertical menu defaults to the first category: "About Me". The center of the screen features a large, glowing green tile that reads "Applied Computing & Data Analytics" with a graduation cap icon, noting your Spring 2027 target. To the right, smaller, faded tiles are stacked in spatial perspective.
The Audio: A gentle, echoing synthetic "swoosh" plays, mimicking the console startup sequence.
2. Vertical Navigation (Changing Categories)
The Action: The visitor presses the Down Arrow (or D-pad Down).
The Visuals:
The top-left text menu shifts upward. "About Me" fades to a smaller, dimmer green font.
"Work Experience" snaps into place as the active item, becoming large, bold, and white, complete with a square bullet point.
The "About Me" cards rapidly fly off-screen to the left, and a new deck of cards flies in from the right to replace them.
The Audio: A sharp, rapid tick sound.
The Content: The new active, center card displays a briefcase icon with the role text
3. Horizontal Carousel (Browsing a Category)
The Action: The visitor wants to see more experience, so they press the Right Arrow (or D-pad Right).
The Visuals:
The Framer Motion spring physics kick in. The Apexiel Inc. card swiftly scales down (e.g., to 85%), dims slightly, and slides to the left edge of the screen.
The next card in the stack pulls forward, scaling up to 100% and catching a glossy white highlight on its top edge. Its reflection on the glossy grey floor becomes sharp.
The Audio: A satisfying, mechanical snap.
The Content: The newly focused card details the timeline and your specific role achievements.
4. Exploring Technical Projects
The Action: The visitor presses the Down Arrow twice to reach a category titled "Cloud & AI Engineering".
The Content Flow:
The first active card features an AI node icon for your "GenAI Agent App," mentioning the 3-phase document intelligence and LangSmith integration.
Pressing Right Arrow snaps to the next card: "Automated Tenant Billing System," highlighting your architecture using Microsoft Azure App Services, Flask, and Redis.
The Action: Another Down Arrow brings the visitor to the "Mobile Development" category.
The Content Flow: The central card displays an iPhone icon, showcasing your SwiftUI Motorsport Tracker and its sensor data pipeline.
5. The "Deep Dive" (Selecting an Item)
The Action: The visitor looks at the bottom left of the screen and sees the sticky gamepad hint: a green circle with a white "A" next to the word "Select". They press Enter (or the 'A' button on a connected gamepad) while hovering over the Motorsport Tracker card.
The Visuals: The background environment darkens by 50%. The active green card expands outwards, morphing into a large, floating modal window—resembling an Xbox marketplace details page.
The Audio: A heavier, deeper clack confirms the selection.
The Content: This expanded view allows for standard vertical scrolling (using the thumbstick or mouse wheel). It houses a detailed write-up of your proof-of-concept, an embedded video demo of the app, and a "View on GitHub" button.
The Escape: The bottom left UI updates to show a red "B" button icon next to the word "Back." Pressing Escape (or 'B') instantly collapses the modal back into its tile form, returning the user to the glossy dashboard.
Tech specs 

To truly sell the Xbox 360 NXE feel, the transitions must be fluid but snappy. 

1.) D-Pad & Spatial Navigation 

For a console UI, you can't rely on standard web-based Tab indexing. You need true spatial navigation that calculates exactly what is to the left, right, up, or down of the currently focused tile. Norigin Spatial Navigation (@noriginmedia/norigin-spatial-navigation): This open-source library allows you to navigate between focusable React components using directional keys. It is purpose-built for Smart TVs and console interfaces, automatically calculating which component should receive focus next when you press a direction on a keyboard or a game console joystick. Fluent UI Gamepad Navigation (@fluentui-contrib/react-gamepad-navigation): If you want to allow users to plug in an actual Xbox controller, this package hooks directly into the browser's Gamepad API to support major gaming controllers. It includes native console behaviors like circular focus routing, which cycles the cursor from the last item in a row seamlessly back to the first. Framer Motion (framer-motion): While the libraries above handle the logic of the D-pad, Framer Motion handles the feel. Standard CSS transitions will feel too floaty. Framer Motion’s spring physics will allow you to dial in the aggressive, weighty snap of the heavy NXE cards sliding and scaling into place. 
2. The Iconic UI Audio 

The NXE dashboard was highly tactile, and the quick, sharp audio clicks were essential for making the menus feel responsive. use-sound: This is a highly popular and intuitive React hook built specifically for integrating web sound effects. Its biggest advantage for an Xbox clone is its support for audio sprites. Since UI sounds (like rapid D-pad ticks and "A" button selects) are extremely short, you can pack all of them into one single audio file and use this hook to trigger specific millisecond timestamps. You can also dynamically adjust the playback rate and volume. react-sounds: This is a great alternative that also uses a simple hook API, but it comes out of the box with an extensive, curated library of ready-to-play UI sound effects. It handles lazy loading automatically, only fetching the audio files when they are needed to keep your initial bundle size lightweight. The Avatar Overlay: use a placeholder avatar section create an AvatarWrapper component positioned absolutely. Tie its X-coordinate to the active card's position so it appears to stand directly to the right of whichever card is currently active, casting a heavy var(--drop-shadow) onto the cards behind it. Keyboard Navigation: Add a useEffect hook in your main layout to listen for keydown events. Map the left/right arrow keys to update the focusedIndex state, and up/down arrows to update the category menu, ensuring the portfolio is entirely navigable without a mouse, just like a console dashboard.**

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/76ac33cf-41d3-4073-9f44-7fe42dbaa960).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
