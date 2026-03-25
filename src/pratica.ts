abstract class ProcesadorDeTexto{
    public Texto: string;
    abstract estadodeTexto: string;

    constructor(Texto:string,estadoArchivo:string ){
        this.Texto=Texto
    }

    abstract convertir(archivo:string): string;
}

// convertirdor de png a jpg
class ProcesadorTexto extends ProcesadorDeTexto {
    estadoArchivo = ''
    constructor(nombreArchivo:string,estadoArchivo:string){
        super(nombreArchivo, estadoArchivo)
        this.Validar(nombreArchivo)
    }

    public convertir(archivo:string): string{
        let nombreArchivo:string =archivo.toLocaleUpperCase();
        return nombreArchivo
    };

    private Validar(nombreArchivo:string){
        let formato = nombreArchivo.split(".")
        if (formato[-1]=== "PNG" || formato[-1]==="png"){
            throw new Error("El archivo no se de fromato png")
        }
    }
}
const ImagenesPNG = new ProcesadorTexto("Imagenes.png","")
console.log(ImagenesPNG.convertir("captura.PNG"))
console.log(ImagenesPNG.convertir("captura.png"))
console.log(ImagenesPNG.convertir("captura.nhe"))