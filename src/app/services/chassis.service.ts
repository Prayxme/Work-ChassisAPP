import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { get } from 'http';

export interface Chassis {
  id?: number;
  serial_number: string;
  image: string;
  uploaded_at?: string;
  chassis_size_type: string;
  plate_number: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChassisService {

private API_URL = 'http://127.0.0.1:8000/api/chassis/';

  constructor(private http: HttpClient) {}

  getChassis(): Observable<Chassis[]> {
  return this.http.get<Chassis[]>(this.API_URL);
  }

  createChassis(chassis: Chassis): Observable<Chassis> {
    return this.http.post<Chassis>(this.API_URL, chassis);
  }
}
