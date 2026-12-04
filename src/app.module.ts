import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CitasModule } from './citas/citas.module';
import { TipoCitaModule } from './tipo_cita/tipo_citas.module';
import { TipoModule } from './tipo/tipo.module';
import { HistorialClinicoModule } from './historial_clinico/historial-clinico.module';
import {MascotasModule} from "./mascotas/mascotas.module";

process.loadEnvFile?.();

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'oracle',
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        connectString: process.env.DB_CONNECT_STRING,
        extra: {
          configDir: process.env.TNS_ADMIN,
          walletLocation: process.env.TNS_ADMIN,
          walletPassword: process.env.WALLET_PASSWORD,
        },
        autoLoadEntities: true,
        synchronize: false,
      }),
    }),
    TipoModule,
    TipoCitaModule,
    CitasModule,
    HistorialClinicoModule,
    MascotasModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}