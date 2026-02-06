interface environmentItem {
    title: string;
    prefix?: string;
    link?: string;
    children?: Array<environmentItem>;
}

// Itens do menu de ambientes e núcleos do sistema
export const ENVIRONMENT_ITEMS: Array<environmentItem> = [

    {
        title: 'Cadastros', // Ambiente de Cadastro
        prefix: 'CAD',
        children: [
            {
                title: 'Pessoas', // Núcleo de Pessoas
                link: 'fer-020101001',
                children: [
                  {
                    title: 'Classificação de Pessoas', // Núcleo de Pessoas
                    link: '#'
                  }
                ]
            },
            {
                title: 'Produtos',
                link: 'fer-020201001',

            },
            {
                title: 'Auxiliares',
                link: 'fer-062'
            },
            {
                title: 'Comercial'
            },
            {
                title: 'Financeiro',
                link: 'fer-050101001'
            },
            {
                title: 'Contábil',
                link: 'fer-141'
            }
        ]
    },
    {
        title: 'Administrativo',
        prefix: 'ADM',
        children: [
            {
                title: 'Preços',
            },
            {
                title: 'Compras',
            },
            {
                title: 'Cobrança',
            },
            {
                title: 'Manutenção',
            },
            {
                title: 'Contratos',
            }
        ]
    },

    {
        title: 'Comercial',
        prefix: 'COM',
        children: [
            {
                title: 'Vendas',
                link: 'fer-040101001'
            },
            /*
            {
              title: 'CRM - Relacionamento',

            },
            {
              title: 'Televendas'
            },
            {
              title: 'Marketing',
            },
            {
              title: 'Gestão de Vendas'
            }
              */
        ]
    },

    {
        title: 'Financeiro',
        prefix: 'FIN',
        children: [
            {
                title: 'Financeiro'
            }
        ]
    },

    {
        title: 'Contábil/Fiscal',
        prefix: 'CON',
        children: [
            {
                title: 'Fiscal',
            },
            {
                title: 'Contábil',
            },
            {
                title: 'RH',
            },
            {
                title: 'Paineis',
            }
        ]
    },

    {
        title: 'Emissores',
        prefix: 'EMI',
        children: [
            {
                title: 'Administrativo',
            },
            {
                title: 'Comercial',
            },
            {
                title: 'Financeiro',
            },
            {
                title: 'Contábil/Fiscal',
            }
        ]
    },

    {
        title: 'Gerencial',
        prefix: 'CON',
        children: [
            {
                title: 'Parâmetros',
            },
            {
                title: 'Telas',
            },
            {
                title: 'Cadastros Auxiliares',
                link: 'fer-109'
            }
        ]
    },
];
