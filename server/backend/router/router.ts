import type { Express, Request, Response, NextFunction, RequestHandler } from 'express';
import type { Route } from './route.js';

export class MyRouter {
    private readonly app: Express;
    private routes: Route[] = [];

    constructor(app: Express) {
        this.app = app;
    }

    public addRoute(route: Route): this {
        this.routes.push(route);
        return this;
    }

    public addRoutes(routes: Route[]): this {
        this.routes.push(...routes);
        return this;
    }

    public register(): void {
        this.routes.forEach(route => {
            const handlers = [
                ...(route.middlewares || []),
                this.wrapAsyncHandler(route.handler)
            ].flat();

            switch (route.method) {
                case 'GET':
                    this.app.get(route.path, handlers);
                    break;
                case 'POST':
                    this.app.post(route.path, handlers);
                    break;
                case 'PUT':
                    this.app.put(route.path, handlers);
                    break;
                case 'DELETE':
                    this.app.delete(route.path, handlers);
                    break;
                case 'PATCH':
                    this.app.patch(route.path, handlers);
                    break;
                case 'HEAD':
                    this.app.head(route.path, handlers);
                    break;
                case 'OPTIONS':
                    this.app.options(route.path, handlers);
                    break;
                case 'ALL':
                    this.app.all(route.path, handlers);
                    break;
                default:
                    throw new Error(`Unsupported HTTP method: ${route.method}`);
            }
        });
    }

    /**
     * 包装异步处理器，自动捕获错误
     */
    private wrapAsyncHandler(handler: RequestHandler | RequestHandler[]): RequestHandler[] {
        const handlers = Array.isArray(handler) ? handler : [handler];

        return handlers.map(fn => {
            return async (req: Request, res: Response, next: NextFunction) => {
                try {
                    await fn(req, res, next);
                } catch (err) {
                    next(err);
                }
            };
        });
    }
}