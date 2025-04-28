import { EBusinessDocumentTypeConstants } from "../ebusiness-document-type-constants";
import { EBusinessProcess } from "../ebusiness-process";
import { EDocumentSource } from "../edocument-source";

/**
 * The Class BusinessDocumentPreview.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class BusinessDocumentPreview{
    file: File;
    objectId: String;
    baseName: string;
    documentType: EBusinessDocumentTypeConstants;
    documentSource : EDocumentSource;
    businessProcess : EBusinessProcess
}