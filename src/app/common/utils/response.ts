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
 * The Class Response.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export abstract class Response {

    /**The result.  */
    result: any;

    /**The message. */
    message: string;

    /**The message number. */
    messageNumber: number;

    /**The date time */
    dateTime: string;
}
