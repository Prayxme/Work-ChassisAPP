import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ChassisService } from '../../services/chassis.service';
import { CommonEngine } from '@angular/ssr/node';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {

  form: FormGroup;
  imagePreview: string | null = null;

  constructor(private fb: FormBuilder, private chassisService: ChassisService) {
    this.form = this.fb.group({
      serial_number: ['', Validators.required],
      chassis_size_type: ['', Validators.required],
      plate_number: ['', Validators.required],
      image: [null, Validators.required]
    });
  }

  onFileChange(event: any) {
    const reader = new FileReader();
    if (event.target.files && event.targer.files.length) {
      const file = event.target.files[0];
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.form.patchValue({
          image: reader.result
        });
        this.imagePreview = reader.result as string;
      };
    }

  }

  get f() {
    return this.form.controls;
  }

  onSubmit() {
    if (this.form.valid) {
      this.chassisService.createChassis(this.form.value).subscribe({
        next: () => {
          alert('Chassis registered successfully!');
          this.form.reset();
          this.imagePreview = null;
        },
        error: (err) => {
          console.error(err);
          alert('An error occurred while saving the chassis.');
        },
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
}


