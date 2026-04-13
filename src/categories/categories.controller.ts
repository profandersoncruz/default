import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CategoriesService } from './categories.service';

@Controller('categories')
export class CategoriesController {
    constructor(private readonly service: CategoriesService) {}
        
    @Post()
    salvarCategories(@Body() dados: any) : any{
        return this.service.salvarCategories(dados);
    }
    
    @Get()
    buscarTodosCategories() : any{
        return this.service.buscarTodos();
    }

    @Get(":id")
    buscarCategoryPorId(@Param("id") id: number) : any{
        return this.service.buscarPorId(id);
    }
}
