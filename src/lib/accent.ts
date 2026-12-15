// Shared by the server layout (no "use client") and the AccentPicker.
export const ACCENT_STORAGE_KEY = "accent";

/** Runs before first paint (see layout.tsx) so the saved colour never flashes. */
export const accentInitScript = `try{var a=localStorage.getItem("${ACCENT_STORAGE_KEY}");if(a&&a!=="emerald")document.documentElement.dataset.accent=a}catch(e){}`;
