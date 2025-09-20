import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-noticias',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './noticias.html',
  styleUrls: ['./noticias.css']
})
export class Noticias implements OnInit {
aux: string="";
  noticias = [
    {
      titulo: 'Notícia 1',
      autor: 'João Silva',
      dataPublicacao: '2025-09-19',
      conteudo: 'lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      curtidas: 0,
      comentarios: [] as string[] 
    },
    {
      titulo: 'Notícia 2',
      autor: 'José Souza',
      dataPublicacao: '2025-09-18',
      conteudo: 'lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      curtidas: 0,
      comentarios: [] as string[]  
    },
    {
      titulo: 'Notícia 3',
      autor: 'Julio Cesar',
      dataPublicacao: '2025-09-17',
      conteudo: 'lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      curtidas: 0,
      comentarios: [] as string[] 
    }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  adicionarComentario(index: number, comentario: string): void {
    if (comentario) {
      this.noticias[index].comentarios.push(comentario);
    }
  }

  curtir(index: number): void {
    this.noticias[index].curtidas++;
  }

}
