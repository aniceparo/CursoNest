import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/tasks/dto/create-user.dto';

@Injectable()
export class UsersService {

    private users: any [] = [
        { id: 1, 
         name: 'John Doe', 
         phone: '123-456-7890' },

        { id: 2, 
         name: 'Jane Smith', 
         phone: '098-765-4321' },
    ];

    getUsers() {
        return this.users;
    }

    createUser(user: CreateUserDto){
        this.users.push(user);

        return {
            ...user,
            id: this.users.length + 1
        }
    }
    
}