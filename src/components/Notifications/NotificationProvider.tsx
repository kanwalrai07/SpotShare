import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { toast } from "sonner";

export interface Notification {
  id: string;
  type: "booking" | "reminder" | "message" | "review";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: Record<string, unknown>;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotification: (id: string) => void;
  sendBookingConfirmation: (spotTitle: string, date: string, time: string) => void;
  sendParkingReminder: (spotTitle: string, minutesBefore: number) => void;
  sendHostMessage: (hostName: string, message: string) => void;
  sendReviewRequest: (spotTitle: string, bookingId: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
};

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "demo-1",
      type: "booking",
      title: "Booking Confirmed!",
      message: "Your parking at Spacious Driveway has been confirmed for Jan 20, 2026",
      timestamp: new Date(Date.now() - 3600000),
      read: false,
    },
    {
      id: "demo-2",
      type: "reminder",
      title: "Parking Reminder",
      message: "Your parking at Secure Private Garage starts in 30 minutes",
      timestamp: new Date(Date.now() - 7200000),
      read: true,
    },
    {
      id: "demo-3",
      type: "message",
      title: "New Message from Sarah M.",
      message: "Thanks for booking! The gate code is 1234",
      timestamp: new Date(Date.now() - 86400000),
      read: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const addNotification = useCallback(
    (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
      const newNotification: Notification = {
        ...notification,
        id: Date.now().toString(),
        timestamp: new Date(),
        read: false,
      };

      setNotifications((prev) => [newNotification, ...prev]);

      // Show toast notification
      toast(notification.title, {
        description: notification.message,
        duration: 5000,
      });
    },
    []
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const sendBookingConfirmation = useCallback(
    (spotTitle: string, date: string, time: string) => {
      addNotification({
        type: "booking",
        title: "Booking Confirmed! 🎉",
        message: `Your parking at ${spotTitle} has been confirmed for ${date} at ${time}`,
      });
    },
    [addNotification]
  );

  const sendParkingReminder = useCallback(
    (spotTitle: string, minutesBefore: number) => {
      addNotification({
        type: "reminder",
        title: "Parking Reminder ⏰",
        message: `Your parking at ${spotTitle} starts in ${minutesBefore} minutes`,
      });
    },
    [addNotification]
  );

  const sendHostMessage = useCallback(
    (hostName: string, message: string) => {
      addNotification({
        type: "message",
        title: `New Message from ${hostName} 💬`,
        message: message,
      });
    },
    [addNotification]
  );

  const sendReviewRequest = useCallback(
    (spotTitle: string, bookingId: string) => {
      addNotification({
        type: "review",
        title: "How was your parking? ⭐",
        message: `Rate your experience at ${spotTitle}`,
        data: { bookingId },
      });
    },
    [addNotification]
  );

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotification,
        sendBookingConfirmation,
        sendParkingReminder,
        sendHostMessage,
        sendReviewRequest,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};
