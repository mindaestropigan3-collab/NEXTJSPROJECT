import fs from "fs";
import path from "path";

declare global {
  // eslint-disable-next-line no-var
  var prisma: any | undefined;
}

type PostData = { id: string; title: string; content?: string | null; published?: boolean };

const dataDir = path.join(process.cwd(), "data");
const filePath = path.join(dataDir, "posts.json");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]");

const readData = (): PostData[] => {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8") || "[]");
  } catch {
    return [];
  }
};

const writeData = (items: PostData[]) => {
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
};

const fallback = {
  post: {
    findMany: async ({ where }: any = {}) => {
      const items = readData();
      if (where && typeof where.published === "boolean") {
        return items.filter((item) => Boolean(item.published) === where.published);
      }
      return items;
    },
    create: async ({ data }: any) => {
      const items = readData();
      const id = (Date.now() + Math.random()).toString(36);
      const newItem: PostData = {
        id,
        title: data.title,
        content: data.content ?? null,
        published: !!data.published,
      };
      items.push(newItem);
      writeData(items);
      return newItem;
    },
    update: async ({ where, data }: any) => {
      const items = readData();
      const idx = items.findIndex((item) => item.id === where.id);
      if (idx === -1) throw new Error("Not found");
      items[idx] = { ...items[idx], ...data };
      writeData(items);
      return items[idx];
    },
    delete: async ({ where }: any) => {
      const items = readData();
      const idx = items.findIndex((item) => item.id === where.id);
      if (idx === -1) throw new Error("Not found");
      const [deleted] = items.splice(idx, 1);
      writeData(items);
      return deleted;
    },
  },
};

let prisma: any = null;
let prismaClient: any = null;

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { PrismaClient } = require("@prisma/client");
  prismaClient = globalThis.prisma || new PrismaClient();
  if (process.env.NODE_ENV !== "production") globalThis.prisma = prismaClient;
} catch (err) {
  prismaClient = null;
}

const safePrisma = {
  post: {
    findMany: async (args: any = {}) => {
      if (prismaClient) {
        try {
          return await prismaClient.post.findMany(args);
        } catch (error) {
          console.error("Prisma findMany failed, using fallback store:", error);
        }
      }
      return fallback.post.findMany(args);
    },
    create: async (args: any) => {
      if (prismaClient) {
        try {
          return await prismaClient.post.create(args);
        } catch (error) {
          console.error("Prisma create failed, using fallback store:", error);
        }
      }
      return fallback.post.create(args);
    },
    update: async (args: any) => {
      if (prismaClient) {
        try {
          return await prismaClient.post.update(args);
        } catch (error) {
          console.error("Prisma update failed, using fallback store:", error);
        }
      }
      return fallback.post.update(args);
    },
    delete: async (args: any) => {
      if (prismaClient) {
        try {
          return await prismaClient.post.delete(args);
        } catch (error) {
          console.error("Prisma delete failed, using fallback store:", error);
        }
      }
      return fallback.post.delete(args);
    },
  },
};

prisma = safePrisma;

export default prisma;


