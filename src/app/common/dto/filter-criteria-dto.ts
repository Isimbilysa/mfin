/**
 * The Class FilterCriteriaDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

import { FilterOperationDto } from "./filter-operation-dto";

export class FilterCriteriaDto {

    /*the default page number*/
    pageNum: Number = 0;

    /*  the default page size*/
    pageSize: Number = 10;

    /* the filters*/
    filters: FilterOperationDto[] = [];

    /* the data options*/
    dataOption: String = "any";
}
