import { Component, OnInit } from '@angular/core';
import { FormaPagamento } from '../../models/forma-pagamento.model';
import { Xanoservice } from '../../services/xanoservice';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cards.html',
  styleUrl: './cards.scss',
})
export class Cards implements OnInit {

  formasPagamento: FormaPagamento[]=[];

  constructor(private xanoservice: Xanoservice) {}

  ngOnInit(): void {
    this.xanoservice.getFormaPagamento().subscribe((data) => {
      this.formasPagamento = data;
    });
  }

}
