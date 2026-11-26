package com.hireflow.notification.service;

import com.hireflow.notification.dto.NotificationResponse;
import com.hireflow.notification.entity.NotificationType;
import com.hireflow.user.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface NotificationService {
    void createNotification(User user, String title, String message, NotificationType type);
    Page<NotificationResponse> getUserNotifications(Long userId, Pageable pageable);
    long getUnreadCount(Long userId);
    void markAsRead(Long userId, Long notificationId);
    void markAllAsRead(Long userId);
}
