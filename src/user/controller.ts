import { controller, httpGet as Get, httpPost as Post } from "inversify-express-utils"; // 使用inversify-express-utils的装饰器来定义控制器和路由
import { UserService } from "./services"; // 导入UserService
import { inject } from "inversify"; // 使用inversify的注入功能
import type { Request, Response } from "express"; // 导入Express的Request和Response类型
import { JWT } from "../jwt";

@controller("/user")
export class User {
    constructor(@inject(UserService) private userService: UserService) {
        // 在构造函数中注入UserService实例
        // 这使得User类可以使用UserService提供的方法和属性
        // 例如，可以在控制器方法中调用userService.getList()来获取用户列表
    
    }

    @Get("/index", JWT.middleware()) // 使用JWT中间件进行认证
    public async getIndex(req:Request,res:Response) {
       let result = await this.userService.getList(); // 调用UserService的getList方法
       res.send(result); // 将结果发送回客户端
    }
    
    @Post("/create")
    public async createUser(req:Request,res:Response) {
        console.log(req.body)
        let result = await this.userService.createUser(req.body); // 调用UserService的createUser方法并返回结果
        res.send(result); // 将结果发送回客户端
    }
}
