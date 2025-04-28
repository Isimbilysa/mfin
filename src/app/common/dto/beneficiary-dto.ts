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
 * The Class BeneficiaryDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class BeneficiaryDto extends AbstractEntityDto{

    /** The beneficiary name. */
    beneficiaryName: String;

    /** The national identification. */
    nationalIdentification : String;

    /** The phone number. */
    phoneNumber: String;
    
    /** is editing enabled */
    isEditing: boolean = false;

    fileContentEncoded?: String;
}
