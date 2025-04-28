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
 * The Class CitizenFacingToolRequestDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@FieldNameConstants()
export class CitizenFacingToolRequestDto {

    /** The upi. */
    upi: String;

    /** The expropriation number. */
    expropriationNumber: String;

    /** The phone number. */
    phoneNumber: String;

    static Fields: { [key: string]: string };

}
