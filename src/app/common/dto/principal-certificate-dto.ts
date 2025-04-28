import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { EEntityLifeCycle } from "../utils/eentity-life-cycle";
import { PrincipalDto } from "./principal-dto";

export class PrincipalCertificateDto extends AbstractEntityDto {
    certificateContent: String;
    certificateName: String;
    certificateExpiredDate: Date;
    principal: PrincipalDto;

    isActive() : boolean{
        return EEntityLifeCycle.ACTIVE === this.entityState
    }
}
