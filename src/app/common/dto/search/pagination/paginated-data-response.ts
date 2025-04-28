import { PaginatedResult } from "./paginated-result";
/**
 * The PaginatedDataResponse
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */

export interface PaginatedDataResponse<T> {

    result: PaginatedResult<T>;
    message: string;
    messageNumber: number;
    duration: any;

}
