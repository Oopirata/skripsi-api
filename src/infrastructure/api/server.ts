import { Elysia } from "elysia";

import { routerPersuratan } from "./routes/persuratan-route";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { staticPlugin } from '@elysiajs/static'
import cors from "@elysiajs/cors";
import { authRoutes } from "./routes/auth";
import { swagger } from "@elysiajs/swagger";
import { authMiddleware } from "./middlewares/auth";
import { routerUser } from "./routes/user-route";
import { minioRoutes } from "./routes/minio-route";
import { devRoutes } from "./routes/dev-route";
import { writeFileSync } from 'fs';
import { clearTestRoutes } from "./routes/clear-test-route";
import { lampiranPlugin } from "./routes/lampiran-route";
import { Logger, LoggerLevel } from "../../utils/logger";

export class Server {
    private app: Elysia;



    constructor() {
        this.app = new Elysia()
            .use(cors({
                origin: [
                    'http://194.233.68.174:3000',
                    'http://194.233.68.174:8000',
                    'https://fsm-fe.infidea.dev',
                    'http://194.233.68.174:8000',
                    "http://localhost:8000",
                    'http://26.234.214.145:8000',
                    'http://10.137.58.101:8000',
                    'https://apps-fsm.undip.ac.id',
                    'http://10.137.58.110',
                    'http://10.137.58.110:8000',
                    'http://persuratan.fsm.internal',
                    'http://persuratan-staging.fsm.internal'
                ],
                credentials: true,
                methods: ["DELETE", "GET", "POST", "PATCH", "PUT"],
                allowedHeaders: ['Cookie', 'Content-Type', 'Authorization', 'x-requested-with'],
                exposeHeaders: ['Cookie'],
            }))
            .use(swagger({
                documentation: {
                    info: {
                        title: 'Persuratan API Documentation',
                        version: '1.0.0'
                    }
                }
            }))
            .use(staticPlugin())
        this.configureMiddleware();
        this.configureRoutes();
    }

    private configureRoutes(): void {
        this.app.use(authRoutes);
        this.app.use(authMiddleware)
        this.app.use(routerPersuratan);
        this.app.use(routerUser);
        this.app.use(minioRoutes);
        this.app.use(clearTestRoutes);
        this.app.use(lampiranPlugin);
        if (process.env.NODE_ENV !== 'production') {
            this.app.use(devRoutes);
        }
    }

    private configureMiddleware(): void {
        this.app.onError(({ code, error, set }) => {
            switch (code) {
                case 'NOT_FOUND':
                    set.status = 404
                    return {
                        status: "error",
                        message: error.toString().replace("Error: ", "")
                    }
                case 'INTERNAL_SERVER_ERROR':
                    let errorMessage = error.message;

                    if (error instanceof PrismaClientKnownRequestError) {
                        errorMessage = `Internal Server Error: ${error.code}`;
                    }

                    set.status = 500
                    return {
                        status: "error",
                        message: errorMessage
                    }
            }
        })
    }


    start(options: { PORT?: number } = {}) {
        const port = options.PORT || 3077;
        this.app.listen(port, () => {
            console.log(
                `Persuratan FSM listening on ${port}`
            );
        });
    }
}
