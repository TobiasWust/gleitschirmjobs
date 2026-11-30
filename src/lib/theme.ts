export type Theme = "myLight" | "myDark";

/** Gleicher Schlüssel und gleiches Format wie der frühere zustand-Store */
export const THEME_STORAGE_KEY = "themeStore";

export function storeTheme(theme: Theme) {
  localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ state: { theme }, version: 0 }));
  document.documentElement.dataset.theme = theme;
}

/** Läuft vor dem ersten Zeichnen, damit der Dark Mode nicht hell aufblitzt */
export const themeScript = `try{var t=JSON.parse(localStorage.getItem("${THEME_STORAGE_KEY}")||"{}").state?.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}`;
