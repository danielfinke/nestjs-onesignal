import {
  Configuration,
  CreateNotificationSuccessResponse,
  DefaultApi,
  GenericSuccessBoolResponse,
  GetNotificationHistoryRequestBody,
  Notification,
  NotificationHistorySuccessResponse,
  NotificationSlice,
  NotificationWithMeta,
} from '@onesignal/node-onesignal';

export interface OneSignalClientConfiguration
  extends Omit<Configuration, 'restApiKey'> {
  appId: string;
}

export class OneSignalClient {
  private readonly defaultApi: DefaultApi;
  private readonly appId: string;

  constructor(configuration: OneSignalClientConfiguration) {
    const { appId, ...config } = configuration;

    this.defaultApi = new DefaultApi(config);
    this.appId = appId;
  }

  getNotifications(
    limit?: number,
    offset?: number,
    kind?: 0 | 1 | 3,
    options?: Configuration,
  ): Promise<NotificationSlice> {
    return this.defaultApi.getNotifications(
      this.appId,
      limit,
      offset,
      kind,
      options,
    );
  }

  getNotification(
    notificationId: string,
    options?: Configuration,
  ): Promise<NotificationWithMeta> {
    return this.defaultApi.getNotification(this.appId, notificationId, options);
  }

  getNotificationHistory(
    notificationId: string,
    getNotificationHistoryRequestBody: GetNotificationHistoryRequestBody,
    options?: Configuration,
  ): Promise<NotificationHistorySuccessResponse> {
    return this.defaultApi.getNotificationHistory(
      notificationId,
      getNotificationHistoryRequestBody,
      options,
    );
  }

  createNotification(
    notification: Omit<Notification, 'app_id'>,
    options?: Configuration,
  ): Promise<CreateNotificationSuccessResponse> {
    return this.defaultApi.createNotification(
      { ...notification, app_id: this.appId },
      options,
    );
  }

  cancelNotification(
    notificationId: string,
    options?: Configuration,
  ): Promise<GenericSuccessBoolResponse> {
    return this.defaultApi.cancelNotification(
      this.appId,
      notificationId,
      options,
    );
  }
}
