import { Card, CardBody, Badge } from "@devarena/ui"

export const AdminUsersPage = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">User</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Role</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Rating</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Battles</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-3 px-4 font-medium">admin</td>
                  <td className="py-3 px-4"><Badge variant="primary" size="sm">Admin</Badge></td>
                  <td className="py-3 px-4">1000</td>
                  <td className="py-3 px-4">0</td>
                  <td className="py-3 px-4"><Badge variant="success" size="sm">Active</Badge></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
