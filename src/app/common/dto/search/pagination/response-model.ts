

/**
 * The ResponseModel
 * @author Emmanuel SIBORUREMA
 * @version 1.0
 */
export interface ResponseModel<T> {

    result: T;

    message: string;

    messageNumber: number;

    dateTime: string;
}
