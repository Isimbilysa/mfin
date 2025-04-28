/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { formatDate } from '@angular/common';
import { Injectable } from '@angular/core';

/**
 * The Class DateFormatterUtil.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Injectable({
  providedIn: 'root'
})
export class DateFormatterUtil {

  constructor() { }

  formatToUi(value: Date | null | undefined): String | null {
    if (value === null || value === undefined) {
      return null;
    }
    return formatDate(value, 'dd-MM-yyyy', 'en-US');
  }
}
