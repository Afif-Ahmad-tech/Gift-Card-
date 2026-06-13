# Animated Love & Friendship Card Maker

A simple JavaScript and CSS website for creating animated love or friendship cards and sharing them with a receiver.

## What It Does

- Lets you design a custom animated card.
- Supports love, friendship, and soft card moods.
- Includes hearts, sparkles, and balloon-style animations.
- Creates a shareable link with the card data inside the URL.
- Shows only the finished card to the receiver when they open the shared link.
- Works as a static website, so no backend or database is required.

## Files

```text
index.html   Main website structure
styles.css   Website styling and card animations
script.js    Card editor, preview, sharing, and receiver-only view
README.md    Project instructions
```

## How To Use Locally

1. Open `index.html` in your browser.
2. Design your card.
3. Click `Copy share link`.
4. Send the copied link to the receiver.

When the receiver opens the shared link, they will only see the animated card, not the editor.

## Deploy On GitHub Pages

1. Create a new GitHub repository.
2. Upload these files to the repository root:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
3. Go to repository `Settings`.
4. Open `Pages`.
5. Under `Build and deployment`, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. Save the settings.
7. Open the GitHub Pages URL after GitHub finishes publishing.

Use that published website to create and copy share links. The receiver must open the published GitHub Pages link, not a local file from your computer.

## Notes

The card information is saved in the URL after `#card=...`. This keeps the project simple and static, but very long messages can make the link longer.

## Customize

You can edit:

- Default card text in `script.js`
- Preset card ideas in `script.js`
- Colors and layout in `styles.css`
- Page title and structure in `index.html`
