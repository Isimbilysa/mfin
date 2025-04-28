/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { Injectable } from '@angular/core';

/**
 * The Class CurrencyFormatterUtil
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Injectable({
  providedIn: 'root'
})
export class CurrencyFormatterUtil {

  constructor() { }

  formatToUi(amount: number | null | undefined): string | null {
    if (amount === null || amount === undefined) {
      return null;
    }
    
    // Format the number to "###,##0 FRW"
    return this.formatCurrency(amount) + ' FRW';
  }

  private formatCurrency(amount: number): string {

    // using Intl.NumberFormat for formatting
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }
}
