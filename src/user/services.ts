import { injectable, inject } from 'inversify';
import { PrismaDB } from '../db'
import { UserDto } from './user.dto'
import { plainToClass } from 'class-transformer'
import { validate } from 'class-validator'
import { JWT } from '../jwt';

// UserService类被标记为可注入的，这意味着它可以被Invers 容器管理和注入到其他类中。
// 这通常用于服务类，允许它们在需要时被依赖注入
// 以便在应用程序中实现松耦合和可测试性。
@injectable()
export class UserService {
    constructor(
        @inject(PrismaDB) private readonly PrismaDB: PrismaDB,
        @inject(JWT) private readonly jwt: JWT
    ){

    }
    public async getList() {
        return await this.PrismaDB.prisma.user.findMany()
    }

    public async createUser(user:UserDto) {
        let userDto = plainToClass(UserDto,user);
        const errors = await validate(userDto)
        if(errors.length > 0 ){
            return errors
        }else{
            const result =  await this.PrismaDB.prisma.user.create({
                data:user
            })
            return {
                ...result,
                token: this.jwt.createToken(result) // 生成JWT令牌
            }
        }
    }
}
