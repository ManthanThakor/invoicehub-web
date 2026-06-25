"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { notificationApi } from "@/lib/api/endpoints";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge, Badge } from "@/components/ui/badge";
import { DataTable, Column } from "@/components/ui/data-table";
import { formatDate } from "@/lib/utils/cn";
import { NotificationLogDto } from "@/types";
import { motion } from "framer-motion";
import { Bell, Send, RefreshCw, Mail, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import toast from "react-hot-toast";

const statusConfig: Record<string, { label: string; variant: "success" | "danger" | "warning" | "info" }> = {
  Sent: { label: "Sent", variant: "success" },
  Failed: { label: "Failed", variant: "danger" },
  Pending: { label: "Pending", variant: "warning" },
};

const typeIcon: Record<string, any> = {
  Invoice: Mail,
  Payment: CheckCircle,
  Overdue: AlertTriangle,
  LowStock: AlertTriangle,
};

export default function NotificationsPage() {
  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ["notification-logs", page],
    queryFn: async () => {
      const res = await notificationApi.logs(page, 10);
      return res.data.data;
    },
  });

  const columns: Column<NotificationLogDto>[] = [
    { key: "type", header: "Type", cell: (item) => {
      const Icon = typeIcon[item.type] || Bell;
      return (
        <span className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-surface-400" />
          <span className="text-sm font-medium text-white">{item.type}</span>
        </span>
      );
    }},
    { key: "subject", header: "Subject", cell: (item) => (
      <span className="text-surface-200 max-w-xs truncate block">{item.subject}</span>
    )},
    { key: "recipient", header: "Recipient", cell: (item) => (
      <span className="text-surface-400">{item.recipient}</span>
    )},
    { key: "status", header: "Status", cell: (item) => {
      const cfg = statusConfig[item.status] || { label: item.status, variant: "info" as const };
      return <Badge variant={cfg.variant} size="sm">{cfg.label}</Badge>;
    }},
    { key: "retryCount", header: "Retries", cell: (item) => (
      <span className="text-surface-400">{item.retryCount}</span>
    )},
    { key: "sentAt", header: "Sent At", cell: (item) => (
      <span className="text-surface-400">{item.sentAt ? formatDate(item.sentAt, "relative") : "—"}</span>
    )},
    { key: "createdAt", header: "Created", cell: (item) => (
      <span className="text-surface-500 text-xs">{formatDate(item.createdAt, "relative")}</span>
    )},
  ];

  const handleSendOverdue = async () => {
    try {
      await notificationApi.sendOverdueReminders();
      toast.success("Overdue reminders sent");
    } catch {
      toast.error("Failed to send reminders");
    }
  };

  const handleLowStock = async () => {
    try {
      await notificationApi.sendLowStockAlert();
      toast.success("Low stock alerts sent");
    } catch {
      toast.error("Failed to send alerts");
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Notifications</h2>
          <p className="text-surface-400 text-sm mt-1">View sent notifications and trigger alerts</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSendOverdue}>
            <AlertTriangle className="h-4 w-4 mr-1" /> Send Overdue
          </Button>
          <Button variant="outline" size="sm" onClick={handleLowStock}>
            <AlertTriangle className="h-4 w-4 mr-1" /> Low Stock Alert
          </Button>
        </div>
      </div>
      <Card>
        <CardContent className="p-0">
          <DataTable columns={columns} data={data?.items || []} isLoading={isLoading} page={page} pageSize={10}
            totalCount={data?.totalCount} onPageChange={setPage} keyExtractor={(item) => item.id} emptyMessage="No notifications yet" />
        </CardContent>
      </Card>
    </motion.div>
  );
}