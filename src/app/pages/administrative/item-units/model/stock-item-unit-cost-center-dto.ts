import { AbstractEntityDto, FieldNameConstants } from "@ifmis/ifmis-libs";
import { StockItemUnitDto } from "./stock-item-unit-dto";

/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This file defines the StockItemUnitCostCenterDto class, which is used to represent a cost center for a stock item unit.
 */
@FieldNameConstants()
export class StockItemUnitCostCenterDto{

    /**
     * The costCenterCode
     */
    costCenterCode: string;
    /**
     * The costCenterId
     */
    costCenterId?: string;
/**
 * The createdAt
 */
    createdAt?: string;
    /**
     * The updatedAt
     */
    updatedAt?: string;
    /**
     * The itemUnit
     */
    itemUnit: StockItemUnitDto;


    static Fields:{[key: string]: string};
}
