# Duke’s Barber Shop of Albany website concept

An independent SafeNestT concept for the Albany shop. The design and illustrative image are original. Service prices and visit information come from the shop’s published [service list](https://www.dukesbarbershop.com/dukes-barber-shop-services) and [contact page](https://www.dukesbarbershop.com/dukes-barber-shop-contact).

This static site runs with no build step. Open index.html or serve this folder with a static web server. Appointment links call the shop’s published number. The concept does not collect customer data or take payments.

## Hosting

Cloudflare serves the HTTPS preview at dukes.safenestt.com with the hostname-specific route in deploy/cloudflare-worker.js. The worker reads the three public site files from this repository's main branch. HTML, CSS, and image updates can be published by pushing to main. Changes to the worker itself need a separate deploy. The site sends noindex headers and links to the shop's official website.
