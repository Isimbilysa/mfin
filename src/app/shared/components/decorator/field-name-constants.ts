/**
 * The function FieldNameConstants.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export function FieldNameConstants() {
    return function (constructor: any) {
      const fieldNames = Object.getOwnPropertyNames(new constructor());
      constructor.Fields = {};
      fieldNames.forEach(fieldName => {
        constructor.Fields[fieldName] = fieldName;
      });
    };
  }

