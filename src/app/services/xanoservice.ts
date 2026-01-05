import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormaPagamento } from '../models/forma-pagamento.model';

@Injectable({
  providedIn: 'root',
})
export class Xanoservice {

  private apiurl= 'https://x8ki-letl-twmt.n7.xano.io/api:x991x2LW/forma_pagamento';
  
  constructor(private http: HttpClient) {}

  getFormaPagamento(): Observable<FormaPagamento[]> {
    return this.http.get<FormaPagamento[]>(this.apiurl);
  }
  
}
