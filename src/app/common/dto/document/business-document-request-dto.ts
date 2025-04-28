/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { BusinessDocumentDto } from "./business-document-dto";
import { ReferenceDocumentDto } from "../reference-document-dto";

/**
 * The Class BusinessDocumentRequestDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class BusinessDocumentRequestDto {
    businessDocumentDto: BusinessDocumentDto;
    referenceDocumentDto: ReferenceDocumentDto;
    fileContentEncoded : String;
}
