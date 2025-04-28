import { EvaluationItemReportDto } from "./evaluation-item-report-dto";

export class EvaluationReportDto {
    /**
     * The valuation report No
     */
    valuationReportNo : String | undefined;
    /**
     * The budget agency
     */

    budgetAgency : String | undefined;
    /**
     * The cost  center
     */

    costCenter : String | undefined;
    /**
     * The valuation report date
     */

    valuationReportDate : String | undefined;
    /**
     * The expropriation report no
     */
    expropriationReportNo : String | undefined;
    /**
     * The title
     */
    title : String | undefined;
    /**
     * The payment mode
     */
    paymentMode : String | undefined;
    /**
     * The start date
     */

    startDate : String | undefined;
    /**
     * The end date
     */
    endDate : String | undefined;
    /**
     * The disturbance allowance
     */
    disturbanceAllowance : String | undefined;
    /**
     * The names
     */

    names : String | undefined;
    /**
     * The certificate No
     */
    certificateNo : String | undefined;
    
    /** The address*/
    address : String | undefined;

    /** The total amount*/
    totalAmount : String | undefined | null;


    /**The evaluation items */
    evaluationItems : EvaluationItemReportDto[];
}
