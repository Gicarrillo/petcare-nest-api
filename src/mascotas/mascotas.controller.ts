import { Controller, Query, Body, Post, Get, ParseIntPipe, Patch, Param, Delete } from "@nestjs/common";
import { MascotasService } from "./mascotas.service";
import { CreateMascotaDto } from "./dto/create-mascota.dto";
import { UpdateMascotaDto } from "./dto/update-mascota.dto";

@Controller('mascotas')
export class MascotasController{
    constructor(private readonly service:MascotasService){}
    @Post()
    create(@Body() dto:CreateMascotaDto){
        return this.service.create(dto);
    }
    @Get()
    findAll(@Query('sexo') sexo?:string){
        return this.service.findAll(sexo);
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.service.findOne(id);
    }
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id:number, @Body() dto:UpdateMascotaDto){
        return this.service.update(id,dto);
    }
    @Delete(':id')
    remove(@Param('id',ParseIntPipe) id:number){
        return this.service.remove(id);
    }
}