import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from './products.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {

    constructor(@InjectRepository(Products) 
        private readonly repo:  Repository<Products>
    ) {}

    salvarProduto(dados: any): any{
        return this.repo.save(dados);
    }
    
    buscarTodos(): any{
        return this.repo.find();
    }

    buscarPorId(id: number): any{
        return this.repo.findOne({ where: {id: id} });
    }
}
