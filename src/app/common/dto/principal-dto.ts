/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { EUserType } from "../utils/euser-type";
import { RoleDto } from "./role-dto";
import { UserPreferenceDto } from "./user-preference-dto";

/**
 * The Class PrincipalDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class PrincipalDto extends AbstractEntityDto {
    userId: String;
    firstName: String;
    lastName: String;
    phoneNumber: String;
    emailAddress: String;
    gender: String;
    employeeNumber: String;
    signatureImageContent: String;
    signatureImageName: String;
    description: String;
    cellNumber: String;
    position: String;
    institution: String;
    userImage: Blob;
    certificateContent: String;
    otpRequired: boolean;
    verificationCodeRequired: boolean;
    userType: EUserType;
    preferences: UserPreferenceDto[];
    roles: RoleDto[];
}
