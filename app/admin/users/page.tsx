import prisma from "@/lib/prisma";

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    include: {
      watchlists: true,
      portfolios: true,
      subscription: true,
    },
  });

  return (
    <main>
      <h1>Users</h1>

      {users.map((u) => (
        <div key={u.id}>
          <h2>{u.name}</h2>
          <p>{u.email}</p>

          <p>
            Watchlists: {u.watchlists.length} | Portfolios:{" "}
            {u.portfolios.length}
          </p>

          <p>Plan: {u.subscription?.plan ?? "FREE"}</p>
        </div>
      ))}
    </main>
  );
}