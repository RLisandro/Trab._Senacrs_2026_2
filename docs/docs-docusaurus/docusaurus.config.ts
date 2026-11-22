import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Horizonte Educacional',
  tagline: 'Documentação técnica e guia curricular do portal de Ciências Humanas',
  favicon: 'img/logotipo.png',

  url: 'https://seu-usuario.github.io',
  baseUrl: '/trabalho_senacrs_2026_2/documentacao/',

  organizationName: 'seu-usuario',
  projectName: 'trabalho_senacrs_2026_2',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/seu-usuario/trabalho_senacrs_2026_2/tree/main/docs-docusaurus/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/logotipo.png',
    navbar: {
      title: 'Horizonte Educacional',
      logo: {
        alt: 'Logotipo Horizonte Educacional',
        src: 'img/logotipo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentação',
        },
        {
          href: 'https://seu-usuario.github.io/trabalho_senacrs_2026_2/',
          label: 'Abrir Portal Estático',
          position: 'left',
        },
        {
          href: 'https://github.com/seu-usuario/trabalho_senacrs_2026_2',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Guias do Projeto',
          items: [
            {label: 'Visão Geral', to: '/'},
            {label: 'Arquitetura Estática', to: '/arquitetura-estatica'},
            {label: 'Deploy no GitHub Pages', to: '/deploy-github-pages'},
          ],
        },
        {
          title: 'Disciplinas',
          items: [
            {label: 'História', to: '/disciplinas/historia'},
            {label: 'Filosofia', to: '/disciplinas/filosofia'},
            {label: 'Sociologia', to: '/disciplinas/sociologia'},
            {label: 'Geografia Humana', to: '/disciplinas/geografia'},
          ],
        },
        {
          title: 'Acessibilidade & Código',
          items: [
            {label: 'VLibras e Acessibilidade', to: '/acessibilidade-vlibras'},
            {
              label: 'Repositório GitHub',
              href: 'https://github.com/seu-usuario/trabalho_senacrs_2026_2',
            },
          ],
        },
      ],
      copyright: '© 2026 Horizonte Educacional — Documentação publicada com Docusaurus.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'powershell', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
