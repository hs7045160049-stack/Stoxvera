export default function UserDashboard() {
  return (
    <main className="space-y-4">
      <h1 className="text-3xl font-bold">Client Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <section className="glass p-4">Live Advisory Signals</section>
        <section className="glass p-4">Notifications & Alerts</section>
        <section className="glass p-4">Portfolio Watchlist</section>
      </div>
    </main>
  );
}
