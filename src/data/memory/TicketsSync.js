const fs = require("fs");
const path = "./FileSystem/tickets.json"; // defino la ruta donde se guarda el archivo.

//2 parametros. Primero la ruta, segundo que tengo que guardar
if (!fs.existsSync(path)) {
  // chequear si NO ! existe o no la ruta.
  const array = JSON.stringify([]); //en caso de que no crea un array y lo stringuifea. lo pasa a json.
  fs.writeFileSync(path, array); //despues crea la ruta y envia el array.
} else {
  const movies = JSON.parse(fs.readFileSync(path, "utf-8")); // le paso la ruta para leer el archivo y el encoding del idioma de teclado. Devuelven un JSON todos los metodos. Parseo para convertir en objeto
  const movie1 = { title: "Lilo y Stich", place: "hoyts" }; // defino la primer pelicula
  movies.push(movie1); //pusheo esa pelicula
  const movie1String = JSON.stringify(movies, null, 2); //paso las peliculas a formato JSON con stringify y lo guardo en variable
  fs.writeFileSync(path, movie1String); //sobreescribo el archivo.
  //fs.unlinkSync(path) borra el archivo.
}
//chequea si existe un archivo en esa ruta.
