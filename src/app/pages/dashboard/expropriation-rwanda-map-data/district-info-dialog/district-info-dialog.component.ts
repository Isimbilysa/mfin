// district-info-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-district-info-dialog',
  template: `
    <div class="district-info">
      <h2 mat-dialog-title>{{ data.districtName }}</h2>
      <div mat-dialog-content>
        <p>Additional information about {{ data.districtName }} goes here</p>
      </div>
      <div mat-dialog-actions>
        <button mat-button (click)="onNoClick()">Close</button>
      </div>
    </div>
  `
})
export class DistrictInfoDialogComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<DistrictInfoDialogComponent>
  ) {}

  onNoClick(): void {
    this.dialogRef.close();
  }
}