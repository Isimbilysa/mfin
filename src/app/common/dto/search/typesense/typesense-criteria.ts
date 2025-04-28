import { AbstractCriteria } from "../util/abstract-criteria";
import { TypesenseField } from "./typesense-field";
/**
 * The TypesenseCriteria
 * 
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
export class TypesenseCriteria extends AbstractCriteria {

    /**
     * The value
     */

    value: Object;
    /**
     * The fields
     */

    fields: Array<TypesenseField> = [];
}
