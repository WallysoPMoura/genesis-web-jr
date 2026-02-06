// itens de navegação
interface navItem {
  module: string
  tool: Array<string>;
  items: Array<item>;
  insertableTool?: string;
  excludeTool?: any;
  primaryKey?: string;
}

export interface item {
  title: string;
  icon?: string;
  link?: string;
  options?: Array<item>;
}

// Itens do menu de navegação do sistema
export const NAV_ITEMS: Array<navItem> = [
  {
    module: 'Start',
    tool: ['000'],
    items: [
      {
        title: 'Quadro de avisos',
        icon: 'fa-brands fa-flipboard',
        link: 'billboard'
      },
      {
        title: 'Atalhos',
        icon: 'fa-solid fa-link',
        link: 'shortcuts',
      },
      {
        title: 'Buscar Ferramentas',
        icon: 'fa-solid fa-magnifying-glass',
        link: 'search',
      },
      {
        title: 'Orçamentos',
        icon: 'fa-regular fa-credit-card',
        link: 'budgets'
      },
      {
        title: 'Compras',
        icon: 'fa-solid fa-cart-shopping',
        link: 'purchases'
      },
      {
        title: 'Contas a receber',
        icon: 'fa-regular fa-credit-card',
        link: 'bills-to-receive'
      },
      {
        title: 'Contas a pagar',
        icon: 'fa-regular fa-credit-card',
        link: 'bills-to-pay'
      },
      {
        title: 'Fluxo de caixa',
        icon: 'fa-solid fa-cash-register',
        link: 'cash-flow'
      },
      {
        title: 'Mensalidade',
        icon: 'fa-regular fa-calendar',
        link: 'monthly-payment'
      },
      {
        title: 'Treinamento',
        icon: 'fa-solid fa-person-walking',
        link: 'training'
      },
      {
        title: 'Backup',
        icon: 'fa-regular fa-hard-drive',
        link: 'backup'
      },
      {
        title: 'Suporte',
        icon: 'fa-solid fa-ticket',
        link: 'support'
      }
    ]
  },
  {
    module: 'Pessoas',
    tool: [],
    items: []
  },
  {
    module: 'Produtos',
    tool: [],
    items: [],
  },
  {
    module: 'Auxiliares',
    tool: [],
    items: []
  },
  {
    module: 'Contábil/Fiscal',
    tool: [],
    items: []
  }
  , {
    module: 'Comercial',
    tool: [],
    items: []
  }
  , {
    module: 'Financeiro',
    tool: ['050101001', '050102001', '050102002','050102003','050102004','050102005','050102006','050102007'],
    items: [
      {
        title: 'Contas a Pagar / Receber',
        options: [
          {
            title: 'Consulta',
            icon: 'fa-solid fa-table-list',
            link: 'fer-050101001'
          }
        ]
      },
      {
        title: 'Lançamentos',
        options: [
          {
            title: 'Dados Gerais',
            link: 'fer-050102001'
          },
          {
            title: 'Cobrança',
            link: 'fer-050102002'
          },
          {
            title: 'Financeiro',
            link: 'fer-050102003'
          }
          ,
          {
            title: 'Comissões',
            link: 'fer-050102004'
          } ,
          {
            title: 'Doctos / Imagens',
            link: 'fer-050102005'
          } ,
          {
            title: 'Histórico',
            link: 'fer-050102006'
          },
          {
            title: 'Observações',
            link: 'fer-050102007'
          }
        ]
      }
    ]
  }
];
