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
    accessToken: String;
    tokenType: String = "Bearer";
    refreshToken: String;
    scope: String;
    expiresIn: Number;
}
