export default function AdminDashboard() {
  return (
    <main className="space-y-4">
      <h1 className="text-3xl font-bold">Admin Console</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <section className="glass p-4">User Management</section>
        <section className="glass p-4">Broadcast & Personalized Signals</section>
      </div>
    </main>
  );
}
