import "reflect-metadata"; // 引入reflect-metadata以支持装饰器元数据
import { InversifyExpressServer } from "inversify-express-utils"; // inversify与express结合的服务器
import { Container } from "inversify"; // inversify的容器
import { UserService } from "./src/user/services"; // 导入UserService
import { User } from "./src/user/controller"; // 导入用户控制器
import express  from "express";
import { PrismaClient } from '@prisma/client'
import {PrismaDB} from './src/db/index'
import { JWT } from "./src/jwt/index"; // 导入JWT类

const container = new Container(); // 创建一个Inversify容器
/**
 * * 将UserService绑定到容器中
 */
container.bind(User).to(User); // 将用户控制器绑定到容器
container.bind(UserService).to(UserService); // 将UserService绑定到容器
/**
 * 封装PrismaClient
 */
container.bind<PrismaClient>('PrismaClient').toFactory(()=>{ // 使用工厂函数创建PrismaClient实例
  return ()=>{
    return new PrismaClient()
  }
})
container.bind(PrismaDB).to(PrismaDB) // 将PrismaDB绑定到容器
container.bind(JWT).to(JWT); // 将JWT类绑定到容器
const server = new InversifyExpressServer(container); // 创建一个InversifyExpress服务器
server.setConfig((app)=>{
  app.use(express.json())
  app.use(container.get(JWT).init()); // 初始化JWT中间件
})
const app = server.build(); // 构建应用程序

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
}); // 启动服务器并监听3000端口
