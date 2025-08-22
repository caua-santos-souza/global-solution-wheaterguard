type Alerta = {
    id?: number;
    tipo: string;
    descricao: string;
    cidade: string;
    data: string;
}

type Alertas = Alerta[];

export { Alerta, Alertas };