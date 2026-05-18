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
      [0, 0, 0, 0, 0, 0, 0, 0, 0]
    ];
  }

  getNumeroAleatorio(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min);
  }
  getNumeroAleatorioArray(array) {
    return array[this.getNumeroAleatorio(0, array.length 
    -1)];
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
          "|"
      );
    }
    console.log("+-------+-------+-------+");
  }

  verificarPossibilidaesLinhas(linha) {
    let jaForam = [];

    for (let i=0; i < this.tabuleiro[linha].length; i++) {
      if (this.tabuleiro[linha][i] != 0) {
        jaForam.push(this.tabuleiro[linha][i]);
      }
    }
    return jaForam;
  }
  verificarPossibilidaesColuna(coluna) {
      let jaForam = [];

    for (let i=0; i < this.tabuleiro.length; i++) {
      if (this.tabuleiro[i][coluna] != 0) {
        jaForam.push(this.tabuleiro[i][coluna]);
      }
    }
    return jaForam;
  }
  verificarPossibilidaesQuadrante() {
    return [];
  }

  popularTabuleiro() {
    for (let linha_i = 0; linha_i < this.tabuleiro.length; linha_i++) {
      // tudo aqui acontece uma vez por linha
      for (let coluna_i = 0; coluna_i < this.tabuleiro.length; coluna_i++) {
        // tudo aqui acontece no novel de cada item
        const numerosPossivies = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        // resetando possivilidades para preencher a linha
        const l_ = this.verificarPossibilidaesLinhas(linha_i);
        const c_ = this.verificarPossibilidaesColuna(coluna_i);
        const q_ = this.verificarPossibilidaesQuadrante();
        const totalNegados = [...l_, ...c_, ...q_];
        const totalNegadosUnicos = [...new Set(totalNegados)];
        for (let i = 0; i < totalNegadosUnicos.length; i++) {
          const paraRetirar = numerosPossivies.indexOf(totalNegadosUnicos[i]);
          if (paraRetirar == -1) {
            continue;
          }
          numerosPossivies.splice(paraRetirar, 1);
        }
        console.log("na linha ", linha_i, " e na coluna ", coluna_i)
        console.log(numerosPossivies)

        this.tabuleiro[linha_i][coluna_i] =
          this.getNumeroAleatorioArray(numerosPossivies);
      }
    }
  }
}

const tb = new tabuleiro();

tb.popularTabuleiro();
tb.mostrarTabuleiro();
