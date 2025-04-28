
/**
 * The TypesenseField
 * 
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
export class TypesenseField {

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
}
