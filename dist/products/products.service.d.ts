import { Products } from './products.entity';
import { Repository } from 'typeorm';
export declare class ProductsService {
    private readonly repo;
    constructor(repo: Repository<Products>);
    salvarProduto(dados: any): any;
    buscarTodos(): any;
    buscarPorId(id: number): any;
}
