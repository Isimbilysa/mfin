import { AbstractEntityDto, FieldNameConstants } from "@ifmis/ifmis-libs";

/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This class represents a Data Transfer Object (DTO) for Stock Item Units.
 */
@FieldNameConstants()
export class StockItemUnitDto extends AbstractEntityDto {
    /**
     * The name
     */
    name: string;
    /**
     * The code
     */
    code: string;
    /**
     * The description
     */
    description: string;
    /**
     * The createdAt
     */
    createdAt: string;
    /**
     * The updatedAt
     */
    updatedAt: string;
    /**
     * The itemsPerUnit
     */
    itemsPerUnit: number;
    /**
     * The masterData
     */
    masterData: boolean;

    static Fields: { [key: string]: string };
}
