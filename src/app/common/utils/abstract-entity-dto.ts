/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { EEntityLifeCycle } from "./eentity-life-cycle";

/**
 * The Class AbstractEntityDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export abstract class AbstractEntityDto {
    /** The id. */
    id?: String;

    /** The version. */
    version?: number;

    /** The state. */
    entityState?: EEntityLifeCycle;
}
