import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Categories } from './categories.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriesService {
    
    constructor(@InjectRepository(Categories) 
        private readonly repo:  Repository<Categories>
    ) {}

    salvarCategories(dados: any): any{
        return this.repo.save(dados);
    }
    
    buscarTodos(): any{
        return this.repo.find();
    }

    buscarPorId(id: number): any{
        return this.repo.findOne({ where: {id: id} });
    }
}
