export const FORM_ID = "373ab0d28f718ca614658b2b334610fb5a906125c4205519683deeb6e9550a0d";

/**
 * Opens the external web form on demand.
 * - Removes any existing loader script to force re-initialization
 * - Injects a fresh loader with the correct sp-form-id
 * - If API becomes available, calls spforms.open(FORM_ID)
 */
export function openWebForm() {
  const w = window as any;

  // Remove any existing loader instances to avoid no-op re-inits
  document
    .querySelectorAll('script[src*="web.webformscr.com/apps/fc3/build/loader.js"]')
    .forEach((el) => el.parentElement?.removeChild(el));

  // If API is already ready, try opening immediately
  if (w.spforms && typeof w.spforms.open === "function") {
    try {
      w.spforms.open(FORM_ID);
      return;
    } catch {
      // proceed to inject fresh loader
    }
  }

  // Inject fresh loader; most setups auto-init using sp-form-id
  const s = document.createElement("script");
  s.src = "//web.webformscr.com/apps/fc3/build/loader.js";
  s.async = true;
  s.setAttribute("sp-form-id", FORM_ID);
  s.onload = () => {
    if (w.spforms && typeof w.spforms.open === "function") {
      try {
        w.spforms.open(FORM_ID);
      } catch {
        /* ignore */
      }
    }
  };
  document.body.appendChild(s);
}

