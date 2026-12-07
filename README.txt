DISPATCH WEBSITE - GITHUB PAGES UPLOAD
======================================

1. UPLOAD
   Unzip this file first. Then, in your GitHub repository (main branch, root),
   upload EVERYTHING inside the unzipped folder, including the "images" folder.
   Keep the folder name "images" exactly. Replace files when GitHub asks.
   (Also delete the old signup_1.html from the repo if it is still there.)

2. TURN ON THE SITE
   Repo > Settings > Pages > Deploy from a branch > main > / (root) > Save.
   Your site: https://YOUR-USERNAME.github.io/YOUR-REPO/

3. LOGIN AND SIGN UP (Firebase - do this before going live)
   Until this is done, every gated page sends visitors to the login page.
   a. console.firebase.google.com > create a project.
   b. Build > Authentication > Get started > turn on Email/Password.
   c. Project settings > add a Web app > copy its config into firebase-config.js
   d. Authentication > Settings > Authorized domains > add YOUR-USERNAME.github.io
   e. Build > Firestore Database > create it (choose Johannesburg if offered).
      Open the Rules tab, DELETE everything in the box, paste the rules in
      step 6 below, and click Publish.

   Pages that need login: load-dispatch, loads-local, loads-outside, load-details,
   list-your-truck, truck-sourcing and all truck-*.html pages.
   Open to everyone: index, news, maps, support, login, signup, add-load
   (add-load is open so companies can post a load without an account;
    drivers reach it from the Add Load tab on the Load Dispatch page).
   NOTE: this is a login gate, not a vault. The page files can still be read by a
   technical visitor, so do not put private data in them.
   To unlock a page, delete its two guard lines just before </head>
   (the "authhide" style and the guard.js script).

4. ADDING AND EDITING LOADS
   Edit loads-data.js only. Each load is one line. Set show:true to display it,
   show:false to hide it. Both loads tables and the booking page update.
   Bookings are sent by the driver to WhatsApp (number set in book-load.html).

4b. ADDING AND EDITING TRUCKS (Truck Sourcing)
   Edit trucks-data.js only. Each truck is one line. The Truck Sourcing page
   (search + Type of truck + Truck company + All Trucks) and every truck
   category page read from it. Fill in "company" so the Truck company filter
   lists that company. Leave it "" for independent owners.

4c. NEWS
   Edit news-data.js only. Each post is one entry (date, category, title,
   summary, body, source link). Newest shows first. The three starter posts are
   based on official ERB and NRFA statements; review or replace them.

5. MAPS PAGE (fuel, tolls, distance, time)
   Edit tolls-data.js when the diesel price or toll rates change.
   Toll plaza positions are approximate; correct them with Google Maps
   coordinates. Always confirm tolls with NRFA Toll Line 700.

FILES
   index, news, maps, support, login, signup .. main pages
   load-dispatch, loads-local, loads-outside ... load pages (tables)
   book-load ................................... booking form (includes truck number plate)
   add-load .................................... "Add Load" form: shippers send a load to your WhatsApp
   truck-*.html, list-your-truck ............... truck pages
   loads-data.js, loads.js, loads.css .......... loads tables (and shared dark styles)
   trucks-data.js, trucks.js .................... truck lists + sourcing filters
   news.html, news-data.js ...................... News page
   tolls-data.js, trip-logic.js ................ maps calculations
   auth.js, guard.js, firebase-config.js ....... login system
   images/dispatch-truck.jpg, logo.png ......... pictures
   data-source.js, site-data.js ................ lets the public pages read the database
   loads-agent.js, submit-load.js .............. checks Add Load form entries and saves them for review

6. ADMIN PANEL (separate website - see dispatch-admin.zip)
   The admin panel is NOT part of this site. It is its own website with its own
   GitHub repository and address, so nothing of it sits in your public files.
   Follow the README inside dispatch-admin.zip to set it up.

   This public site reads loads, trucks and news from the database once you
   have clicked "Import current website data" in the admin. Until then it uses
   the built-in files (loads-data.js, trucks-data.js, news-data.js), so
   nothing breaks.

   IMPORTANT: Firestore needs the rules from the admin README (they let drivers
   read loads and trucks, let only admins change anything, and keep revenue
   private). Publish those rules before you rely on the admin.

   After the import works, the three data files above are still public copies
   of your data. Replace them with empty lists so logged-out visitors cannot
   read them.

LOADS AGENT / ADD LOAD FORM
   The Add Load page now saves what a shipper sends into your database (as a draft
   for you to review in the admin > Loads Agent, or live if you switched Auto upload
   on there). It also keeps the WhatsApp button as a backup. If the database cannot
   be reached, it falls back to WhatsApp only. You MUST publish the new Firestore
   rules from the admin README (they allow strangers to add draft loads only, and
   keep contact details private).
