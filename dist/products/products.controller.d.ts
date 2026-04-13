import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly service;
    constructor(service: ProductsService);
    salvarProduto(dados: any): any;
    buscarTodosProdutos(): any;
    buscarProdutoPorId(id: number): any;
}
