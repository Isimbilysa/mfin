/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { UUID } from "crypto";
import { AbstractEntityDto } from "../../utils/abstract-entity-dto";
import { EDocumentType } from "../../utils/edocument-type";

/**
 * The Class DocumentDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class DocumentDto extends AbstractEntityDto{

    /** The document number. */
    documentNumber: String;

    /** The document name. */
    documentName: String;

    /** The document type. */
    documentType: EDocumentType;

    /** The document reference id. */
    documentReferenceId: UUID;

    /** The created_date. */
    createdAt?: Date;
}
