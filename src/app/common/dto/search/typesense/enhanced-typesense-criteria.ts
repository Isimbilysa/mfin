import { AbstractCriteria } from "../util/abstract-criteria";
import { ConditionField } from "./condition-field";
import { TypesenseField } from "./typesense-field";
/**
 * The EnhancedTypesenseCriteria
 * 
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
export class EnhancedTypesenseCriteria extends AbstractCriteria {

    /**
        * The value
        */

    value: Object;
    /**
     * The fields
     */

    fields: Array<TypesenseField> = [];

    /**
     * The condition fields
     */
    conditionFields: Array<ConditionField> = [];
}
