import { Pageable } from "./pageable";
import { Sort } from "./sort";

/**
 * The PaginatedResult
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
export interface PaginatedResult<T> {

    content: Array<T>;
    pageable: Pageable;
    sort: Sort;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    first: boolean;
    numberOfElements: number;
    empty: boolean;

}
