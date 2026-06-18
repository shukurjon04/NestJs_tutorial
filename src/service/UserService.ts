import { ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserDto } from "src/dto/User";
import { Customer } from "src/entities/Users";
import { Repository } from "typeorm";
import * as bcrypt from 'bcrypt';
import { JwtService } from "@nestjs/jwt";
import { LoginDto } from "src/dto/LoginDto";
import { emitWarning } from "process";

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(Customer)
        private readonly userRepository: Repository<Customer>,
        private readonly jwtServise: JwtService
    ){}

    async createUser(data: UserDto): Promise<Customer> {
        const existingUser = await this.userRepository.existsBy({
            email: data.email
        })
        if(existingUser){
            console.log(`this ${data.email} alrady exists in database`);
            throw new ConflictException(`this ${data.email} alrady exists in database`);
        }
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        const hashedPassword = await bcrypt.hash(data.password,salt);
        const creatingUser = this.userRepository.create({
            ...data,
            password: hashedPassword
        })
        return  this.userRepository.save(creatingUser);
    }


    async getAllUsers(): Promise<Customer[]>{
        return this.userRepository.find();
    }



    async login(data: LoginDto){
        const user: Customer = await this.userRepository.findOne({
            where:{email: data.email}
        });
        if(!user){
            throw new UnauthorizedException("Email yoki parol noto'g'ri");
        }

        const isPasswordMatching = await bcrypt.compare(data.password , user.password);

        if(!isPasswordMatching){
            throw new UnauthorizedException("parol noto'g'ri");
        }
        const payload = {sub:user.id , email:user.email};
        return{
            message:"muvaffaqiyatli kirdingiz",
            access_token: await this.jwtServise.signAsync(payload)
        }
    }
}