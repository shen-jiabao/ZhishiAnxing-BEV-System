import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import { MyRouter } from './router/router.js';
import { getRoutes } from './router/route.js';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app: Express = express();
const PORT: number = 3000;

app.use(cors({
	origin: 'http://localhost:5173',
	methods: ['GET', 'POST', 'PUT', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const router = new MyRouter(app);
router.addRoutes(await getRoutes());
router.register();

app.use('/upload', express.static(path.join(__dirname, 'upload')));

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
	console.error(err);
	res.status(500).json({ error: err.message });
	next();
});

app.listen(PORT, () => {
	console.log(`Server is running at http://localhost:${PORT}`);
});