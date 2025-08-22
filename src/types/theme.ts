export type ThemeType = {
  nome: string;
  cores: {
    fundo: string;
    wheather: string;
    cartao: string;
    fundoAlternativo: string;
    fundoSettings: string;
    borda: string;
    bordaDivisoria: string;
    bordaInput: string;
    foco: string;
    primaria: string;
    secundaria: string;
    texto: string;
    textoSecundario: string;
    textoCinza: string;
    textoCinzaClaro: string;
    textoBranco: string;
    hoverFundo: string;
    verde: string;
    vermelho: string;
    amarelo: string;
    sombra: string;
    overlay: string;
    [key: string]: string; 
  };
  fontes: {
    regular: string;
    negrito: string;
    semiNegrito: string;
    medio: string;
    [key: string]: string;
  };
};