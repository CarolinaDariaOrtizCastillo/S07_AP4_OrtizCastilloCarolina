import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  user = {
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
  }

  enviarFormulario() {
    if (this.user.nombre && this.user.email && this.user.asunto && this.user.mensaje) {
      alert('Mensaje enviado correctamente 🎉');
      console.log(this.user);

      // limpiar formulario
      this.user = {
        nombre: '',
        email: '',
        asunto: '',
        mensaje: ''
      };
    } else {
      alert('Por favor completa todos los campos');
    }
  }
}
