# Eden Dental Clinic: demonstration website
Static HTML/CSS/JS. No build step.
## Run locally
Open `index.html` in a browser.
## Replace photographs
Easiest way: copy photos into `assets/images/` using the exact names listed in `assets/images/IMAGES.txt`; they appear automatically, no code changes. Otherwise, each `<div class="ph">` is an image slot. Put licensed photos in `assets/images/`, then replace the div with
`<img src= "name.jpg" alt="Describe the photo" loading="lazy" width="800" height="600">`. Keep the "representative image" notes until real photos of the doctors and clinic are used.
## Update clinic information
Search all `.html` files for `08755032355`, `xyz@gmail.com` and `Shri Krishna Tower`. JSON-LD in each `<head>` also holds the details.
## Change the WhatsApp number
Search for `918755032355` in the HTML files and in `js/script.js`.
## Deploy
GitHub Pages: push the folder, then Settings > Pages > deploy from the main branch root. Netlify: drag the folder onto app.netlify.com/drop.
## Needs clinic approval before publishing
Placeholder email; all photos (representative only); doctor portraits; the Technology page content other than Digital X-Ray; service descriptions; the Google Maps location.
