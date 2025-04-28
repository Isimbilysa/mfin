/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { EAddressType } from "../utils/eaddress-type";

/**
 * The Class AddressDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class AddressDto extends AbstractEntityDto{
    /** The address code. */
    addressCode: String;

    /** The address name. */
    addressName: String;

    /** The type. */
    type: EAddressType;

    /** The parent. */
    parent: AddressDto;
}
