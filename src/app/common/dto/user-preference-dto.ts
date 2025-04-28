/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { EPreferenceType } from "../utils/epreference-type";
import { PrincipalDto } from "./principal-dto";
import { ServiceDto } from "./service-dto";

/**
 * The Class UserPreferenceDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class UserPreferenceDto extends AbstractEntityDto {
    principal: PrincipalDto;
    service: ServiceDto;
    key: String;
    value: String;
    type: EPreferenceType;
}
