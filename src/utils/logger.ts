import { AsyncLocalStorage } from "async_hooks";
import { Console } from "console";
import { Elysia } from "elysia";
import { stringify } from "querystring";


interface LogContext {
    className: string;
    methodName: string;
}


export enum LoggerLevel {
    DEBUG,
    WARN,
    INFO,
}

/**
 * 
 * Add logging functionality to async method in class, common
 * use case is to decorate the method in function with this.
 * Why is this decoration needed you may ask? For providing
 * the async context reason. It is a bit weird how async done
 * the function if you need to access the stack you know?
 * simply said this decoration is just a simple injection to
 * extract the current class and method name to log it
 * 
 * example:
 * 
 * ```
 * class A {
 *  
 *  \@WithAsyncLogging()
 *  async doThingAsynchronousely() {
 *      let b = await something();
 * 
 *      Logging.Log(b); // Logging functionality works
 *  }
 * }
 * ```
 */
export function WithAsyncLogging() {
    return function (
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        const className = target.constructor.name;
        
        descriptor.value = function (...args: any[]) {
            // CRITICAL: The run callback must RETURN the promise/value
            return Logger.asyncContext.run(
                { className, methodName: propertyKey },
                () => {
                    // Call original method INSIDE the run callback
                    return originalMethod.apply(this, args);
                }
            );
        };
    };
}

export function WithLogging() {
    return function (
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;
        const className = target.constructor.name;

        descriptor.value = function (...args: any[]) {
            Logger.setContext({ className, methodName: propertyKey });

            try {
                const result = originalMethod.apply(this, args);
                Logger.clearContext();
                return result;
            } catch (err) {
                Logger.clearContext();
                throw err;
            }
        };
    };
}

export abstract class Logger {
    private static use_log = true;
    private static showing: Set<LoggerLevel> = new Set([LoggerLevel.DEBUG, LoggerLevel.WARN, LoggerLevel.INFO]);
    private static mapping = new Map([
        [LoggerLevel.DEBUG, console.debug],
        [LoggerLevel.WARN, console.warn],
        [LoggerLevel.INFO, console.info],
    ]);
    public static asyncContext = new AsyncLocalStorage<LogContext>();
    public static Context = {};

    public static LogAsync(message: any, loggerLevel: LoggerLevel = LoggerLevel.INFO, manualContext?: string) {
        if (!this.use_log) {
            return;
        }

        if (!this.showing.has(loggerLevel)) {
            return;
        }
        
        const context = this.asyncContext.getStore();
        let prefix = context 
        ? `[${context.className}::${context.methodName}]`
        : '[Unknown]';
        
        if (manualContext != undefined) {
            prefix = manualContext;
        }
        
        const logMessage = prefix + ' ' + stringify(message);
        const calls = this.mapping.get(loggerLevel);
        
        if (calls) calls(logMessage, message);
    }

    public static Log(message: any, loggerLevel: LoggerLevel = LoggerLevel.INFO, manualContext?: string) {
        if (!this.use_log) {
            return;
        }

        if (!this.showing.has(loggerLevel)) {
            return;
        }
        
        const context = this.asyncContext.getStore();
        let prefix = context 
        ? `[${context.className}::${context.methodName}]`
        : '[Unknown]';
        
        if (manualContext != undefined) {
            prefix = manualContext;
        }
        
        const logMessage = prefix + ' ' + stringify(message);
        const calls = this.mapping.get(loggerLevel);
        
        if (calls) calls(logMessage, message);
    }

    public static Show(loggerLevel: Array<LoggerLevel>): void;
    public static Show(loggerLevel: LoggerLevel): void;

    public static Show(loggerLevel: LoggerLevel | Array<LoggerLevel>): void {
        if (Array.isArray(loggerLevel)) {
            loggerLevel.forEach(level => this.showing.add(level));
        } else {
            this.showing.add(loggerLevel);
        }
    }

    public static Hide(loggerLevel: Array<LoggerLevel>): void;
    public static Hide(loggerLevel: LoggerLevel): void;

    public static Hide(loggerLevel: LoggerLevel | Array<LoggerLevel>): void {
        if (Array.isArray(loggerLevel)) {
            loggerLevel.forEach(level => this.showing.delete(level));
        } else {
            this.showing.delete(loggerLevel);
        }
    }

    public static setContext(context: any) {
        this.Context = context;
    }

    public static clearContext() {
        this.Context = {};
    }

}

export const loggerPlugin = new Elysia({ name: 'logger' })
    // Global logger available everywhere
    .decorate('Logger', Logger)
    // Route-specific logger with auto context
    .derive(
        { as: 'global' }, 
        ({ request, path, Logger }) => {
        const context = `[${request.method} ${path}]`;
        return {
            log: (message?: any, logLevel?: LoggerLevel) => Logger.Log(message, logLevel, context)
        };
    });

export type LoggerPlugin = typeof loggerPlugin;