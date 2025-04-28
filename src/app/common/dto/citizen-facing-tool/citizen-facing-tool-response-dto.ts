/********************************************************************************
 * Copyright MINECOFIN 2024 , 2025
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { FieldNameConstants } from "src/app/shared/components/decorator/field-name-constants";

/**
 * The Class CitizenFacingToolResponseDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@FieldNameConstants()
export class CitizenFacingToolResponseDto {

    /** The upi. */
    upi: String;

    /** The expropriation number. */
    expropriationNumber: String;

    /** The phone number. */
    phoneNumber: String;

    /** The status. */
    status: String;

    static Fields: { [key: string]: string };

}
