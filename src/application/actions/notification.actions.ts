import { NotificationService } from '../services/notification.service';
import {
  fetchNotificationsRequest,
  fetchNotificationsSuccess,
  fetchNotificationsFailure,
  addNotification,
  updateNotification,
  deleteNotification,
} from '../reducers/notification.reducer';

export const createNotificationAction = (notificationData: any) => async (dispatch: any) => {
  dispatch(fetchNotificationsRequest());
  try {
    const newNotification = await NotificationService.createNotification(notificationData);
    dispatch(addNotification(newNotification));
  } catch (error: any) {
    dispatch(fetchNotificationsFailure(error.message));
  }
};

export const removeNotificationAction = (notificationId: number) => async (dispatch: any) => {
  dispatch(fetchNotificationsRequest());
  try {
    await NotificationService.deleteNotification(notificationId);
    dispatch(deleteNotification(notificationId));
  } catch (error: any) {
    dispatch(fetchNotificationsFailure(error.message));
  }
};

export const updateNotificationAction = (notificationId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchNotificationsRequest());
  try {
    const updatedNotification = await NotificationService.updateNotification(notificationId, updateData);
    dispatch(updateNotification(updatedNotification));
  } catch (error: any) {
    dispatch(fetchNotificationsFailure(error.message));
  }
};
