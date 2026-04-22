import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/principal/header/header';
import { Main } from './components/principal/main/main';
import { SobreMi } from './components/principal/sobre-mi/sobre-mi';
import { Experiencia } from './components/principal/experiencia/experiencia';
import { Habilidades } from './components/principal/habilidades/habilidades';
import { Proyectos } from './components/principal/proyectos/proyectos';
import { Contacto } from './components/principal/contacto/contacto';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Main, SobreMi, Experiencia, Habilidades, Proyectos, Contacto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'portafolio';
}
