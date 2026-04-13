import { Categories } from './categories.entity';
import { Repository } from 'typeorm';
export declare class CategoriesService {
    private readonly repo;
    constructor(repo: Repository<Categories>);
    salvarCategories(dados: any): any;
    buscarTodos(): any;
    buscarPorId(id: number): any;
}
