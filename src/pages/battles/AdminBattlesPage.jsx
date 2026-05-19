import { Card, CardBody, Badge } from "@devarena/ui"

export const AdminBattlesPage = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Battles</h1>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Players</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Created</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-center text-gray-500">
                  <td colSpan="5" className="py-8">No battles yet</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
