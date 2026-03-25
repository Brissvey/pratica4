"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ProcesadorArchivos {
    constructor(nombreArchivo, estadoArchivo) {
        this.nombreArchivo = nombreArchivo;
    }
}
// convertirdor de png a jpg
class processadorImagen extends ProcesadorArchivos {
    constructor(nombreArchivo, estadoArchivo) {
        super(nombreArchivo, estadoArchivo);
        this.estadoArchivo = '';
        this.NombreDeArchivoIMG = '';
        this.Validar(nombreArchivo);
    }
    convertir(archivo) {
        let nombreArchivo = archivo.split(".");
        this.NombreDeArchivoIMG = nombreArchivo[0] + ".JPG";
        return this.NombreDeArchivoIMG;
    }
    ;
    Validar(nombreArchivo) {
        let formato = nombreArchivo.split(".");
        if (formato[-1] === "PNG" || formato[-1] === "png") {
            throw new Error("El archivo no se de fromato png");
        }
    }
}
const ImagenesPNG = new processadorImagen("Imagenes.png", "");
console.log(ImagenesPNG.convertir("captura.PNG"));
console.log(ImagenesPNG.convertir("captura.png"));
console.log(ImagenesPNG.convertir("captura.nhe"));
//# sourceMappingURL=clase.js.map