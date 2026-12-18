# Fa Steeze bi Kitchen – Web Development Capstone

A small website for a local food shop in Aputuogya, Kumasi. Visitors can see the menu, filter it, check if the shop is open and send a message or catering request.

**Live site:** https://bernicemarfo.github.io/capstone-site/

## Pages
- `index.html` – Home: intro, features, opening hours, live open/closed status
- `menu.html` – Menu of 18 dishes and drinks with photos and a category filter (Local, Rice, Grills & snacks, Drinks)
- `contact.html` – Contact form with validation, address

## How it meets the requirements
| Requirement | Where |
|---|---|
| 2+ pages with shared nav bar | 3 pages, same `<nav>` on each |
| Semantic HTML | `header`, `nav`, `main`, `section`, `article`, `aside`, `address`, `footer` |
| Alt text on every image | All `<img>` tags have descriptive `alt` |
| Labelled form inputs | Every input has a `<label for="…">` |
| One external stylesheet | `styles.css` |
| Flexbox / Grid | Flexbox: navbar, hero, contact layout. Grid: feature cards, menu |
| Mobile view | `@media (max-width: 768px)` with hamburger menu |
| 2+ JavaScript features | Menu toggle, saved dark theme (localStorage), menu filter, form validation, open/closed status |

## Run locally
Open `index.html` in a browser. No build step needed.

## Image credits
Food photos are used for this student project only. Credit their original photographers here if your course requires it.
