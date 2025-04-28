
/**
 * 
 * The AbstractCriteria
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */

import { ISortDirection } from "./i-sort-direction";

export abstract class AbstractCriteria {
    /**
     * The page number
     */
    pageNum?: number = 0;

    /**
     * The page size
     */
    pageSize?: number = 10;
    /**
     * The sort field
     */
    sortField?: string;
    /***
     * The sort direction
     */

    sortDirection?: string = ISortDirection.ASC;

}
