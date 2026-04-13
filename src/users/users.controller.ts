import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly service: UsersService) {}
    
    @Post()
    salvarUsuario(@Body() dados: any) : any{
        return this.service.salvarUsuario(dados);
    }

    @Get()
    buscarTodosUsuarios() : any{
        return this.service.buscarTodos();
    }

    @Get(":id")
    buscarUsuarioPorId(@Param("id") id: number) : any{
        return this.service.buscarPorId(id);
    }
}
