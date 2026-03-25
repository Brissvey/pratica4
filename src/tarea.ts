abstract class ProcesadorTexto {
    abstract convertir(texto: string): string;
}

class ConvertirMinusculas extends ProcesadorTexto {
    public convertir(texto: string): string {
        return texto.toLowerCase();
    }
}

const convertir = new ConvertirMinusculas();

console.log(convertir.convertir("MI NOMBRE ES BRISSVEY"));