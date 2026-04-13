import { UsersService } from './users.service';
export declare class UsersController {
    private readonly service;
    constructor(service: UsersService);
    salvarUsuario(dados: any): any;
    buscarTodosUsuarios(): any;
    buscarUsuarioPorId(id: number): any;
}
