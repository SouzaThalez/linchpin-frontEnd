import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-clean-simulator-dialog',
  standalone: false,
  templateUrl: './clean-simulator-dialog.html',
  styleUrl: './clean-simulator-dialog.scss',
})
export class CleanSimulatorDialog {


   form: FormGroup;
  checked = false;
  textMsg = 'Nenhum achado foi encontrado!';

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CleanSimulatorDialog>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      cleaningCategory: ['primária', Validators.required],
      date: [new Date(), Validators.required],
      simulatorCode: [data?.simulator?.code || '', Validators.required],
      findings: [''],
    });
  }

    get selectedCleaningCategory(): 'primária' | 'secundária' | null {
    return this.form.get('cleaningCategory')?.value ?? null;
  }

  checkBox(checked: boolean) {
    this.checked = checked;
    if (checked) {
      this.form.get('findings')?.reset();
    }
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.form.value,
      simulatorId: this.data?.simulator?.id,
      simulatorName: this.data?.simulator?.name,
    };

    this.dialogRef.close(payload);
  }

}
