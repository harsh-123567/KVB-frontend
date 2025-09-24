import React from "react";
import { useQuery } from "react-query";
import {
  Users,
  UserCheck,
  Package,
  ClipboardList,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { adminAPI } from "@/lib/api";

const DashboardStats: React.FC = () => {
  const { data: customers } = useQuery("admin-customers", () =>
    adminAPI.getAllCustomers().then((res) => res.data)
  );
  const { data: workers } = useQuery("admin-workers", () =>
    adminAPI.getAllWorkers().then((res) => res.data)
  );
  const { data: products } = useQuery("admin-products", () =>
    adminAPI.getAllProducts().then((res) => res.data)
  );
  const { data: tasks } = useQuery("admin-tasks", () =>
    adminAPI.getAllTasks().then((res) => res.data)
  );

  const stats = [
    {
      title: "Total Customers",
      value: customers?.length || 0,
      icon: Users,
      color: "bg-blue-500",
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      title: "Active Workers",
      value: workers?.length || 0,
      icon: UserCheck,
      color: "bg-green-500",
      change: "+5%",
      changeType: "positive" as const,
    },
    {
      title: "Total Products",
      value: products?.length || 0,
      icon: Package,
      color: "bg-purple-500",
      change: "+8%",
      changeType: "positive" as const,
    },
    {
      title: "Active Tasks",
      value:
        tasks?.filter(
          (task) => task.status !== "completed" && task.status !== "cancelled"
        ).length || 0,
      icon: ClipboardList,
      color: "bg-orange-500",
      change: "-3%",
      changeType: "negative" as const,
    },
  ];

  const taskStatusCounts = tasks
    ? {
        pending: tasks.filter((t) => t.status === "pending").length,
        inProgress: tasks.filter((t) => t.status === "in-progress").length,
        completed: tasks.filter((t) => t.status === "completed").length,
        cancelled: tasks.filter((t) => t.status === "cancelled").length,
      }
    : { pending: 0, inProgress: 0, completed: 0, cancelled: 0 };

  const lowStockProducts = products?.filter((p) => (p.stock || 0) < 10) || [];
  const highPriorityTasks =
    tasks?.filter((t) => t.priority === "high" && t.status !== "completed") ||
    [];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="card">
              <div className="card-content">
                <div className="flex items-center">
                  <div className={`${stat.color} rounded-lg p-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </p>
                    <div className="flex items-center">
                      <p className="text-2xl font-semibold text-gray-900">
                        {stat.value}
                      </p>
                      <span
                        className={`ml-2 text-sm ${
                          stat.changeType === "positive"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Additional Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Status Distribution */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">
              Task Status Overview
            </h3>
          </div>
          <div className="card-content">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Pending</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {taskStatusCounts.pending}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">In Progress</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {taskStatusCounts.inProgress}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Completed</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {taskStatusCounts.completed}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-600">Cancelled</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {taskStatusCounts.cancelled}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts and Notifications */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">
              Alerts & Notifications
            </h3>
          </div>
          <div className="card-content">
            <div className="space-y-4">
              {/* Low Stock Alert */}
              {lowStockProducts.length > 0 && (
                <div className="flex items-start p-3 bg-yellow-50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-yellow-800">
                      Low Stock Alert
                    </p>
                    <p className="text-sm text-yellow-700">
                      {lowStockProducts.length} product(s) have low stock levels
                    </p>
                  </div>
                </div>
              )}

              {/* High Priority Tasks */}
              {highPriorityTasks.length > 0 && (
                <div className="flex items-start p-3 bg-red-50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-red-800">
                      High Priority Tasks
                    </p>
                    <p className="text-sm text-red-700">
                      {highPriorityTasks.length} high priority task(s) need
                      attention
                    </p>
                  </div>
                </div>
              )}

              {/* Performance Indicator */}
              <div className="flex items-start p-3 bg-green-50 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-600 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm font-medium text-green-800">
                    System Performance
                  </p>
                  <p className="text-sm text-green-700">
                    All systems operational and performing well
                  </p>
                </div>
              </div>

              {lowStockProducts.length === 0 &&
                highPriorityTasks.length === 0 && (
                  <div className="text-center py-4">
                    <p className="text-sm text-gray-500">
                      No alerts at this time
                    </p>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Activity
          </h3>
        </div>
        <div className="card-content">
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-600">
                New customer registration
              </span>
              <span className="ml-auto text-xs text-gray-500">2 hours ago</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-600">
                Task assigned to worker
              </span>
              <span className="ml-auto text-xs text-gray-500">4 hours ago</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-600">
                New product added to catalog
              </span>
              <span className="ml-auto text-xs text-gray-500">6 hours ago</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
              <span className="text-sm text-gray-600">Task status updated</span>
              <span className="ml-auto text-xs text-gray-500">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
