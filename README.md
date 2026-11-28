# ahuth.github.io

Personal website at [huth.me](https://huth.me). A statically exported Next.js
app, deployed to GitHub Pages on every push to `main`.

```sh
npm install
npm run dev
```

## Contact form

The contact form posts directly to [Formspree](https://formspree.io), so the
site doesn't need a backend. Until a form ID is configured, the form is hidden
and the contact section shows only the email link.

To set it up:

1. Sign up at formspree.io and verify your email address.
2. Create a new form (the **+** button in the dashboard). Send submissions to
   the address you want inquiries to land in.
3. Copy the form ID from the form's **Integration** tab. For the endpoint
   `https://formspree.io/f/xyzabcde`, the ID is `xyzabcde`.
4. Paste it into `FORMSPREE_FORM_ID` in [`src/config.ts`](src/config.ts),
   commit, and push. (Form IDs aren't secret; they end up in the page either
   way.)
5. In the form's **Settings**:
   - Turn on **Restrict to domain** and set it to `huth.me`, so submissions
     from anywhere else go to spam.
   - Check that reCAPTCHA is off. The form submits with JavaScript and doesn't
     render a reCAPTCHA challenge, so submissions fail if it's on.
6. Send a test message from the live site and confirm it arrives. Check the
   Formspree dashboard if it doesn't, since the first submission may need
   confirming.

What gets submitted: `name`, `email` (used as the Reply-To on notification
emails), `interest`, `message`, and a `subject` like
`huth.me: Technical advisory — Jane Doe`. A hidden `_gotcha` honeypot field
filters out simple bots.

The free plan allows 50 submissions a month.
