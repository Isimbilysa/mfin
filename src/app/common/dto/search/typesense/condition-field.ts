
/**
 * The ConditionField
 * 
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
export class ConditionField {

    /**
   * The name of the field
   */
    name: string;
    /**
     * The join field
     */
    joinField?: boolean = false;

    /**
     * The join entity
     */
    joinEntity?: string;
    /**
     * The value of the field
     */
    value: Object;
}
