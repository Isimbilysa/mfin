/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/


/**
 * The Class ErrorExtractUtil.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

export class ErrorExtractUtil {

  public extractText(obj: any): string {
    var textArray: string[] = [];

    for (var key in obj) {
      if (typeof obj[key] === 'string') {
        textArray.push(obj[key]);
      } else if (typeof obj[key] === 'object') {
        textArray = textArray.concat(this.extractText(obj[key]));
      }
    }
    var uniqueTextArray = Array.from(new Set(textArray));
    var text = uniqueTextArray.join('\n');

    return text;
  }
}
