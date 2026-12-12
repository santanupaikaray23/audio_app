import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Song {

  constructor(private http: HttpClient) {}

  getSongs() {
    return this.http.get<any[]>(
      'http://localhost:9601/tablesdata'
    );
  }
}