export type API_Auth = {
    access_token: string;
    token_type: string;
    refresh_token: string;
    expires_in: number;
    scope: string;
    organization: string;
    DB_CONFIG: DBConfig;
    jti: string;
}

export type DBConfig = {
    usernameLogged: string;
    companyId: number;
    userId: number;
    registerDbName: string;
    registerDbUrl: null;
    registerDbUsername: null;
    registerDbPassword: null;
    companyName: string;
    configNameDb: null;
}
