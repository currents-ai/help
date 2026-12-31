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
          ignorePatterns: ["/tags/**", "/help/blog/**", "/help/markdown-page", "/help/search"],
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

  themes: [
    [
      // Search: the build writes an index of every section, and the browser searches it.
      // Pinned in package.json: newer versions fail on Docusaurus 3.0.0, and newer versions
      // of cheerio, which it uses, need Node 20 while the GitHub workflows run Node 18.
      "@easyops-cn/docusaurus-search-local",
      {
        docsDir: sections.map((section) => section.folder),
        docsRouteBasePath: sections.map((section) => section.path),
        indexBlog: false,
        hashed: "filename",
      },
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/acme-og.png",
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
  } satisfies Preset.ThemeConfig,
};

export default config;
