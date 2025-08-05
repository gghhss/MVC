import { injectable } from "inversify";
import passport from "passport"; // 引入passport用于JWT认证
import jsonwebtoken from "jsonwebtoken"; // 引入jsonwebtoken用于生成和验证JWT
import { Strategy,ExtractJwt } from 'passport-jwt'
@injectable()
export class JWT {
    private secret: string = "guohs123123"; // 定义JWT的密钥，实际应用中应从配置文件或环境变量中获取
    private jwtOptions = {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: this.secret
    }
    constructor() {
        // JWT类的构造函数
        // 可以在这里初始化一些JWT相关的配置或状态
        this.stratagy(); // 调用stratagy方法来配置passport使用JWT策略
    }

    /**
     * 初始化jwt
     */
    public stratagy() {
        // 配置passport使用JWT策略
       const strategy = new Strategy(this.jwtOptions, (payload, done) => {
            done(null, payload) // 验证JWT令牌的回调函数
            // payload是JWT的有效载荷，通常包含用户信息
            // done函数用于将验证结果传递给passport
            // 如果验证成功，调用done(null, payload)
            // 如果验证失败，调用done(err)
        })
        passport.use(strategy)
    }

     /**
     * 
     * @returns 中间件
     */
    static middleware() {
        return passport.authenticate('jwt', { session: false }) // 返回一个passport中间件，用于在Express路由中使用JWT认证
    }

    /**
     * 
     * 生成JWT令牌
     */
    public createToken(payload: object) {
        // 生成JWT令牌
        return jsonwebtoken.sign(payload, this.secret, {expiresIn: '1d' }); // 设置令牌的有效期为1天
    }

    /**
     * 
     * 关联express
     */
    public init () {
        return passport.initialize(); // 初始化passport中间件
    }
}