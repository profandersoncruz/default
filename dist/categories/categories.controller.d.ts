import { CategoriesService } from './categories.service';
export declare class CategoriesController {
    private readonly service;
    constructor(service: CategoriesService);
    salvarCategories(dados: any): any;
    buscarTodosCategories(): any;
    buscarCategoryPorId(id: number): any;
}
