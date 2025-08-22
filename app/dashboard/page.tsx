export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white shadow rounded-lg">Employee Directory</div>
        <div className="p-4 bg-white shadow rounded-lg">Payroll</div>
        <div className="p-4 bg-white shadow rounded-lg">Performance</div>
        <div className="p-4 bg-white shadow rounded-lg">Attendance</div>
      </div>
    </div>
  )
}
