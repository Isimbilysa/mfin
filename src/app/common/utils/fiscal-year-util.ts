/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/


/**
 * The Class FiscalYearUtil.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export class FiscalYearUtil {
    public getCurrentFiscalYear() : String {
        const currentDate: Date = new Date();
        const currentYear = currentDate.getFullYear();
        const currentMonth = currentDate.getMonth();

        let startYear;
        let endYear;

        if (currentMonth >= 7) {
            startYear = currentYear;
            endYear = currentYear + 1;
        } else {
            startYear = currentYear - 1;
            endYear = currentYear;
        }

        return startYear + "/" + endYear;
    }
}
