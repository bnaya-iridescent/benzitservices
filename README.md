# benzitservices
Benz IT Services Website

Static multi-page site hosted on GitHub Pages (custom domain in `CNAME`).

## Structure
- `index.html`, `about.html`, `services.html`, `salesforce.html`, `salesforce-solutions.html`, `faq.html`, `contact.html` — pages
- `css/style.css` — shared styles
- `js/main.js` — shared navbar/footer (edit `NAV_LINKS` to change navigation), scroll effects and contact form logic

Link to the contact form with a service pre-selected using `contact.html?service=salesforce`
(also `web`, `it-support`, `it-training`, `software`, `other`).

Preview locally with `python3 -m http.server` and open http://localhost:8000.
