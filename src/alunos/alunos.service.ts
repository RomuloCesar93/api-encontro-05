import { Injectable } from '@nestjs/common';

@Injectable()
export class AlunosService {
     private readonly  alunos = [
        {id: 1, nome: 'Romulo'},
        {id: 2, nome:'Mara'},
        {id:3, nome:'Dante'}

    ];
    listar(){
        return this.alunos
    }
}
   

