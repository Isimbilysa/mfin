/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/


/**
 * The enum EPaymentDocumentType.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export enum EPaymentDocumentType {
    /** The contract. */
	CONTRACT,

	/** The performance security. */
	PERFORMANCE_SECURITY,

	/** The advance security. */
	ADVANCE_SECURITY,

	/** The evaluation report. */
	EVALUATION_REPORT,

	/** The negotiation report. */
	NEGOTIATION_REPORT,

	/** The tender committee report. */
	TENDER_COMMITTEE_REPORT,
	
	/** The non objection from rppa. */
	NON_OBJECTION_FROM_RPPA ,
	
	/** The non objection from minijust. */
	NON_OBJECTION_FROM_MINIJUST ,

	/** The payroll document. */
	PAYROLL_DOCUMENT,

	/** The payroll support documents. */
	PAYROLL_SUPPORT_DOCUMENTS,

	/** The debt payment support document. */
	DEBT_PAYMENT_SUPPORT_DOCUMENT,
	
	/** The post payment supporting document. */
	POST_PAYMENT_SUPPORTING_DOCUMENT
}
