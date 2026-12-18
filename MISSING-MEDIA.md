# Missing media

Written 2026-12-18. Three images referenced by blog posts could not be retrieved. Each was requested from the uploads root, from the year/month folder given in its URL, and from months 2023/02 to 2023/08; with `-scaled`, `.jpeg` and `.png` variants; and through the Jetpack CDN without its resize query. All returned 404. None is in the WordPress media library (`/wp-json/wp/v2/media` lists only 10 files, all from 2025/06). The live pages still show them only through the CDN's cached resized copy, if at all.

Please download the originals (from the WordPress media library, or Susannah's own files) and add them to `src/assets/images/` under the filename shown.

| Filename | Last known URL | Used on | Usage |
|---|---|---|---|
| `LOUD-jpg-copy.jpg` | https://i0.wp.com/susannahstobart.co.uk/wp-content/uploads/2023/03/LOUD-jpg-copy.jpg?resize=320%2C52 | /2023/03/19/lets-get-loud/ | Image in the post body, rendered at 320 × 52. Live `alt=""`. |
| `Rushing-water.jpg` | https://i0.wp.com/susannahstobart.co.uk/wp-content/uploads/2023/07/Rushing-water.jpg?resize=361%2C239 | /2023/07/25/finding-a-bridge-over-troubled-waters/ | Image in the post body, rendered at 361 × 239. Live `alt=""`. |
| `Stepping-stones.jpg` | https://i0.wp.com/susannahstobart.co.uk/wp-content/uploads/2023/07/Stepping-stones.jpg?resize=502%2C206&ssl=1 | /2023/07/25/finding-a-bridge-over-troubled-waters/ | Image in the post body, rendered at 502 × 206. Live `alt=""`. |

The other four posts have no images.

Checked again 2026-12-18 at the build: still missing. The two posts are published without them, with no placeholder or gap. To add one later, put the file in `src/assets/images/` and an image line in the post's Markdown.
