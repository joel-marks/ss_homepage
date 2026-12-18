# Issues found in the source content

Logged 2026-12-18 during discovery and capture. Per CLAUDE.md rule 2, none of these are fixed in the rebuild; text is reproduced exactly. Deliberate differences between the rebuild and the live site are decisions (CLAUDE.md), not issues. The numbering is stable: add new items at the end.

## Typos and wording

1. **"Solution Focused Pratice"** on /contact/ ("Solution Focused Pratice – @ £70 per hour"): "Pratice" for "Practice", and a stray dash before "@".
2. **"Travel time will be incur an additional pro rata charge."** on /contact/: "will be incur" should be "will incur" (or "will be incurred").
3. **Inconsistent service names.** The nav says "Speech and Language Therapy"; the footer link says "Speech & Language Therapy". The page the nav item opens (/communication/) is titled "SLT" in the browser tab, and /solution-focused-practice/ is titled "SFBT". The homepage and nav also use "Solution Focused Practice" while the "Why Choose Solutions Focused Practice?" heading on that page says "Solutions". Visible text stays verbatim; metadata needs one canonical set of names, to confirm in planning.
4. **Unbalanced quote marks** in a homepage testimonial: the HW testimonial's body opens without a quotation mark ("Susannah Stobart came to us after ... what had happened to him and even made him laugh.”").
5. **Straight versus curly apostrophes in titles.** The post "What's in a Word" has a straight apostrophe in its browser title; the other posts use curly ones.
6. **Footer copyright reads "© 2025"**, so it is already a year old. Only the year may change (rule 1). The line also ends "| carbon neutral hosting" (see the inherited-defaults note on footer wording).

## Broken links and non-functional elements

7. **Footer link lists are not links.** "About", "Speech & Language Therapy", "Solution Focused Practice", "Pricing and Contact", "Read the blog" and "Upcoming workshops" are plain `<p>` modules that Divi makes clickable with JavaScript (`et_link_options_data`). They are not `<a>` elements, so they cannot be tabbed to, opened in a new tab, or followed without JS. They point to /about/, /communication/, /solution-focused-practice/, /contact/, /blog/ and an external page respectively.
8. **"Upcoming workshops" leaves the site.** It goes to https://refindyourway.co.uk/solution-focused-brief-therapy-training/, Susannah's other site, with no indication it is a different site.
9. **The footer link "Pricing and Contact" and the nav item "Contact and Fees"** name the same page (/contact/) differently; the page title is just "Contact".
10. **The contact page has no form.** Despite the title "Get in touch", it is text only (email, phone, location). A new OpenSendForm form is planned (docs/form-snippet.html).
11. **A two-line tagline in the header, right-aligned.** "Speech & Language Therapy / Solution Focused Practice" (separated by a `<br>`) sits beside the logo before the menu. It is plain text, not links, and uses "&" where the menu says "and" (see #3).

## Images and media

12. **Staging host in production image URLs.** Every `<img src>` for uploaded images points to `https://susannahstobart.co.uk.joelmarks.se/wp-content/uploads/...` (a development hostname) rather than the real domain. Only the `srcset` attributes are correct. Same Divi-migration fault as on the other site.
13. **No alt text anywhere.** Every `<img>` on the live site has `alt=""`, including the logo and photos that carry meaning.
14. **Three blog images are missing** from the server. See MISSING-MEDIA.md.
15. **No favicon.** `/favicon.ico` returns 200 with an empty body and no icon link is in the head.
16. **Two unused uploads** in the media library: `susannah-folder-work.webp` and `iasti-1-150x150-1.png`.

## Structure and metadata

17. **Several pages have more than one `<h1>`**: /communication/ ("Communication", "Eating and Swallowing Difficulties"), /solution-focused-practice/ ("Solution Focused Practice", "Why Choose Solutions Focused Practice?"), /contact/ ("Basic Fee Structure", "Get in touch"). The homepage's `<h1>` is the same text as /about/'s. /blog/ and the author archive have no `<h1>`.
18. **Browser titles don't match page names**: Home, About, SLT, SFBT, Contact, BLOG (capitalised), and "blog Archives" and "admin, Author at Susannah Stobart" for the archives.
19. **Two archive pages exist but nothing links to them**: /category/blog/ and /author/admin/ (sitemap only). The author archive exposes the WordPress username "admin".
20. **Duplicated top bar and menu** in the DOM (desktop and mobile copies) means every contact string and nav item appears twice in the text; verify-text will need a `fewer` allowance for them.
21. **Contact details**: the top-bar email and phone are proper `mailto:` and `tel:` links (unlike the other site), and the location links to a Google Maps short link. The contact page repeats them in a block, and the footer has no contact details.
22. **robots.txt** asks crawlers for a 60-second crawl delay (`crawl-delay: 60`) while allowing everything.
