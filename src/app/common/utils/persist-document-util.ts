/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { DocumentService } from "src/app/pages/document/document-service/document-service";
import { BusinessDocumentDto } from "../dto/document/business-document-dto";
import { BusinessDocumentRequestDto } from "../dto/document/business-document-request-dto";
import { ReferenceDocumentDto } from "../dto/reference-document-dto";
import { EBusinessDocumentTypeConstants } from "./ebusiness-document-type-constants";
import { EBusinessProcess } from "./ebusiness-process";
import { EDocumentSource } from "./edocument-source";

/**
 * The Class PersistDocumentUtil.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export class PersistDocumentUtil {
    referenceDocument: ReferenceDocumentDto = new ReferenceDocumentDto();
    businessDocument: BusinessDocumentDto = new BusinessDocumentDto();
    businessDocumentRequest: BusinessDocumentRequestDto = new BusinessDocumentRequestDto();
    private documentService: DocumentService;

    private persistDocument(file: File, objectId: String, baseName: string, documentType: EBusinessDocumentTypeConstants): string {
        this.referenceDocument = this.createReferenceDocument(file, objectId, baseName, documentType);
        this.businessDocument = this.getBusinessDocument(this.referenceDocument.fileName, objectId, EBusinessProcess.EXPROPRIATION, EDocumentSource.UPLOAD, documentType, true);
        this.businessDocumentRequest.businessDocumentDto = this.businessDocument;
        this.businessDocumentRequest.referenceDocumentDto = this.referenceDocument;

        const reader = new FileReader();
        reader.onload = () => {
            const base64String = (reader.result as string).split(',')[1];
            this.businessDocumentRequest.fileContentEncoded = base64String;
            this.documentService.createBusinessDocumentRequest(file, this.businessDocumentRequest).subscribe();
        };
        reader.readAsDataURL(file);
        return baseName;
    }

    private createReferenceDocument(file: File, objectId: String, baseName: string, bucket: string): ReferenceDocumentDto {
        this.referenceDocument = new ReferenceDocumentDto();
        this.referenceDocument.fileName = baseName;
        this.referenceDocument.baseName = baseName;
        this.referenceDocument.extension = 'pdf';
        this.referenceDocument.objectId = objectId;
        this.referenceDocument.bucket = bucket;
        return this.referenceDocument;
    }

    private getBusinessDocument(fileName: String, objectId: String, businessProcess: EBusinessProcess, source: EDocumentSource, documentType: String, isRequired: Boolean): BusinessDocumentDto {
        this.businessDocument = new BusinessDocumentDto();
        this.businessDocument.documentName = fileName;
        this.businessDocument.businessObjectId = objectId;
        this.businessDocument.businessProcess = businessProcess;
        this.businessDocument.documentSource = source;
        this.businessDocument.documentTypeName = documentType;
        this.businessDocument.required = isRequired;
        return this.businessDocument;
    }
}
