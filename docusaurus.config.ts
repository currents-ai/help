import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import { sections } from "./sections";

// The preset builds the main section; each other one is a docs plugin of its own.
const mainSection = sections.find((section) => section.id === "default");
const otherSections = sections.filter((section) => section !== mainSection);

const config: Config = {
  title: "Acme Bot Documentation",
  tagline: "Help and Privacy docs at Acme Bot",
  favicon: "img/favicon.ico",

  // Set the production url of your site here
  url: "https://acme.bot",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/help",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "currents-ai", // Usually your GitHub org/user name.
  projectName: "help", // Usually your repo name.

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  trailingSlash: false,

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          path: mainSection.folder,
          routeBasePath: mainSection.path,
          sidebarPath: "./sidebars.ts",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl: 'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          //editUrl:'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        sitemap: {
          //changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ["/tags/**", "/help/blog/**", "/help/markdown-page"],
          filename: "sitemap.xml",
        },
        gtag: {
          trackingID: "G-DWVESMCXRP",
          anonymizeIP: false,
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    ...otherSections.map((section) => [
      "@docusaurus/plugin-content-docs",
      {
        id: section.id,
        path: section.folder,
        routeBasePath: section.path,
        sidebarPath: "./sidebars.ts",
      },
    ]),
    async function myPlugin(context, options) {
      return {
        name: "docusaurus-tailwindcss",
        configurePostCss(postcssOptions) {
          // Appends TailwindCSS and AutoPrefixer.
          postcssOptions.plugins.push(require("tailwindcss"));
          postcssOptions.plugins.push(require("autoprefixer"));
          return postcssOptions;
        },
      };
    },
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/acme-og.png",
    metadata: [
      { name: "algolia-site-verification", content: "FB616763799BBAC4" },
    ],
    navbar: {
      title: "",
      logo: {
        alt: "Acme Bot Logo",
        src: "img/logo.svg",
        srcDark: "img/logo-white.svg",
        href: "https://acme.bot",
        target: "_self",
      },
      items: [
        ...sections.map((section) => ({
          type: "docSidebar",
          docsPluginId: section.id,
          sidebarId: "docs",
          label: section.label,
          position: "left" as const,
        })),
        {
          href: "https://acme.bot/login",
          label: "Login",
          position: "right",
          target: "_self",
          className: "navbar-login",
        },
        {
          href: "https://acme.bot/login?signup=true",
          label: "Sign up",
          position: "right",
          target: "_self",
          className: "navbar-signup",
        },
      ],
    },
    footer: {
      links: [
        {
          title: "Docs",
          items: [
            { label: "Connectors", to: "/connectors" },
            { label: "Users and permissions", to: "/users-and-permission" },
            ...otherSections.map((section) => ({ label: section.label, to: `/${section.path}` })),
          ],
        },
        {
          title: "Product",
          items: [
            { label: "ACME.BOT", href: "https://acme.bot", target: "_self" },
            { label: "Pricing", href: "https://acme.bot/pricing", target: "_self" },
            { label: "Free tools", href: "https://acme.bot/tools", target: "_self" },
            { label: "Blog", href: "https://acme.bot/blog", target: "_self" },
          ],
        },
        {
          title: "Get help",
          items: [
            { label: "Contact", href: "https://acme.bot/contact", target: "_self" },
            { label: "human@acme.bot", href: "mailto:human@acme.bot" },
            { label: "Discord", href: "https://discord.gg/3mCqnPcz6M" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} FreeText AI Pte. Ltd. All rights reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    algolia: {
      appId: "2NTE2W1V9G", // The application ID provided by Algolia
      apiKey: "cb1e7480aa19f89412b67973b7dac563", // Public API key: it is safe to commit it
      indexName: "acme-docs",
      contextualSearch: true, // Optional: see doc section below

      // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
      externalUrlRegex: "external\\.com|domain\\.com",

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      replaceSearchResultPathname: {
        from: "/help/", // or as RegExp: /\/help\//
        to: "/",
      },

      // Optional: Algolia search parameters
      searchParameters: {},

      // Optional: path for search page that enabled by default (`false` to disable it)
      searchPagePath: false, //'search',

      //... other Algolia params
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
