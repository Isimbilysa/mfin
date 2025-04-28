/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

/**
 * The Class BudgetInputRecordView.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */
export class BudgetInputRecordView {

    /** The budget record id. */
	budgetRecordId : String;

	/** The budget line id. */
	budgetLineId : String;

	/** The revised. */
	revised : Number;

	/** The cost. */
	cost : Number;

	/** The cost n1. */
	costN1 : Number;

	/** The cost n2. */
	costN2 : Number;

	/** The allocation. */
	allocation : Number;

	/** The allocation n1. */
	allocationN1 : Number;

	/** The allocation n2. */
	allocationN2 : Number;

	/** The fiscal year. */
	fiscalYear : String;

	/** The budget line type. */
	budgetLineType : String;

	/** The funding type id. */
	fundingTypeId : String;

	/** The treasury applicable. */
	treasuryApplicable : Boolean;

	/** The cash transfer balance. */
	cashTransferBalance : Number;

	/** The budget balance. */
	budgetBalance : Number;

	/** The approved budget. */
	approvedBudget : Number;

	/** The funding source name. */
	fundingSourceName : String;

	/** The cost center id. */
	costCenterId : String;

	/** The activity id. */
	activityId : String;

	/** The funder id. */
	funderId : String;

	/** The eco sub item id. */
	ecoSubItemId : String;

	/** The sector id. */
	sectorId : String;

	/** The account number. */
	accountNumber : String;

	/** The account name. */
	accountName : String;

	/** The planned activity id. */
	plannedActivityId : String;

	/** The period. */
	period : String;
}
