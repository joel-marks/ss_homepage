# Client sign-off: differences from the live site

A plain-English list of every place the new website looks or behaves differently from the current one at susannahstobart.co.uk. Apart from the items marked **wording** below, every word, comma and quote mark has been copied across exactly, including typos. Those are listed separately in ISSUES.md as things to consider fixing later.

Please mark each item **Approved** (keep it) or **Revert** (put it back the old way). Anything here can be changed.

## Wording

### 1. Contact form added to the Contact page (new wording)

**What changed:** The "Get in touch" section now has a form with three fields, "Name", "Email Address" and "Message", and a "Submit" button. It sits to the right of your email, phone and location on a computer, and below them on a phone. There is no new heading. After sending, visitors see a short confirmation; that wording, and any error message, comes from the form service.

**Why:** The current page has no form, so visitors have to open their own email.

**Worth knowing:** What visitors type is handled by OpenSendForm, Joel's form service, and Cloudflare runs the "are you human?" check. The new privacy page mentions both: see item 1c.

**Approved / Revert:** ______________________

### 1a. Text about personal details under the form (new wording)

**New:** "We will use your details to respond to your message. Our form system normally deletes its copy once the message has been delivered."

**What changed:** This text now stands under the message box. The human check has its own box under it, always in light colours, and starts only when someone uses the form.

**Why:** It comes with the newest version of the form service, and tells visitors what happens to their details.

**Approved / Revert:** ______________________

### 1b. Names above the boxes, and a hint in the message box (new wording)

**What changed:** "Name", "Email Address" and "Message" now stand above the boxes of the form, not inside them. The empty message box shows a hint in grey: "Please use this form to request contact, don’t disclose personal details." It goes away when someone clicks in the box.

**Why:** The names stay visible while someone types, and the hint asks visitors not to send private details.

**Approved / Revert:** ______________________

### 1c. Privacy page (new wording)

**What changed:** The site has a short privacy page at /privacy/. The line at the bottom of every page now ends "| Privacy", which links to it. The page is not in the menu.

**What it says:** Who owns the site and is responsible for personal details, that the site sets no cookies and does not track visitors, what happens to a message sent with the contact form, and how to ask about personal details or complain.

**Why:** The contact form collects personal details, so visitors should be able to read what happens to them.

**Please check:** The policy is in your name, and you are responsible for it. Please read the whole page.

**Approved / Revert:** ______________________

### 2. Newsletter sign-up removed from the "blog" category page (wording removed)

**What changed:** The blue band at the bottom of susannahstobart.co.uk/category/blog/ has gone. No page links to that address, so few people will have seen it. The text removed is:

> **Stay Updated with Our Latest Insights**
>
> Join our community to receive exclusive updates on speech and language therapy, insightful articles, and practical tips directly to your inbox. Stay informed and inspired with the latest from Susannah Stobart.
>
> Email (the box to type in)
>
> Subscribe (the button)

A hidden "Success!" message that belonged to it has gone too.

**Why:** The form was still connected to the website theme maker's demonstration mailing list. Anyone who signed up never reached you.

**Approved / Revert:** ______________________

### 3. Footer copyright line shortened (wording removed)

**What changed:** The last line on every page now reads "© [year] S. Stobart | web services Joel Marks". The ending "| carbon neutral hosting" has gone, and the year updates itself.

**Why:** The ending described the old hosting.

**Approved / Revert:** ______________________

## Links

### 4. Two links to your other website now work

**What changed:** "Upcoming workshops" (bottom of every page) and "Find out more" (Solution Focused Practice page) now open https://refindyourway.co.uk/training/. The link wording is the same.

**Why:** The address they used no longer exists, so visitors saw an error page. The same old address is also printed in the text of your post "Don’t Worry, Be Happy". That has been left as you wrote it.

**Approved / Revert:** ______________________

### 5. The links at the bottom of the page are now real links

**What changed:** "About", "Read the blog" and the others look the same, but now work with a keyboard, with a screen reader, and when opened in a new tab.

**Why:** On the current site they only imitate links.

**Approved / Revert:** ______________________

### 5a. "Joel Marks" at the bottom of the page is now a link

**What changed:** In the last line on every page, "Joel Marks" opens Joel's LinkedIn profile in a new tab. The wording is the same. The name is white, a little brighter than the rest of the line, and is underlined when pointed at.

**Why:** Joel asked for the web services credit to link to their profile.

**Approved / Revert:** ______________________

## Colours and look

### 6. Slightly darker blue, purple and grey behind white text

