import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { Html5Qrcode } from 'html5-qrcode';
import { FormsModule } from '@angular/forms';
import { ViewChild, ElementRef } from '@angular/core';
import { AlumnoDTO } from '../../models/AlumnoDTO';
import { AlumnoService } from '../../services/alumno.service';

@Component({
  selector: 'app-asistencia-general',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencia-general.html',
  styleUrl: './asistencia-general.css'
})
export class AsistenciaGeneral implements OnInit, OnDestroy {
  isBrowser: boolean;
  scanner!: Html5Qrcode;
  scanning = false;
  qrResult = '';

  alumno!: AlumnoDTO | null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private alumnoService: AlumnoService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {}

  startScanner(): void {
    if (!this.isBrowser) return;
    this.scanning = true;

    setTimeout(() => {
      this.scanner = new Html5Qrcode('reader');

      Html5Qrcode.getCameras().then(cameras => {
        if (cameras.length > 0) {
          const cameraId = cameras[0].id;

          this.scanner.start(
            cameraId,
            { fps: 10, qrbox: { width: 250, height: 250 } },
            (decodedText) => {
              this.qrResult = decodedText;
              console.log("Código QR detectado:", decodedText);

              // Extraer el DNI del URL (último segmento)
              const dni = Number(decodedText.split('/').pop());
              if (!isNaN(dni)) {
                this.alumnoService.getAlumnoByDni(dni).subscribe({
                  next: (data) => {
                    this.alumno = data;
                    console.log('Alumno recibido:', this.alumno);
                  },
                  error: (err) => {
                    console.error('Error obteniendo alumno:', err);
                    this.alumno = null;
                  }
                });
              }

              this.stopScanner(); // opcional
            },
            (errorMessage) => console.warn(`Error escaneando: ${errorMessage}`)
          );
        } else {
          console.error("No se encontraron cámaras.");
        }
      }).catch(err => console.error("Error al obtener cámaras:", err));
    });
  }

  stopScanner(): void {
    if (this.scanner) {
      this.scanner.stop()
        .then(() => {
          this.scanning = false;
          return this.scanner.clear();
        })
        .catch(err => console.error("Error al detener el escáner:", err));
    }
  }

  ngOnDestroy(): void {
    this.stopScanner();
  }

   @ViewChild('tarjetaRef') tarjetaRef!: ElementRef;

  onMouseMove(event: MouseEvent) {
    const tarjeta = this.tarjetaRef?.nativeElement;
    if (!tarjeta) return;

    const rect = tarjeta.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    tarjeta.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  resetTransform() {
    const tarjeta = this.tarjetaRef?.nativeElement;
    if (tarjeta) {
      tarjeta.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  }
  
  enviarAlertas(): void {
  this.alumnoService.enviarAlertas().subscribe({
    next: (resp) => {
      alert('✅ ' + resp); // Puedes usar un toast si tienes uno
    },
    error: (err) => {
      console.error('❌ Error al enviar alertas:', err);
      alert('❌ Ocurrió un error al enviar alertas.');
    }
  });
}

}