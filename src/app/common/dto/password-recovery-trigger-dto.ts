/********************************************************************************
 * Copyright MINECOFIN 2024
 *
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/


/**
 * The Class ReferenceDocumentDto.
 *
 * @author Ndahigeze Yesse Jean Lini
 * @version 1.0
 */
export class PasswordRecoveryTriggerDto {
  username: string| undefined;
  phoneNumber: string| undefined;
  email: string| undefined;
  notificationChannel: string| undefined;
}
