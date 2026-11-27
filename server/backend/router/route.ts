import type { RequestHandler } from "express";
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS' | 'ALL';
export interface Route {
    path: string;
    method: HttpMethod;
    handler: RequestHandler | RequestHandler[];
    middlewares?: RequestHandler[];
    requiresAuth?: boolean;
}
type RouteNotPath = Omit<Route, 'path'>;

export async function getRoutes(): Promise<Route[]> {
    const myRoutes: Route[] = [];

    const routesDir = await fs.readdir(path.resolve(__dirname, './routes'));

    await Promise.all(routesDir.map(async thisDir => {
        const dirPath = path.join(__dirname, 'routes', thisDir);
        const stat = await fs.stat(dirPath);
        
        if (stat.isDirectory()) {
            const files = await fs.readdir(dirPath);
            
            for (const file of files) {
                if (file.endsWith('.js') || file.endsWith('.ts')) {
                    const filePath = path.join(dirPath, file);
                    const moduleUrl = pathToFileURL(filePath).href;
                    const routeModule = await import(moduleUrl);
                    
                    if (routeModule.default) {
                        const fileName = file.replace(/\.js$/, '').replace(/\.ts$/, '').replace(/\.index$/, '');
                        const routePath = fileName === 'index' 
                            ? `/api/${thisDir}`
                            : `/api/${thisDir}/${fileName}`;
                        myRoutes.push({ path: routePath, ...routeModule.default });
                    }
                }
            }
        }
    }));
    return myRoutes;
}

export function defineRouteConf(route: RouteNotPath): RouteNotPath {
    const defaultRoute: Partial<Route> = {
        requiresAuth: false,
        middlewares: []
    };

    return {
        ...defaultRoute,
        ...route,
        handler: Array.isArray(route.handler) ? route.handler : [route.handler]
    };
}