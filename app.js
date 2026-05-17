class tabuleiro {
  constructor() {
    this.tabuleiro = [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ];
  }

  mostrarTabuleiro() {
    for (let i = 0; i < this.tabuleiro.length; i++) {
      const linha = this.tabuleiro[i];
      if (i % 3 == 0) {
        console.log("+-------+-------+-------+");
      }
      console.log(
        "|" +
          " " +
          linha[0] +
          " " +
          linha[1] +
          " " +
          linha[2] +
          " " +
          "|" +
          " " +
          linha[3] +
          " " +
          linha[4] +
          " " +
          linha[5] +
          " " +
          "|" +
          " " +
          linha[6] +
          " " +
          linha[7] +
          " " +
          linha[8] +
          " " +
          "|",
      );
    }
    console.log("+-------+-------+-------+");
  }
}

const tb = new tabuleiro();

tb.mostrarTabuleiro();
