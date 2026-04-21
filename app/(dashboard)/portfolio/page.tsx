import prisma from "@/lib/prisma";

export default async function PortfolioPage() {
  const portfolios = await prisma.portfolio.findMany({
    include: { holdings: true, user: true },
  });

  return (
    <main>
      <h1>Portfolio</h1>

      {portfolios.map((p) => (
        <div key={p.id}>
          <h2>{p.name}</h2>
          <p>Owner: {p.user.name}</p>

          <div>
            {p.holdings.map((h) => (
              <div key={h.id}>
                {h.symbol} — {h.quantity} @ ${h.avgPrice}
              </div>
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}