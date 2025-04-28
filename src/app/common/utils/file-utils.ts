/********************************************************************************
 * Copyright MINECOFIN 2024
 * 
 * Ministry of Finance Kigali Rwanda
 *
 * All Rights reserved.
 *
 ********************************************************************************/

import { Injectable } from "@angular/core";

/**
 * The Class FileUtil.
 * 
 * @author Alice Umugwaneza
 * @version 1.0
 * 
 */

@Injectable({
    providedIn: 'root'
})
export class FileUtil {

    downloadBase64File(base64Data: string, fileName: string, mimeType: string): void {
        try {
            // Decode Base64 to binary
            const byteCharacters = atob(base64Data);
            const byteNumbers = new Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            const byteArray = new Uint8Array(byteNumbers);

            // Create Blob and download link
            const blob = new Blob([byteArray], { type: mimeType });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();

            // Cleanup
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error downloading file:', error);
        }
    }

    fileToBase64(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file); // Read the file as a Data URL
            reader.onload = () => {
                // Extract Base64 part (removing the data URI scheme)
                const base64String = (reader.result as string).split(',')[1];
                resolve(base64String);
            };

            reader.onerror = error => reject(error);
        });
    }

}
