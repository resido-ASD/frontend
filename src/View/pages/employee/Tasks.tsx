import {WorkerRequestsList} from "@/View/components/feature/serviceRequest/WorkerRequestsList.tsx";

export function EmployeeTasks() {
  return (
    <div className="px-6 pb-20 md:pb-6 md:ml-24">
      <h1 className="text-3xl font-bold mb-4">My Tasks</h1>
      <WorkerRequestsList />
    </div>
  )
}