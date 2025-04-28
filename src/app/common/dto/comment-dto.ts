/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { AbstractEntityDto } from "../utils/abstract-entity-dto";
import { ECommentStatus } from "../utils/ecomment-status";
import { ExpropriationDto } from "./expropriation/expropriation-dto";

/**
 * The Class CommentDto.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */


export class CommentDto extends AbstractEntityDto{
    /** The content. */
    content?: String;

    /** The created at. */
    createdAt?: Date;

    /** The status. */
    status?: ECommentStatus;

    /** The expropriation. */
    expropriation?: ExpropriationDto;
}
