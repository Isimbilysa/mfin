import { ESignatoryLevel } from "../../utils/document/esignatory-level";
import { PrincipalDto } from "../principal-dto";

export class SignDigitalCertificateDto {
    /**
     * The cert bytes
     */
    certBytes : string;
/**
 * he certificate password.
 */
    certificatePassword : string;
    /**
     * The certificate expired date.
     */
        certificateExpiredDate: Date;
}
