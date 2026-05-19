import { Card, CardBody } from "@devarena/ui"

const stats = [
  { label: "Total Users", value: "0", change: "+0%" },
  { label: "Active Battles", value: "0", change: "+0%" },
  { label: "Problems", value: "0", change: "+0%" },
  { label: "Submissions Today", value: "0", change: "+0%" },
]

export const AdminDashboardPage = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4">
            <p className="text-sm text-gray-400">{stat.label}</p>
            <p className="text-3xl font-bold text-admin-500 mt-1">{stat.value}</p>
            <p className="text-xs text-emerald-400 mt-1">{stat.change}</p>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardBody>
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <p className="text-gray-500 text-sm">No recent activity</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h3 className="text-lg font-semibold mb-4">System Health</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">API</span>
                <span className="text-sm text-emerald-400">Operational</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Database</span>
                <span className="text-sm text-emerald-400">Connected</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">WebSocket</span>
                <span className="text-sm text-emerald-400">Active</span>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
