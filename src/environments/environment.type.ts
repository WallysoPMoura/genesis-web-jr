export type Environment = {
    production: boolean;

    /**
     * Mostra uma caixa de confirmação ao fechar/recarregar a página
     */
    confirmOnCloseAndReload: boolean;

    API_URL: string;

    CEP_URL: string;
}