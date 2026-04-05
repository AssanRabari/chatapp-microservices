import { createLogger } from "../../../../packages/common/src/index";
import type { Logger } from "../../../../packages/common/src/index";

export const logger: Logger = createLogger({ name: "auth-service" });
