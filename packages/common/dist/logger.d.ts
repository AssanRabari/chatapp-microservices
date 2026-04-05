import type { Logger, LoggerOptions } from "pino";
type createLoggerOptions = LoggerOptions & {
    name: string;
};
export declare const createLogger: (options: createLoggerOptions) => Logger;
export {};
//# sourceMappingURL=logger.d.ts.map