/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { PermissionDto } from "./permission-dto";
import { ServiceDto } from "./service-dto";

/**
 * The Class RoleDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class RoleDto extends AbstractEntityDto {
    name: String;
    description: String;
    service: ServiceDto;
    editStatus: boolean;
    permissions: PermissionDto[];

}
