import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    'arquitetura-estatica',
    {
      type: 'category',
      label: 'Disciplinas de Humanas',
      collapsible: true,
      collapsed: false,
      items: [
        'disciplinas/historia',
        'disciplinas/filosofia',
        'disciplinas/sociologia',
        'disciplinas/geografia',
      ],
    },
    'acessibilidade-vlibras',
    'deploy-github-pages',
  ],
};

export default sidebars;
