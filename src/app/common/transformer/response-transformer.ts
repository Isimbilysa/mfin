/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { Response } from "../utils/response";
import { DataTablesResponse } from "../utils/data-tables-response";
/**
 * The Class ResponseTransformer.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class ResponseTransformer {
  public transformResponseToDataTables(response: Response): DataTablesResponse {
    return {
      draw: 1, 
      recordsTotal: response.result.content.length,
      recordsFiltered: response.result.content.length,
      data: response.result.content
    };
  }
}
