import { MiddlewareConsumer, Module, NestMiddleware, NestModule } from "@nestjs/common";
import { UserModule } from "./UserModule";
import { TypeOrmModule } from "@nestjs/typeorm";
import { JwtModule } from "@nestjs/jwt";
import { LoggerMiddleware } from "src/middleware/LoggerMiddleware";

@Module({
    imports: [
        UserModule,
        TypeOrmModule.forRoot({
            type:'postgres',
            host:'localhost',
            port: 5432,
            username: 'postgres',
            password: 'root',
            database: 'test',
            autoLoadEntities: true,
            synchronize: true,
        }),
        JwtModule.register({
            global: true,
            secret: process.env.SECRET_KEY,
            signOptions: {
                expiresIn: '1d'
            },
        })
    ],
    controllers: [],
    providers: [],
})
export class AppModule implements NestModule{
    configure(consumer: MiddlewareConsumer) {
        consumer
        .apply(LoggerMiddleware)
        .forRoutes('*');
    }
}