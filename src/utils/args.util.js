import { Command } from "commander";

const args = new Command();

// Si estamos ejecutando tests, NO procesamos argumentos
if (process.env.NODE_ENV !== "test") {
  args.option("-p <port>", "port", 8080);
  args.option("--env <env>", "environment", "prod");
  args.option("--persistence <pers>", "persistence", "mongo");

  args.parse();
} else {
  // Valores por defecto durante los tests
  args.opts = () => ({
    port: 8080,
    env: "test",
    persistence: "memory",
  });
}

export default args.opts();
