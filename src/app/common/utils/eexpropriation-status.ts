/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/


/**
 * The enum EExpropriationStatus.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export enum EExpropriationStatus {
    
    /** The created. */
    CREATED = "CREATED",

    /** The submitted. */
    SUBMITTED = "SUBMITTED",

    /** The returned. */
    RETURNED = "RETURNED",

    /** The reviewed. */
    REVIEWED = "REVIEWED",

    /** The validated. */
    VALIDATED = "VALIDATED",

    /** The approved. */
    APPROVED = "APPROVED",

    /** The Acknowledged. */
    ACKNOWLEDGED = 'ACKNOWLEDGED',

    /** The Valuation. */
    VALUATION = 'VALUATION',

    /** The submitted level two. */
    SUBMITTED_LEVEL_TWO = 'SUBMITTED_LEVEL_TWO',

    /** The returned level two. */
    RETURNED_LEVEL_TWO = 'RETURNED_LEVEL_TWO',

    /** The returned level two. */
    RETURNED_LEVEL_THREE = 'RETURNED_LEVEL_THREE',

    /** The approved level two. */
    APPROVED_LEVEL_TWO = 'APPROVED_LEVEL_TWO',

    /** The approved level two. */
    APPROVED_LEVEL_THREE = 'APPROVED_LEVEL_THREE',

    /** The approved level two. */
    PAYMENT = 'PAYMENT',
}
