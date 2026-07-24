//notificaitionAction.js
'use server'
import { updateNotificationReadStatus } from '@/service/Notification.service';
import { deleteNotification } from '@/service/Notification.service';
import { revalidateTag } from 'next/cache';

export async function deleteNotificationAction(notificationId) {
    const data = await deleteNotification(notificationId);
    revalidateTag('notifications');
    return data;
}


export async function markNotificationAsReadAction(notificationId) {
  const data = await updateNotificationReadStatus(notificationId, true);
  revalidateTag('notifications'); // Revalidate the cache 
  return data;
}