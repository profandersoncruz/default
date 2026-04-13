import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
    constructor(private readonly service: ProductsService) {}
        
    @Post()
    salvarProduto(@Body() dados: any) : any{
        return this.service.salvarProduto(dados);
    }
    
    @Get()
    buscarTodosProdutos() : any{
        return this.service.buscarTodos();
    }

    @Get(":id")
    buscarProdutoPorId(@Param("id") id: number) : any{
        return this.service.buscarPorId(id);
    }
}
