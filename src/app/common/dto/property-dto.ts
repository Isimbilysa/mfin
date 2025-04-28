/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { FieldNameConstants } from "src/app/shared/components/decorator/field-name-constants";
import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { EPropertyStatus } from "../utils/eproperty-status";
import { AddressDto } from "./address-dto";
import { ExpropriationDto } from "./expropriation/expropriation-dto";

// function FieldNameConstants() {
//     return function (constructor: any) {
//       const fieldNames = Object.getOwnPropertyNames(new constructor());
//       constructor.Fields = {};
//       fieldNames.forEach(fieldName => {
//         constructor.Fields[fieldName] = fieldName;
//       });
//     };
//   }
/**
 * The Class PropertyDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@FieldNameConstants()
export class PropertyDto extends AbstractEntityDto{

    /** The universal parcel identifier. */
    universalParcelIdentifier: String;

    /** The national identification. */
    nationalIdentification: String;

    /** The property number. */
    propertyNo: Number;

    /** The total amount. */
    grandTotal: Number;

    /** The disturbance allowance. */
    disturbanceAllowance: Number;

    /** The grand total amount. */
    grandTotalAmount: Number;

    /** The owner names. */
    ownerNames: String;

    /** The bank name. */
    bankName: String;

    bankCode: String;

    /** The bank account number. */
    bankAccountNumber: String;

    /** The bank account holder name. */
    bankAccountHolderName: String;

    /** The dependent name. */
    dependentName: String;

    /** The dependent national identification.*/
    dependentID: String;

    /** The dependent phone number. */
    dependentPhoneNumber: String;

    /** The address. */
    address: AddressDto;

    /** The expropriations */
    expropriation : ExpropriationDto;

    /** The district. */
    district: String;
    
    /** The sector. */
    sector: String;
    
    /** The cell. */
    cell: String;
    
    /** The village. */
    village: String;

    /** The total amount. */
    totalAmount: Number;

    /** The property number. */
    propertyNumber: Number;

    /** The status */
    status : EPropertyStatus;
}
