/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

/**
 * The Class AccessTokenResponseDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */
export class AccessTokenResponseDto {
   accessToken: string;
  tokenType: String = "Bearer";
  refreshToken: string;
  scope: string;
  expiresIn: Number;
  phoneNumber: string;
  email: string;
  resetPassword: boolean;
  username: string;
}
