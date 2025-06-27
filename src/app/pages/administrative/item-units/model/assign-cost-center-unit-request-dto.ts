import { StockItemUnitCostCenterDto } from "./stock-item-unit-cost-center-dto";
/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This file defines the AssignCostCenterUnitRequestDto class, which is used to represent a request to assign cost centers to stock item units.
 */
export class AssignCostCenterUnitRequestDto {
    /**
     * The  unitCostCenters
     */
    unitCostCenters: Array<StockItemUnitCostCenterDto>;
    /**
     * The costCenterCode
     */
    costCenterCode: string;
}
