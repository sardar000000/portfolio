/**
 * Lets other sections pre-select a certificate tab in the Education section.
 * The Education section listens for this event.
 */
export const SELECT_CREDENTIAL = "portfolio:select-credential";

export function selectCredential(id: string): void {
  window.dispatchEvent(new CustomEvent<string>(SELECT_CREDENTIAL, { detail: id }));
}
