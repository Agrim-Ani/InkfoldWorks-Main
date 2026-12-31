interface ImportMetaEnv {
  /** Where the contact form posts, e.g. https://api.web3forms.com/submit */
  readonly PUBLIC_FORM_ENDPOINT?: string;
  /** Needed by Web3Forms only. */
  readonly PUBLIC_FORM_ACCESS_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
