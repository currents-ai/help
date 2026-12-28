/**
 * The docs sections. This list builds the pages, the top menu, the footer links
 * and the home page cards, and picks each section's theme.
 *
 * To add a section: make a folder of .md files, then add an entry here.
 * To restyle one: change its `theme`, or edit that file in src/css/themes/.
 */

/** One file per theme: src/css/themes/<name>.css */
export type Theme = "stark" | "highlighter";
export type Icon = "plug" | "users" | "steps" | "audit" | "page";

export type Card = { title: string; text: string; icon: Icon };

export type Section = {
  /** "default" is the main section; Docusaurus requires that name for it. */
  id: string;
  /** Folder with the .md files, at the top of this repo. */
  folder: string;
  /** Address after /help/. */
  path: string;
  /** Name in the top menu. */
  label: string;
  theme: Theme;
  /** Home page card for the whole section. */
  card?: Card;
  /** Or one card per subfolder, by folder name. A subfolder left out gets a plain card. */
  folderCards?: Record<string, Card>;
};

export const DEFAULT_THEME: Theme = "stark";

export const sections: Section[] = [
  {
    id: "default",
    folder: "help",
    path: "/",
    label: "Help",
    theme: "stark",
    folderCards: {
      connectors: { title: "Connectors", text: "Connect the site you publish to.", icon: "plug" },
      "users-and-permission": { title: "Users and permissions", text: "Invite your team and control access.", icon: "users" },
      "free-tools": { title: "Free tools", text: "Check any website without an account.", icon: "page" },
    },
  },
  {
    id: "walkthroughs",
    folder: "walkthroughs",
    path: "walkthroughs",
    label: "Walkthroughs",
    theme: "stark",
    card: { title: "Walkthroughs", text: "Follow one task from start to finish.", icon: "steps" },
  },
  {
    id: "seo-audit",
    folder: "seo-audit",
    path: "seo-audit",
    label: "SEO Audit",
    theme: "highlighter",
    card: { title: "SEO Audit", text: "What each check means and how to fix it.", icon: "audit" },
  },
];
