import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserController } from "src/controller/UserController";
import { Customer } from "src/entities/Users";
import { UserService } from "src/service/UserService";

@Module({
    imports: [TypeOrmModule.forFeature([Customer])],
    controllers: [UserController],
    providers: [UserService]
})
export class UserModule{}