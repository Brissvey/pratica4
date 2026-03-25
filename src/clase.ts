abstract class ProcesadorArchivos{
    public nombreArchivo: string;
    abstract estadoArchivo: string;

    constructor(nombreArchivo:string,estadoArchivo:string ){
        this.nombreArchivo=nombreArchivo
    }

    abstract convertir(archivo:string): string;
}

// convertirdor de png a jpg
class processadorImagen extends ProcesadorArchivos {
    estadoArchivo = ''
    public NombreDeArchivoIMG = ''
    constructor(nombreArchivo:string,estadoArchivo:string){
        super(nombreArchivo, estadoArchivo)
        this.Validar(nombreArchivo)
    }

    public convertir(archivo:string): string{
        let nombreArchivo:string[]=archivo.split(".");
        this.NombreDeArchivoIMG = nombreArchivo[0]+".JPG"
        return this.NombreDeArchivoIMG
    };

    private Validar(nombreArchivo:string){
        let formato = nombreArchivo.split(".")
        if (formato[-1]=== "PNG" || formato[-1]==="png"){
            throw new Error("El archivo no se de fromato png")
        }
    }
}
const ImagenesPNG = new processadorImagen("Imagenes.png","")
console.log(ImagenesPNG.convertir("captura.PNG"))
console.log(ImagenesPNG.convertir("captura.png"))
console.log(ImagenesPNG.convertir("captura.nhe"))