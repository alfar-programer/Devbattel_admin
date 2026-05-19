import { Card, CardBody, Badge, Button } from "@devarena/ui"

export const AdminProblemsPage = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Problems</h1>
        <Button variant="primary">Create Problem</Button>
      </div>

      <Card>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Title</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Difficulty</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-3 px-4">Two Sum</td>
                  <td className="py-3 px-4"><Badge variant="success" size="sm">Easy</Badge></td>
                  <td className="py-3 px-4"><Badge variant="success" size="sm">Active</Badge></td>
                  <td className="py-3 px-4">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
