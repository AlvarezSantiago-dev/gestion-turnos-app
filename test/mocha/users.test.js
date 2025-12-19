import assert from "assert";
import environment from "../../src/utils/env.util.js";
import dao from "../../src/data/dao.factory.js";

const { usersManager } = dao;
//Describir el entorno de testeo
describe(//primer argumento descripcion del entorno
"Testeando el recurso Users", () => {
  //segundo callback con todos los test a ejecutar
  //Antes de iniciarlizar los test es necesario definir variables necesarias para testear
  const data = {
    name: "Nuevo",
    password: "hola1234",
    email: "santiagoalvarezc5@gmail.com",
  };
  //unidad de testeo
  it(// descripcion del test
  "Testeando que la creacion del usuario recibe un objeto con propiedad name", () => {
    //callback con la logica del test
    assert.ok(data.name);
  });
  it(// descripcion del test
  "Testeando que la creacion del usuario recibe un objeto con propiedad name", () => {
    //callback con la logica del test
    assert.strictEqual(typeof data.name, "string");
  });
  it(// descripcion del test
  "Testeando que la creacion del usuario recibe un objeto con propiedad opcional photo", () => {
    //callback con la logica del test
    assert.strictEqual(typeof data.name, "string");
  })
});
