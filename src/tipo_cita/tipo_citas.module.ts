import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoCita } from './entities/tipo_cita.entity';
import { TipoCitaController } from './tipo_citas.controller';
import { TipoCitaService } from './tipo_cita.service';

@Module({
  imports: [TypeOrmModule.forFeature([TipoCita])],
  controllers: [TipoCitaController],
  providers: [TipoCitaService],
  exports: [TypeOrmModule],
})
export class TipoCitaModule {}