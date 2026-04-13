import { Repository } from 'typeorm';
import { Users } from './users.entity';
export declare class UsersService {
    private readonly repo;
    constructor(repo: Repository<Users>);
    salvarUsuario(dados: any): any;
    buscarTodos(): any;
    buscarPorId(id: number): any;
}
