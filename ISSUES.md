# Issues found in the source content

Logged 2026-12-18 during discovery and capture. Per CLAUDE.md rule 2, none of these are fixed in the rebuild; text is reproduced exactly. Deliberate differences between the rebuild and the live site are decisions (CLAUDE.md), not issues. The numbering is stable: add new items at the end.

## Typos and wording

1. **"Solution Focused Pratice"** on /contact/ ("Solution Focused Pratice – @ £70 per hour"): "Pratice" for "Practice", and a stray dash before "@".
2. **"Travel time will be incur an additional pro rata charge."** on /contact/: "will be incur" should be "will incur" (or "will be incurred").
3. **Inconsistent service names.** The nav says "Speech and Language Therapy"; the footer link says "Speech & Language Therapy". The page the nav item opens (/communication/) is titled "SLT" in the browser tab, and /solution-focused-practice/ is titled "SFBT". The homepage and nav also use "Solution Focused Practice" while the "Why Choose Solutions Focused Practice?" heading on that page says "Solutions". Visible text stays verbatim; metadata needs one canonical set of names, to confirm in planning.
4. **Unbalanced quote marks** in a homepage testimonial: the HW testimonial's body opens without a quotation mark ("Susannah Stobart came to us after ... what had happened to him and even made him laugh.”").
5. **Straight versus curly apostrophes in titles.** The post "What's in a Word" has a straight apostrophe in its browser title; the other posts use curly ones.
6. **Footer copyright reads "© 2025"**, so it is already a year old. Only the year may change (rule 1). The line also ends "| carbon neutral hosting" (dropped in the rebuild: CLAUDE.md D15).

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
16. **Two unused uploads** in the media library: `susannah-folder-work.webp` and `iasti-1-150x150-1.png`. Not used in the rebuild; deleted from this repo (CLAUDE.md D21).

## Structure and metadata

17. **Several pages have more than one `<h1>`**: /communication/ ("Communication", "Eating and Swallowing Difficulties"), /solution-focused-practice/ ("Solution Focused Practice", "Why Choose Solutions Focused Practice?"), /contact/ ("Basic Fee Structure", "Get in touch"). The homepage's `<h1>` is the same text as /about/'s. /blog/ and the author archive have no `<h1>`.
18. **Browser titles don't match page names**: Home, About, SLT, SFBT, Contact, BLOG (capitalised), and "blog Archives" and "admin, Author at Susannah Stobart" for the archives.
19. **Two archive pages exist but nothing links to them**: /category/blog/ and /author/admin/ (sitemap only). The author archive exposes the WordPress username "admin".
20. **Duplicated top bar and menu** in the DOM (desktop and mobile copies) means every contact string and nav item appears twice in the text; verify-text will need a `fewer` allowance for them.
21. **Contact details**: the top-bar email and phone are proper `mailto:` and `tel:` links (unlike the other site), and the location links to a Google Maps short link. The contact page repeats them in a block, and the footer has no contact details.
22. **robots.txt** asks crawlers for a 60-second crawl delay (`crawl-delay: 60`) while allowing everything.

## Found during planning, 2026-12-18

23. **A broken inline image in "What’s in a Word".** After "wave was a hand gesture" there is a 15 × 15 image whose `src` is a `blob:` URL left over from the editor, so it has never loaded. It is also the one image on the site with alt text ("Wave Gesture outline"), which corrects #13.
24. **Dead link to the sister site.** https://refindyourway.co.uk/solution-focused-brief-therapy-training/ returns 404 (checked 2026-12-18); the live page there is now https://refindyourway.co.uk/training/. It is the target of the footer's "Upcoming workshops" on every page and of "Find out more" on /solution-focused-practice/, and it is printed as plain text in the post "Don’t Worry, Be Happy".
25. **The newsletter signup on /category/blog/ belongs to nobody here.** Its markup names the Mailchimp account `elegantthemestest`, the Divi demo account, and "Subscribe" is an `<a href="#">`. Addresses entered there do not reach Susannah.
26. **The previous/next link to "What's in a Word" uses a straight apostrophe** (on "Don’t Worry, Be Happy"), while the post's heading and cards use a curly one. Same cause as #5. Kept verbatim.
27. **Low contrast.** White text on the brand surfaces fails WCAG AA for small text: buttons and blue bands 3.61:1, purple top bar and testimonial band 3.73:1, grey feature band 4.08:1, footer 2.68:1, copyright line 2.81:1. Blue and purple small text on white fails by the same ratios. See docs/design-tokens.md §2.
28. **Contact details are hard to reach on a phone.** Below 981px the top bar shows only a second hamburger, blue on purple (1.04:1), with the email, phone and location behind it.
29. **Sideways scrolling on phones** on /category/blog/ in our capture: the page measures 839px wide in a 390px window.
30. **Testimonial attributions are styled inconsistently** on /communication/: "– AC" and "– RB" are bold body text, "– NB" is bold in the heading font and "– BH" is a regular-weight `<h4>`.
31. **One internal link goes somewhere unexpected.** "Speech and Language Therapist" on /solution-focused-practice/ links to `https://www.susannahstobart.co.uk/` (the homepage, with `www`), while the same words on /about/ link to /communication/.

## Found during the build, 2026-12-18

32. **Two dead links repointed (CLAUDE.md D29).** The footer's "Upcoming workshops" and "Find out more" on /solution-focused-practice/ went to the 404 in #24. In the rebuild both go to https://refindyourway.co.uk/training/, with their text unchanged. The address printed in the post "Don’t Worry, Be Happy" is unchanged, and still leads nowhere if a reader types it in.
33. **More typos in the blog posts**, all kept verbatim:
    - "It ain’t what you do…": "result from to damage to the nerves"; "LSVT Loud®is" and "LSVT Loud®clinician", each missing a space.
    - "Finding a ‘Bridge Over Troubled Waters’": "aphasia , apraxia" has a space before the comma; "find ways to best to support".
    - "Don’t Worry, Be Happy": a stray space before the closing quote in "helpful for your Mum? ”"; "‘Scale questions’ are signature of SFBT".
    - "What’s in a Word": "being able remember"; "Lesley Garrett" and then "Lesley Garret"; "my work as a Speech and Language Therapy and Solution Focused practitioner"; the quotation starting "“this one is north of this one" is never closed.
34. **Out-of-date wording in "Don’t Worry, Be Happy".** It says more training dates "are planned for 2025". Kept verbatim.
35. **No short excerpt for the two oldest posts.** The live site never shows "It ain’t what you do…" or "‘Let’s Get Loud’" under "Related Posts", so there was no short version to copy. The rebuild never shows them there either.
36. **The new favicon needs client review** (CLAUDE.md D6). It is the two speech bubbles from `logo-sp-bubbles.png`. At 16px the paler bubble is faint on a light browser tab.

## Deployment

37. Custom domain susannahstobart.co.uk is not verified for joel-marks on GitHub Pages (state: null; TXT: missing). Risk: domain takeover while DNS points at GitHub. MUST be resolved: add TXT _github-pages-challenge-joel-marks.susannahstobart.co.uk in cPanel, then Verify under Profile Settings → Pages. Logged 2026-12-20.
