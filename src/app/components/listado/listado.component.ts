import { Component } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Chassis, ChassisService } from "../../services/chassis.service";



@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.css'
})
export class ListadoComponent {
  
chassisList: Chassis[] = [];
modalImage: string | null = null;


constructor(private chassisService: ChassisService) {}

ngOnInit(): void {
  
  this.chassisService.getChassis().subscribe({
    next: (data) => {
      this.chassisList = data;
      // console.log('Primera imagen cruda:', this.chassisList[0]?.image);
    },
    error: (err) => {
      console.error('Error al obtener los datos', err);
    }
  });
}

getImageSrc(imageData: string): string {
  if (!imageData) return '';

  // Si ya es una URI base64 válida
  if (imageData.startsWith('data:image/')) return imageData;

  // Detectar tipo por encabezado base64
  const isJpeg = imageData.startsWith('/9j/');
  const isPng = imageData.startsWith('iVBOR');
  const isGif = imageData.startsWith('R0lGOD');
  const mimeType = isJpeg ? 'image/jpeg' : isPng ? 'image/png' : isGif ? 'image/gif' : 'image/webp';

  return `data:${mimeType};base64,${imageData}`;
}


handleImageError(event: Event): void {
  const img = event.target as HTMLImageElement;

  // Evitar bucle infinito
  if (img.dataset['errorHandled']) return;

  img.src = 'assets/img-placeholder.webp';
  console.log(img.src);
  img.dataset['errorHandled'] = 'true';
}

openImageModal(imageUrl: string) {
  this.modalImage = imageUrl;
}

closeModal() {
  this.modalImage = null;
}

verMasFotos(item: any) {
  console.log('Ver más fotos para:', item.serial_number);
}

}


