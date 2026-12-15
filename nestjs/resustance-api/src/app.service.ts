import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'juan valenzuela',
      version: '0.0.1'

    }
  }

  getRegistroAlumnos(): any {
  return {
      nombre: 'Juan',
      apellido: 'Valenzuela',
      carrera: 'Piloto'
    }
  }

  getUsuario(id:string): any {
  return {
      id: id,
      nombre: 'Juan con id',
      apellido: 'Valenzuela',
      carrera: 'Piloto'
    }
  }

  getOrdenes(estado: string, pagado:string): any {
  return {
    estado:estado,
    pagado:pagado
    };
  } 

  crearPerfil(data: any): any {
  return {
    mensaje: "Registro Incluido",
    nombre: data.name,
    apellido: data.apellido,
    edad: data.edad
    };
  } 

  modificarPerfil(data: any, id:string): any {
  return {
    mensaje: "Registro Incluido",
    id:id,
    nombre: data.nombre,
    apellido: data.apellido,
    edad: data.edad
    };
  } 

  modificarEdadPerfil(data: any, id:string): any {
  return {
    mensaje: "Registro Modificadoo",
    id:id,
    nombre: 'Samuel',
    apellido: 'Jackson',
    edad: data.edad
    };
  } 

  borrarPerfil(id:string): any {
  return {
    mensaje: "Registro Eliminado",
    id:id,
    nombre: 'Samuel',
    apellido: 'Jackson',
    edad: 70,
    };
  } 

}
