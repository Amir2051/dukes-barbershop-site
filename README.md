# Duke’s Barber Shop of Albany website concept

An independent SafeNestT concept for the Albany shop. The design and illustrative image are original. Service prices and visit information come from the shop’s published [service list](https://www.dukesbarbershop.com/dukes-barber-shop-services) and [contact page](https://www.dukesbarbershop.com/dukes-barber-shop-contact).

This static site runs with no build step. Open index.html or serve this folder with a static web server. Appointment links call the shop’s published number. The concept does not collect customer data or take payments.

## Hosting

Cloudflare serves the HTTPS preview at dukes.safenestt.com from the hostname-specific Worker in deploy/cloudflare-worker.js. The deployed Worker includes a snapshot of the homepage, stylesheet, and image. For site updates, replace the Worker’s opening html and css string values with JSON-encoded site files, replace img with the base64-encoded WebP, and redeploy the Worker. The preview sends noindex headers and links to the shop’s official website.
