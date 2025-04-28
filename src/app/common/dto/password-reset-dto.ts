/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { PrincipalDto } from "./principal-dto";

/**
 * The Class PasswordResetDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class PasswordResetDto {

    /** The principal. */
    principalDto : PrincipalDto;

    /** The old password. */
    oldPassword : string;

    /** The confirm password. */
    confirmPassword : string;
    
}
