import { Umzug, SequelizeStorage } from "umzug";
import sequelize from "./database.js";
import { pathToFileURL } from "node:url";
import path from "node:path";

const toGlob = (p) => path.resolve(p).replace(/\\/g, "/");

const makeRunner = (globPath, tableName) =>
  new Umzug({
    migrations: {
      glob: toGlob(globPath),
      resolve: ({ name, path: filePath, context }) => {
        const importFile = async () => {
          const mod = await import(pathToFileURL(filePath).href);
          return mod;
        };
        return {
          name,
          up: async () => (await importFile()).up({ context }),
          down: async () => (await importFile()).down({ context }),
        };
      },
    },
    context: sequelize.getQueryInterface(),
    storage: new SequelizeStorage({ sequelize, tableName }),
    logger: console,
  });

export const migrator = makeRunner("src/migrations/*.js", "sequelize_meta");
export const seeder   = makeRunner("src/seeders/*.js",   "sequelize_seed_meta");