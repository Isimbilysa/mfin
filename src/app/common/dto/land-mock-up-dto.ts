/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { FieldNameConstants } from "src/app/shared/components/decorator/field-name-constants";
/**
 * The Class LandMockUpDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@FieldNameConstants()
export class LandMockUpDto{

    upi: String;

    ownerNames: String;

    ownerNid: String;

    dependentNames: String;

    bankAccountNumber: String;

    dependentNid: String;

    /** The dependent phone number. */
    phoneNumber: String;

    /** The district. */
    district: String;
    
    /** The sector. */
    sector: String;
    
    /** The cell. */
    cell: String;
    
    /** The village. */
    village: String;

    propertyNo: Number;
}
