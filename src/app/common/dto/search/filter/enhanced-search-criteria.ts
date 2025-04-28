/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

/**
 * The Class SearchCriteria.
 * 
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */

import { AbstractCriteria } from "../util/abstract-criteria";
import { IFilterOperation } from "../util/i-filter-operation";
import { FilterOperation } from "./filter-operation";

export class EnhancedSearchCriteria extends AbstractCriteria {

    /* the filters*/
    filters?: Array<FilterOperation> = [];

    /**
     * The condition fields
     */
    conditionFields: Array<FilterOperation> = [];

    /* the operation*/
    operation?: String = IFilterOperation.OR;

}
