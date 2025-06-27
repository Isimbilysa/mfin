import { FieldNameConstants } from "@ifmis/ifmis-libs";

/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This class represents a Data Transfer Object (DTO) for Cost Center.
 */
@FieldNameConstants()
export class CostCenterDto {
    /**
     * The id
     */
    id: string;
    /**
     * The costCenter
     */
    costCenter: string;
    /**
     * The costCenterCode
     */
    costCenterCode: string;
    /**
     * The static
     */
    static Fields: { [key: string]: string };
}
