import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Users } from './users.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {

    constructor(@InjectRepository(Users) 
        private readonly repo:  Repository<Users>
    ) {}

    salvarUsuario(dados: any): any{
        return this.repo.save(dados);
    }

    buscarTodos(): any{
        return this.repo.find();
    }

    buscarPorId(id: number): any{
        return this.repo.findOne({ where: {id: id} });
    }
}
