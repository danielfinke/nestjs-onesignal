import { createConfiguration } from '@onesignal/node-onesignal';
import { OPTIONS_TYPE } from './onesignal.module-definition';
import { OneSignalClient } from './onesignal-client';

export function createOneSignalClient(
  options: typeof OPTIONS_TYPE,
): OneSignalClient {
  const configuration = createConfiguration({
    restApiKey: options.apiKey,
  });

  return new OneSignalClient({
    ...configuration,
    appId: options.appId,
  });
}
