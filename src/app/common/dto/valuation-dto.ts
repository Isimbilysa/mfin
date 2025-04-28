import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { EValuationType } from "../utils/evaluation-type";
import { ExpropriationDto } from "./expropriation/expropriation-dto";
import { PropertyDto } from "./property-dto";

export class ValuationDto extends AbstractEntityDto{
    /** The valuation number. */
    valuationNumber: String;

    /** The valuation type. */
    valuationType: EValuationType;

    /** The created at. */
    createAt: Date;

    /** The value. */
    value: Number;

    /** The description. */
    description : String;

    /** The property. */
    property: PropertyDto;
    
    /** The expropriation. */
    expropriation: ExpropriationDto;

    /** is editing enabled */
    isEditing: boolean = false;

    /** is allowed to upload */
    allowedToUpload: boolean = true;

    /**The document name. */
    documentName: string | undefined;

    /** The document id. */
    documentId: string;
}
