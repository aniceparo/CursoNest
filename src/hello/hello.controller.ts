import { Controller, Get, Post, Req, Res, Body, HttpCode, Param, ParseIntPipe, ParseBoolPipe, Query, UseGuards } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ValidateuserPipe } from './pipes/validateuser/validateuser.pipe';
import { AuthGuard } from './guards/auth/auth.guard';

@Controller()
export class HelloController {
    @Get('/hello')
    index(@Req() request: Request, @Res() response: Response) {
        console.log(request.url);
        response.status(200).json({ 
            message: 'Hello, World!' });
    }

    @Post('/hello')
    create(@Body() body: any, @Res() response: Response) {
        console.log('POST recibido:', body);
        response.status(200).json({ 
            message: 'Datos recibidos', 
            data: body });
    }

    @Get ('new')
    @HttpCode(201)
    somethingNew() {
        return 'Something new'
    }

    @Get ('notfound')
    @HttpCode(404)
    notFoundPage(){
        return '404 not found'
    }

     @Get ('error')
     @HttpCode(500)
     errorPage(){
        return 'Error Router!!'
    }

    @Get ('ticket/:num')
    getNumber(@Param('num',ParseIntPipe) num:number){
        //console.log(typeof num), 'number'; -> me sale un error en la terminal 
        return num + 14;
    }


    @Get('active/:status')
    isUserActive(@Param('status',ParseBoolPipe) status: boolean) {
        console.log(typeof status), 'boolean' ;
        return status;
    }

    @Get ('greet')
    @UseGuards(AuthGuard)
    greet(@Query(ValidateuserPipe) query: {name: string, age:number}) {
        console.log(typeof query.age);
        console.log(typeof query.name);
        return `Hello, ${query.name}! You are ${query.age + 10} years old.`}
}