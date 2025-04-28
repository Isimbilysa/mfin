/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { EPaymentDocumentType } from "../../utils/epayment-document-type";

/**
 * The Class BusinessDocumentTypeDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class BusinessDocumentTypeDto {
    /** The name. */
    name: String;

    /** The description. */
    description: String;

    /** The file type. */
    fileType: String;

    /** The file types. */
    fileTypes: String[] ;

    /** The maximum size. */
    maximumSize: Number;

    /** The pay doc type. */
    payDocType: EPaymentDocumentType;
}
