/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { EBusinessProcess } from "../../utils/ebusiness-process";
import { EDocumentSource } from "../../utils/edocument-source";
import { AbstractEntityDto } from "../../utils/abstract-entity-dto";
import { BusinessDocumentTypeDto } from "./business-document-type-dto";


/**
 * The Class BusinessDocumentDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export class BusinessDocumentDto extends AbstractEntityDto{

    /** The document name. */
    documentName?: String;

    /** The business object id. */
    businessObjectId?: String;

    /** The business process. */
    businessProcess?: EBusinessProcess;

    /** The document type. */
    documentType?: BusinessDocumentTypeDto;

    /** The required. */
    required: Boolean = false;

    /** The document source. */
    documentSource?: EDocumentSource;

    /** The supporting document detail. */
    supportingDocumentDetail?: String;

    /** The supporting documents. */
    supportingDocuments?: String[];

    /** The sequence number */
    sequenceNumber?: Number;

    /** The document type name. */
    documentTypeName: String;

}
