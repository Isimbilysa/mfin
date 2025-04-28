/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { ServiceDto } from "./service-dto";

/**
 * The Class PermissionDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class PermissionDto extends AbstractEntityDto {
    description: String;
    componentName: String;
    methodName: String;
    displayName: String;
    editStatus: boolean;
    service: ServiceDto;
}