**What changed:** The blue of the buttons and blog title bands, and the purple of the top bar and testimonial band, are a little darker. So is the grey band on the Solution Focused Practice page. The footer changes most, from light grey to mid grey. Small blue and purple text, such as links and dates, is darker too. Large headings, borders and most quote marks keep your original blue and purple.

**Why:** White text on the original colours is hard to read for people with low vision, and fails the standard accessibility guideline (WCAG AA).

**This is the change most likely to need your opinion.**

**Approved / Revert:** ______________________

### 7. Quote marks and arrow circles redrawn

**What changed:** The large quote marks beside testimonials, and the arrows in circles on the Solution Focused Practice page, are redrawn: the quote marks use an ordinary text character and the arrows are drawn in CSS (a stem and a chevron in a circle), including the back-to-top button. They look close to the originals but not identical.

**Why:** The originals came from an icon font that the new site does not need to load.

**Approved / Revert:** ______________________

### 8. Text that adjusts to the screen

**What changed:** Headings resize smoothly between phone and computer. On phones they are noticeably larger than now.

**Why:** On a phone, the current page titles are barely bigger than the text below them.

**Approved / Revert:** ______________________

### 9. Links in text are underlined

**What changed:** Links inside paragraphs have an underline as well as the blue colour.

**Why:** Not everyone can tell them apart by colour alone.

**Approved / Revert:** ______________________

### 10. Testimonial names in one style

**What changed:** The names under the testimonials on the Speech and Language Therapy page now all look the same.

**Why:** The current page uses three different styles for them.

**Approved / Revert:** ______________________

### 11. The "blog" category page looks like the main Blog page

**What changed:** susannahstobart.co.uk/category/blog/ now shows the posts as cards in three columns instead of a plain list.

**Why:** So the two pages match.

**Approved / Revert:** ______________________

### 11a. Blog headings use the rounded font

**What changed:** Blog post titles, headings inside posts, the post titles on the Blog page, the "blog" category page and in "Related Posts", and the "Related Posts" heading are now in the soft, rounded font (Quicksand) that the page titles use.

**Why:** The current site sets them in a different, plainer font (Questrial), so they looked out of step with the rest of the headings. Sizes and colours are the same.

**Approved / Revert:** ______________________

### 11b. Blog post text is narrower and centred

**What changed:** On a computer, the text of a blog post (paragraphs, lists, quotes, pictures and the headings inside the post) now sits in a single centred column, about 620 pixels wide. The blue title band with the title and date, the previous/next links and the Related Posts cards keep their full width, as on the current site. On phones and tablets nothing changes.

**Why:** On the current site the text runs the full width of the page, which makes long lines hard to read.

**Approved / Revert:** ______________________

## Getting around

### 12. The menu stays on screen

**What changed:** The grey menu bar stays at the top as you scroll. The purple bar and the logo slide away together when you scroll down, and come back when you scroll up. The page you are on is underlined in the menu.

**Why:** So the menu is always within reach without filling the screen.

**Approved / Revert:** ______________________

### 13. Your contact details are in the phone menu

**What changed:** On a phone, the menu also lists your email, phone number and location.

**Why:** On the current site they sit behind a second menu button that is almost invisible.

**Approved / Revert:** ______________________

### 14. "Back to top" button

**What changed:** After about one screen of scrolling, a round button appears at the bottom right that returns you to the top.

**Why:** Handy on long pages. It matches refindyourway.co.uk.

**Approved / Revert:** ______________________

## Images

### 15. Descriptions added to images

**What changed:** Every meaningful image has a short written description, which only screen readers and search engines use.

**Why:** The current site has none, which shuts out blind visitors.

**Please review** the list in docs/alt-text-review.md, especially the descriptions of you.

**Approved / Revert:** ______________________

### 16. A website icon

**What changed:** Browser tabs and phone bookmarks now show the two speech bubbles from your logo.

**Why:** The current site has no icon.

**Approved / Revert:** ______________________

### 17. Three blog pictures are missing

**What changed:** "‘Let’s Get Loud’" has lost one picture and "Finding a ‘Bridge Over Troubled Waters’" two. The posts read normally, with no gap.

**Why:** The files no longer exist on the old website. If you still have them, please send them to Joel: `LOUD-jpg-copy.jpg`, `Rushing-water.jpg` and `Stepping-stones.jpg`.

**Send pictures / Leave out:** ______________________

## A suggestion

### 18. Descriptions for search engines

No page has the short summary that Google can show under a search result. Nothing has been added, because it would be new wording. If you would like some, Joel can add them.

---

*Prepared 2026-12-18. To change anything, tell Joel the item number.*
