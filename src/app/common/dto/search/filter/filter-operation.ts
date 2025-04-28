/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

/**
 * The Class FilterOperation.
 * 
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */

export class FilterOperation {

    /** The field. */
    field: String;

    /** The operation. */
    operation: String;

    /** The value. */
    value: Object;

    /** The join field check */
    joinField?: boolean = false;

    /** The join entity @ManyToOne or @OneToOne relation field name ex:department. */
    joinEntity?: String;

    constructor(field: String, operation: String, value: Object, joinField?: boolean, joinEntity?: String) {
        this.field = field;
        this.operation = operation;
        this.value = value;
        this.joinField = joinField;
        this.joinEntity = joinEntity;
    }
}
