import { ESignatoryLevel } from "../../utils/document/esignatory-level";
import { PrincipalDto } from "../principal-dto";

export class DocumentSigningRequestDto {
    /** The pdf bytes. */
    pdfBytesEncoded : string | undefined

    /** The certificate password. */
    certificatePassword : String;

    /** The signatory level. */
    signatoryLevel : ESignatoryLevel;

    /** The principal dto. */
    principalDto : PrincipalDto;

    /** The expropriation. */
    objectId : String | undefined;
}
