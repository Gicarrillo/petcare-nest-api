import { Body, Controller, Get, ParseIntPipe, Post, Query, Param, Patch, Delete } from "@nestjs/common";
import {HistorialClinicoService} from "./historial-clinico.service";
import {CreateHistorialDto} from "./dto/create-historial.dto";
import {UpdateHistorialDto} from "./dto/update-historial.dto";
@Controller('historial-clinico')
export class HistorialClinicoController{
    constructor(private readonly service: HistorialClinicoService){}
    @Post()
    create(@Body() dto:CreateHistorialDto){
        return this.service.create(dto);
    }
    @Get()
    findAll(
        @Query('id_cita', new ParseIntPipe({ optional: true }))
        id_cita?: number,
    ) {
        return this.service.findAll(id_cita);
    }
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id:number){
        return this.service.findOne(id);
    }
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id:number, @Body() dto:UpdateHistorialDto){
        return this.service.update(id, dto);
    }
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id:number){
        return this.service.remove(id);
    }
}