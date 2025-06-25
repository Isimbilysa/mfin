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

export class ResetPasswordDto {
  username:  string | undefined;
  oldPassword: string | undefined;
  confirmPassword: string | undefined;
}
