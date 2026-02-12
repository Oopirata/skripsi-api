interface Config {
    appName: string;
    appPort: number;
    isProduction: boolean;
}

export const config: Config = {
        isProduction: process.env.NODE_ENV === 'production' || false,
        appName: process.env.APP_NAME || '[DEV] Persuratan FSM',
        appPort: parseInt(process.env.PORT || '8080', 10),
    }
;