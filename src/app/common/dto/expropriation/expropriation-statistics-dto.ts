/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

/**
 * The Class ExpropriationStatisticsDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class ExpropriationStatisticsDto {
    /** The approved expropriation. */
    approvedExpropriation: Number;

    /** The completed expropriation. */
    completedExpropriation: Number;

    /** The in progress expropriation. */
    inProgressExpropriation: Number;

    /** The total payment amount. */
    totalPaymentAmount: Number;
}
