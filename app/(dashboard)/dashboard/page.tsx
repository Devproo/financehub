// import prisma from "@/lib/prisma";

// export default async function DashboardPage() {
//   const users = await prisma.user.findMany({
//     include: {
//       watchlists: true,
//       portfolios: true,
//       subscription: true,
//     },
//   });

//   return (
//     <main>
//       <h1>Dashboard</h1>

//       <pre>{JSON.stringify(users, null, 2)}</pre>
//     </main>
//   );
// }

import prisma from "@/lib/prisma";

export default async function DashboardPage() {
  const users = await prisma.user.findMany({
    include: {
      watchlists: true,
      portfolios: true,
      subscription: true,
    },
  });

  const totalUsers = users.length;

  return (
    <main>
      <h1>Dashboard</h1>

      {/* Stats */}
      <section>
        <div>
          <h2>Total Users</h2>
          <p>{totalUsers}</p>
        </div>
      </section>

      {/* Users */}
      <section>
        <h2>Users</h2>

        {users.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>

            <p>
              Watchlists: {user.watchlists.length} | Portfolios:{" "}
              {user.portfolios.length}
            </p>

            <p>Plan: {user.subscription?.plan ?? "FREE"}</p>
          </div>
        ))}
      </section>
    </main>
  );
}