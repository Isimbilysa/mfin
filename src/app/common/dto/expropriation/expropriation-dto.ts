/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { FieldNameConstants } from "src/app/shared/components/decorator/field-name-constants";
import { AbstractEntityDto } from "../../utils/abstract-entity-dto";
import { EExpropriationStatus } from "../../utils/eexpropriation-status";
import { EPaymentMode } from "../../utils/epayment-mode";
import { CommentDto } from "../comment-dto";
import { ValuerDto } from "../valuer-dto";

/**
 * The Class ExpropriationDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@FieldNameConstants()
export class ExpropriationDto extends AbstractEntityDto {

    /** The expropriation number. */
    expropriationNumber?: string;

    /** The title. */
    title?: String

    /** The description. */
    description?: string;

    /** The expected start date. */
    expectedStartDate?: Date;

    /** The expected end date. */
    expectedEndDate?: Date;

    /** The status. */
    status?: EExpropriationStatus;

    /** The fiscal year. */
    fiscalYear?: String;

    fiscalYearId? : String;

    /** The created_date. */
    createdAt?: Date;

    /** The updated at. */
    updatedAt?: Date;

    /** The approved budget amount */
    approvedBudgetAmount?: Number;

    valuer: ValuerDto;

    /** The comment. */
    comment: CommentDto;

    /** The disturbance allowance rate */
    disturbanceAllowanceRate?: Number;

    /**The payment mode */
    paymentMode?: EPaymentMode;

    /** The cost center code. */
    costCenterCode?: String;

    costCenterId? : String;

    /** The budget line id. */
    budgetLineId? : String;

    budgetInputRecordId? : String;

    /** The approved budget. */
    approvedBudget? : Number;

    /** The budget balance. */
    budgetBalance? : Number;

    /** The budget line account name. */
    budgetLineAccountName? : String;

    /** The budget line account number. */
    budgetLineAccountNumber? : String;

    /** The funding source name. */
    fundingSourceName? : String;

    /** The commitment number */
    commitmentNumber? : String;

    userId? : String;

    static Fields: { [key: string]: string };

}
