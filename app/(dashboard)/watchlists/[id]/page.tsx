import prisma from "@/lib/prisma";

export default async function WatchlistPage({
  params,
}: {
  params: { id: string };
}) {
  const watchlist = await prisma.watchlist.findUnique({
    where: { id: params.id },
    include: { items: true, user: true },
  });

  if (!watchlist) return <p>Not found</p>;

  return (
    <main>
      <h1>{watchlist.name}</h1>
      <p>Owner: {watchlist.user.name}</p>

      <section>
        {watchlist.items.map((item) => (
          <div key={item.id}>
            <strong>{item.symbol}</strong>
            <span> ${item.price ?? 0}</span>
            <span> ({item.percent ?? 0}%)</span>
          </div>
        ))}
      </section>
    </main>
  );
}