import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const userData: Prisma.UserCreateInput[] = [
  {
  name: "Alice Investor",
  email: "alice@financehub.com",

  subscription: {
    create: {
      plan: "PRO",
      status: "ACTIVE",
    },
  },

  watchlists: {
    create: [
      {
        name: "Tech Stocks",
        items: {
          create: [
            {
              symbol: "AAPL",
              name: "Apple",
              type: "STOCK",
              price: 210,
              change: 2.5,
              percent: 1.2,
            },
            {
              symbol: "TSLA",
              name: "Tesla",
              type: "STOCK",
              price: 180,
              change: -4.2,
              percent: -2.1,
            },
          ],
        },
      },
    ],
  },

  portfolios: {
    create: [
      {
        name: "Main Portfolio",
        holdings: {
          create: [
            {
              symbol: "BTC",
              type: "CRYPTO",
              quantity: 0.25,
              avgPrice: 62000,
            },
            {
              symbol: "NVDA",
              type: "STOCK",
              quantity: 10,
              avgPrice: 850,
            },
          ],
        },
      },
    ],
  },
},

{
  name: "Bob Trader",
  email: "bob@financehub.com",

  subscription: {
    create: {
      plan: "FREE",
      status: "ACTIVE",
    },
  },

  watchlists: {
    create: [
      {
        name: "Crypto Gems",
        items: {
          create: [
            {
              symbol: "ETH",
              name: "Ethereum",
              type: "CRYPTO",
              price: 3200,
              change: 45,
              percent: 1.4,
            },
            {
              symbol: "SOL",
              name: "Solana",
              type: "CRYPTO",
              price: 140,
              change: -3,
              percent: -2.0,
            },
          ],
        },
      },
    ],
  },
},

{
  name: "Charlie ETF",
  email: "charlie@financehub.com",

  subscription: {
    create: {
      plan: "PRO",
      status: "ACTIVE",
    },
  },

  watchlists: {
    create: [
      {
        name: "ETF Picks",
        items: {
          create: [
            {
              symbol: "SPY",
              name: "SPDR S&P 500 ETF",
              type: "ETF",
              price: 510,
            },
            {
              symbol: "QQQ",
              name: "Invesco QQQ",
              type: "ETF",
              price: 438,
            },
          ],
        },
      },
    ],
  },
}
];

export async function main() {
  for (const u of userData) {
    await prisma.user.create({ data: u });
  }
}

main();