import { AbstractEntityDto, FieldNameConstants } from "@ifmis/ifmis-libs";
import { EDepartmentStatus } from "./e-department-status";
/**
 * @author Emmanuel SIBORUREMA
 * @version 1.0.0
 * @description This DTO represents a department in the administrative module.
 * It extends the AbstractEntityDto to inherit common properties like id, createdAt, and updated
 */

@FieldNameConstants()
export class DepartmentDto extends AbstractEntityDto {
    /**
     * The department number
     */
    departmentNumber: string;
    /**
     * The department code
     */
    departmentName: string;
    /**
     * The cost center code
     */
    costCenterCode: string;
    /**
     * The created at timestamp
     */
    createdAt: string;
    /**
     * The updated at timestamp
     */
    updatedAt: string;
    /**
     * The department header user ID
     */
    departmentHeaderUserId: string;
    /**
     * The department header ID
     */
    departmentHeaderId: string;
    /**
     * The description 
     */
    description: string;
    /**
     * The status of the department
     */
    status: EDepartmentStatus;

    static Fields: { [key: string]: string };
}
