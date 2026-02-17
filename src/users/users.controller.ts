import { Body, Controller, Post} from '@nestjs/common';
import { Get } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from 'src/tasks/dto/create-user.dto';


@Controller()
export class UsersController {
  constructor (private usersService: UsersService) {}

  @Get('/users')
   getUsers() {
    return this.usersService.getUsers();
  }

  @Post('/users')

  createUser(@Body() user: CreateUserDto) {
    return this.usersService.createUser(user);
  }


}



