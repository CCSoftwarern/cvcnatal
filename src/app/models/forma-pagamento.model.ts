export interface LinkItem {
  nomeItem: string;
  link: string;
}

export interface FormaPagamento {
  nmformapgto: string;
  texto: string;
  imagem: string;
  links: LinkItem[];
}
