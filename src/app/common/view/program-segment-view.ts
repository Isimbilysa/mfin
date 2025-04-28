import { EOutputType } from "../utils/eoutput-type";

export class ProgramSegmentView {

    /** The id. */
    id : String;

    /** the activity code. */
    activityCode : String;

    /** The activity name. */
    activityName : String;

    /** The output code. */
    outputCode : String;

    /** The output name. */
    outputName : String;

    /** The output type. */
    outputType : EOutputType;

    /** The entity code.*/
    entityCode : String;

    /** The entity name.*/
    entityName : String;

    /** The sub program code.*/
    subProgramCode : String;

    /** The sub program name.*/
    subProgramName : String;

    /** The program code.*/
    programCode : String;

    /** The program name.*/
    programName : String;
    fiscalYearId: String;
    fiscalYearName: String;
}
