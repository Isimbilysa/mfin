/**
 * The Class FilterOperationDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class FilterOperationDto {

    /** The property. */
    property: String;

    /** The operation. */
    operation: String;

    /** The value. */
    value: Object;

    /** The join property check */
    joinProperty: boolean = false;

    /** The join entity @ManyToOne or @OneToOne relation field name ex:department. */
    joinEntity: String;

    constructor(property: String,operation: String, value: Object ,joinProperty: boolean , joinEntity: String){
        this.property = property;
        this.operation = operation;
        this.value = value;
        this.joinProperty = joinProperty;
        this.joinEntity = joinEntity;
    }
}
