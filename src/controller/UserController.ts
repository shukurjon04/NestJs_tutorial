import { Body, Controller, Get, Post } from "@nestjs/common";
import { UserDto } from "src/dto/User";
import { UserService } from "src/service/UserService";

@Controller('api')
export class UserController {


    constructor(private userService: UserService) {}

    @Post('user')
    createUser(@Body() user: UserDto) {
       return this.userService.createUser(user);
    }

    @Get('users')
    getAllUsers(){
        return this.userService.getAllUsers();
    }

    

}