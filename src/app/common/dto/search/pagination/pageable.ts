import { Sort } from "./sort";
/**
 * The Pageable
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */

export interface Pageable {
    pageNumber: number;
    pageSize: number;
    sort: Sort;
    offset: number;
    unpaged: boolean;
    paged: boolean;
}
