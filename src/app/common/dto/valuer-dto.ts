/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { AbstractEntityDto } from "../utils/abstract-entity-dto";

/**
 * The Class ValuerDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class ValuerDto extends AbstractEntityDto{

    /** The full names. */
    fullNames?: String;

    /** The certification number. */
    certificationNumber?: String;

    /** The national identification. */
    nationalIdentification?: String;

    /** The phone number. */
    phoneNumber?: String;

    /** The email. */
    email?: String;
}
