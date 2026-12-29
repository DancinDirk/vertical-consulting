# Vertical Consulting Inc. website

A static site (HTML, CSS and a little JavaScript) hosted on GitHub Pages. No build step: edit `index.html` and push.

## Inquiry form

Requests are emailed through [FormSubmit](https://formsubmit.co). To change the recipient, edit the address in the form's `action` in `index.html`, publish, then submit the form once. FormSubmit emails that address an activation link; requests are delivered only after it is clicked. FormSubmit also provides a random code that can replace the address in `action` so it isn't visible in the page source.

## Launch checklist

- Change the form recipient and activate it
- Remove the `noindex` line in `index.html`
- Set the custom domain in Settings > Pages
- Update the `og:url` and `og:image` addresses in `index.html`

## Logo

`assets/logo-mark.svg`: vertical bars forming a V, with the last bar rising highest. `assets/favicon.svg` is the version for dark backgrounds.
