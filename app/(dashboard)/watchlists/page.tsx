import prisma from "@/lib/prisma";

export default async function WatchlistsPage() {
  const watchlists = await prisma.watchlist.findMany({
    include: { items: true, user: true },
  });

  return (
    <main>
      <h1>Watchlists</h1>

      {watchlists.map((w) => (
        <div key={w.id}>
          <h2>{w.name}</h2>
          <p>Owner: {w.user.name}</p>

          <ul>
            {w.items.map((item) => (
              <li key={item.id}>
                {item.symbol} — ${item.price ?? 0}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </main>
  );
}