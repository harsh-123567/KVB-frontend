import React, { useState } from "react";
import { useMutation } from "react-query";
import {
  X,
  User,
  Calendar,
  Package,
  MessageSquare,
  Send,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { Task } from "@/types";
import { tasksAPI } from "@/lib/api";
import { format } from "date-fns";
import toast from "react-hot-toast";

interface TaskModalProps {
  task: Task;
  onClose: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ task, onClose }) => {
  const [newComment, setNewComment] = useState("");
  const [newStatus, setNewStatus] = useState(task.status);

  const updateTaskMutation = useMutation(
    (data: { status?: string; comment?: string }) =>
      tasksAPI.updateTaskStatus(task._id, data),
    {
      onSuccess: () => {
        toast.success("Task updated successfully");
        setNewComment("");
      },
      onError: () => {
        toast.error("Failed to update task");
      },
    }
  );

  const markCompleteMutation = useMutation(
    () => tasksAPI.markTaskComplete(task._id),
    {
      onSuccess: () => {
        toast.success("Task marked as complete");
        onClose();
      },
      onError: () => {
        toast.error("Failed to mark task as complete");
      },
    }
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "in-progress":
        return <AlertCircle className="w-4 h-4" />;
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "cancelled":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const handleStatusUpdate = () => {
    if (newStatus !== task.status) {
      updateTaskMutation.mutate({
        status: newStatus,
        comment: `Status changed from ${task.status} to ${newStatus}`,
      });
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      updateTaskMutation.mutate({
        comment: newComment.trim(),
      });
    }
  };

  const handleMarkComplete = () => {
    if (
      window.confirm("Are you sure you want to mark this task as complete?")
    ) {
      markCompleteMutation.mutate();
    }
  };

  const isOverdue =
    new Date(task.dueDate) < new Date() &&
    task.status !== "completed" &&
    task.status !== "cancelled";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {task.title}
            </h2>
            <div className="flex items-center space-x-4">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(
                  task.priority
                )}`}
              >
                {task.priority} priority
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                  task.status
                )}`}
              >
                {getStatusIcon(task.status)}
                <span className="ml-1 capitalize">{task.status}</span>
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {task.description}
                </p>
              </div>

              {/* Comments */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Comments
                </h3>

                {/* Comments List */}
                <div className="space-y-4 mb-4">
                  {task.comments && task.comments.length > 0 ? (
                    task.comments.map((comment) => (
                      <div
                        key={comment._id}
                        className="bg-gray-50 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">
                            {comment.userType} User
                          </span>
                          <span className="text-sm text-gray-500">
                            {format(
                              new Date(comment.timestamp),
                              "MMM dd, yyyy HH:mm"
                            )}
                          </span>
                        </div>
                        <p className="text-gray-600">{comment.comment}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-4">
                      No comments yet
                    </p>
                  )}
                </div>

                {/* Add Comment */}
                <div className="flex space-x-3">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 input min-h-[80px] resize-none"
                    rows={3}
                  />
                  <button
                    onClick={handleAddComment}
                    disabled={
                      !newComment.trim() || updateTaskMutation.isLoading
                    }
                    className="btn btn-primary self-end"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Task Details */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                <h3 className="font-medium text-gray-900">Task Details</h3>

                {/* Customer */}
                <div className="flex items-center text-sm">
                  <User className="w-4 h-4 mr-2 text-gray-400" />
                  <div>
                    <span className="text-gray-600">Customer:</span>
                    <div className="font-medium text-gray-900">
                      {task.customer?.fullName}
                    </div>
                    <div className="text-gray-500">{task.customer?.email}</div>
                  </div>
                </div>

                {/* Product */}
                {task.product && (
                  <div className="flex items-center text-sm">
                    <Package className="w-4 h-4 mr-2 text-gray-400" />
                    <div>
                      <span className="text-gray-600">Product:</span>
                      <div className="font-medium text-gray-900">
                        {task.product.name}
                      </div>
                    </div>
                  </div>
                )}

                {/* Due Date */}
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                  <div>
                    <span className="text-gray-600">Due Date:</span>
                    <div
                      className={`font-medium ${
                        isOverdue ? "text-red-600" : "text-gray-900"
                      }`}
                    >
                      {format(new Date(task.dueDate), "PPP")}
                      {isOverdue && (
                        <span className="text-xs ml-2 bg-red-100 text-red-800 px-2 py-1 rounded">
                          Overdue
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Assigned Workers */}
                <div className="text-sm">
                  <span className="text-gray-600">Assigned to:</span>
                  <div className="mt-1 space-y-1">
                    {task.assignedTo.map((worker) => (
                      <div
                        key={worker._id}
                        className="font-medium text-gray-900"
                      >
                        {worker.fullName}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Created Date */}
                <div className="text-sm">
                  <span className="text-gray-600">Created:</span>
                  <div className="font-medium text-gray-900">
                    {format(new Date(task.createdAt), "PPP")}
                  </div>
                </div>
              </div>

              {/* Status Update */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                <h3 className="font-medium text-gray-900">Update Status</h3>

                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="input w-full"
                  disabled={
                    task.status === "completed" || task.status === "cancelled"
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                <div className="space-y-2">
                  {newStatus !== task.status && (
                    <button
                      onClick={handleStatusUpdate}
                      disabled={updateTaskMutation.isLoading}
                      className="w-full btn btn-primary btn-sm"
                    >
                      Update Status
                    </button>
                  )}

                  {task.status !== "completed" &&
                    task.status !== "cancelled" && (
                      <button
                        onClick={handleMarkComplete}
                        disabled={markCompleteMutation.isLoading}
                        className="w-full btn btn-outline btn-sm"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark as Complete
                      </button>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
