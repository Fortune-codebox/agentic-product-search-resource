import sequelize from "../config/database.js";
import { migrator, seeder } from "../config/umzug.js";

const action = process.argv[2];

async function main() {
  await sequelize.authenticate();
  console.log("Migrations:", (await migrator.migrations()).map(m => m.name));
  console.log("Seeders:",   (await seeder.migrations()).map(m => m.name));

  switch (action) {
    case "up":
      await migrator.up();
      break;
    case "down":
      await migrator.down();
      break;
    case "seed":
      await seeder.up();
      break;
    case "seed:down":
      await seeder.down();
      break;
    case "reset":
      await seeder.down();
      await migrator.down({ to: 0 });
      await migrator.up();
      await seeder.up();
      break;
    default:
      console.error("Usage: node src/scripts/db.js <up|down|seed|seed:down|reset>");
      process.exit(1);
  }

  await sequelize.close();
  console.log(`${action} complete`);
}

main().catch((err) => {
  console.error("X", err);
  process.exit(1);
});