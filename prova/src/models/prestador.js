export class prestador {
     

   id; 
   dieselstore;
   cnpj;
  

   constructor( id, dieselstore, cnpj) {
    this.id = id;
    this.dieselstore = dieselstore;
    this.cnpj = cnpj;

   }
}

module.exports = prestador;