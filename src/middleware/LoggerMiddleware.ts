import { Injectable, NestMiddleware } from "@nestjs/common";

@Injectable()
export class LoggerMiddleware implements NestMiddleware{
    use(req: any, res: any, next: (error?: any) => void) {
        const sana = new Date().toLocaleDateString();
        console.log("middle ware ishga tushdi");
        next();
    }
}