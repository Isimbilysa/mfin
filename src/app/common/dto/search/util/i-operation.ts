/**
 * The IOperation
 * @author Emmanuel SIBORUREMA 
 * @version 1.0
 */

export class IOperation {

	/** The contains. */
	static CONTAINS = "cn";

	/** The does not contain. */
	static DOES_NOT_CONTAIN = "nc";

	/** The equal. */
	static EQUAL = "eq";

	/** The not equal. */
	static NOT_EQUAL = "ne";

	/** The start with. */
	static START_WITH = "sw";

	/** The does not start with. */
	static DOES_NOT_START_WITH = "sn";

	/** The ends with. */
	static ENDS_WITH = "ew";

	/** The does not end with. */
	static DOES_NOT_END_WITH = "en";

	/** The null. */
	static NULL = "nu";

	/** The not null. */
	static NOT_NULL = "nn";

	/** The greater than. */
	static GREATER_THAN = "gt";

	/** The greater than equal. */
	static GREATER_THAN_EQUAL = "ge";

	/** The less than. */
	static LESS_THAN = "lt";

	/** The less than equal. */
	static LESS_THAN_EQUAL = "le";
}
