import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeesModule } from './employees/employees.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    // 1. Cargamos el ConfigModule globalmente para que esté disponible en todo el proyecto
    ConfigModule.forRoot({
      isGlobal: true, 
    }), 

    // 2. Configuración de TypeORM
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.db_host || 'localhost',
      // Usamos parseInt para evitar el error de 'possibly undefined' de forma limpia
      port: parseInt(process.env.db_port || '5432', 10), 
      username: "postgres",
      password: process.env.db_pass,
      database: process.env.db_name,
      entities: [],
      autoLoadEntities: true, // Esto cargará automáticamente Product y Employee
      synchronize: true,      // RECUERDA: Solo usar en desarrollo para crear tablas
    }), 

    EmployeesModule,
    ProductsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}