import express, { type Application } from "express";
import cors from "cors";
import helmet from "helmet";
import { errorHandler } from "./middleware/error-handler";

export const createApp = (): Application => {
	const app = express();

	app.use(helmet());
	app.use(cors({ origin: "*", credentials: true }));

	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));

	app.use(errorHandler);
	return app;
};
