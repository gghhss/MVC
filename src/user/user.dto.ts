import { IsNotEmpty } from "class-validator";
import { Transform } from "class-transformer";

export class UserDto {
  @IsNotEmpty({ message: "名称必填" })
  @Transform((user)=>user.value.trim())
  name: string;

  @IsNotEmpty({ message: "邮箱必填" })
  email: string;
}
