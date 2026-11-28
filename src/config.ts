// The Formspree form ID is the last part of the form's endpoint. For
// https://formspree.io/f/xyzabcde, it's "xyzabcde". Paste it in place of the
// empty string below (or set NEXT_PUBLIC_FORMSPREE_FORM_ID at build time).
// Until it's set, the form is hidden and only the email link shows.
// See README.md for setup steps.
export const FORMSPREE_FORM_ID: string =
  process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || '';

export const EMAIL = 'ahuth@huth.me';
