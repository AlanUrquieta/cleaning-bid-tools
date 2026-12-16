# Free-site release checklist

Run before publishing a change to the public site. These checks require no paid services.

- Open the homepage and walkthrough page on desktop and mobile.
- Confirm navigation works in both directions and the estimator loads without console errors.
- Confirm the default estimate is $1,000 per month and invalid inputs cannot be copied.
- Check print preview for the walkthrough and verify entered notes are visible.
- Verify robots.txt points to sitemap.xml and both free pages are listed.
- Confirm paid products remain unavailable until approved checkout and secure fulfillment are ready.
- Confirm no paid downloads, credentials, or customer data are present in the public asset directory.
- After deployment, repeat the checks against the actual public URL; a repository commit is not deployment evidence.

## Source verification

On 2026-12-16, six static checks passed against the retrieved source: two internal navigation links, two sitemap entries, the robots sitemap reference, and the disabled paid-sales notice. Browser, print, and deployed-site checks were not performed.
