export const THEME_STORAGE_KEY = "postflow-theme"

/** Runs before the page paints, so a saved dark theme never flashes light. */
export const themeInitScript = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`
