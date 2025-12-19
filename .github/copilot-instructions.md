# Instrucciones para agentes de IA (Copilot)

Resumen corto
- Proyecto: servidor Express con vistas Handlebars, API REST, y soporte para múltiples backends de persistencia (memory, fs, mongo).
- Objetivo: ayudar a un agente a ser productivo rápidamente (arquitectura, scripts, convenciones y puntos de integración).

Arquitectura y flujo de datos
- Entrada: `server.js` arranca un Express clusterizado y monta el router principal [src/routers/index.router.js](src/routers/index.router.js).
- Rutas: las rutas de API y vistas están separadas en `src/routers/api` y `src/routers/views`.
- Lógica: controladores en `src/controllers/` llaman a servicios en `src/services/` que delegan a repositorios/manager (dao) en `src/data/` o `src/repositories/`.
- Persistencia: `src/data/dao.factory.js` carga dinámicamente managers homologados según `--persistence` (memory, fs, mongo). Cambia persistencia con scripts npm o flags CLI.

Puntos clave de implementación
- DAO factory: `src/data/dao.factory.js` usa import dinámico; cada manager exporta `default` con la misma API (users, products, carts).
- Router custom: `src/routers/CustomRouter.js` y `src/routers/index.router.js` usan un wrapper para crear rutas con roles/handlers (revisar para añadir rutas coherentes).
- Sesiones y auth: session store con `connect-mongo` (config en `server.js` usa `MONGO_URI` y `SECRET_SESSION`) y middleware de `src/middleware` (passport, jwt, etc.).
- Base de datos: conexión via `src/utils/dbConnectMongoose.js` que lee `MONGO_URI` desde `src/utils/env.util.js`.

Variables de entorno relevantes
- Definidas en `src/utils/env.util.js`: PORT, MONGO_URI, SECRET_COOKIE, SECRET_SESSION, SECRET_JWT, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_EMAIL, GOOGLE_PASSWORD.

Scripts y flujos de desarrollo
- `npm run dev`: nodemon sobre `server.js` (modo dev).
- Persistencia desde CLI:
  - `npm run memory` → ejecuta con `--persistence=memory` (puerto 8081).
  - `npm run fs` → ejecuta con `--persistence=fs` (puerto 8082).
  - `npm run argv` → muestra uso de `args.util` para pasar `-p` y `--persistence`.
- Pruebas unitarias: `npm run mocha` (usa `cross-env NODE_ENV=test mocha ./test/mocha/users.test.js`).
- Pruebas de carga: `npm run simplex|complex|flow` usan Artillery; reports con `npm run report`.
- Docker/Kubernetes: `npm run image`, `npm run dockerhub1`, `npm run dockerhub2`, `npm run orq` (aplica `orq.yaml`).

Convenciones y patrones del proyecto
- Namespaces y estructura: `controllers -> services -> repositories/managers` es la cadena de responsabilidad.
- DTOs: hay `dto/` para modelar salidas/entradas; preferir usar DTOs en controladores para normalizar respuestas.
- Middleware: centralizado en `src/middleware/` (errores, validaciones Joi, passport, winston). Usar `errorHandler.mid.js` y `pathHandler.mid.js` para flujos de error.
- Logging: winston middleware está integrado; evitar usar console.log para producción.

Integraciones importantes
- Email: `src/utils/mailing.util.js` y `src/utils/transportemail.js` — revisa `src/routers/index.router.js` para ejemplo de uso (`/nodemailer`).
- Swagger: configurado en `src/utils/swagger.util.js`, montado en `/api/docs`.
- Sessions: store en MongoDB (`connect-mongo`) y claves desde env.

Consejos específicos para un agente
- Para añadir soporte a una nueva entidad: crear manager homologado en `src/data/{memory|fs|mongo}`, actualizar `dao.factory.js` y añadir servicio/controller/router.
- Para cambiar persistencia al ejecutar localmente: usar `npm run fs` o `npm run memory` o pasar `--persistence` via `npm run argv`.
- Para localizar errores de integración: revisar `server.js` (middleware orden), `dao.factory.js` (import dinámico) y `src/utils/env.util.js` (archivo .env que se carga según `--env`).
- Para tests: SIEMPRE asegurar `NODE_ENV=test` para que `args.util` no procese argumentos (esto ya está considerado en el código).

Archivos de referencia rápidos
- Arranque: [server.js](server.js)
- DAO factory: [src/data/dao.factory.js](src/data/dao.factory.js)
- Rutas: [src/routers/index.router.js](src/routers/index.router.js)
- Variables env: [src/utils/env.util.js](src/utils/env.util.js)
- Scripts: [package.json](package.json)

Solicito feedback
- ¿Hay áreas del proyecto donde quiere que amplíe ejemplos concretos (p. ej. añadir una nueva entidad paso a paso)?
- ¿Prefiere las instrucciones en inglés en lugar de español para integrarlas con otros agentes?

Fin.
