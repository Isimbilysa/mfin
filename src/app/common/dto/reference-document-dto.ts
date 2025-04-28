/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

/**
 * The Class ReferenceDocumentDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export class ReferenceDocumentDto {
    
    /** The file name. */
    fileName: String;

    /** The file base name. */
    baseName: String;

    /** The file extension. */
    extension: String;

    /** The creator. */
    creator: String;

    /** The document id. */
    documentId: String;

    /** The document type. */
    documentType: String;

    /** The object id. */
    objectId?: String;

    /** The bucket. */
    bucket: String;

    /** The file content. */
    fileContent: File;

    /** The creation date. */
    creationDate: Date;
}
