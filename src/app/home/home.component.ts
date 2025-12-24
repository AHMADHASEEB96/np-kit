import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})



export class HomeComponent {
  newCallbackForm: FormGroup;
  isSchedulingCB: boolean = false;
  //

  constructor(
    private fb: FormBuilder
  ) {
    this.newCallbackForm = this.fb.group({
      cbCustomerName: ['', [Validators.required, Validators.minLength(5)]],
      cbAccNumber: ['', []],
      BCBNumber: ['', Validators.required],
      cbNote: ['', Validators.required],
      cdDate: ['', Validators.required],
      cdTime: ['', Validators.required]
    })
  }
  ngOnInit() {
    console.log(this.callbackFormControls)
  }

  // Get the form controls 
  get callbackFormControls(): any {
    return this.newCallbackForm.controls;
  }

  // Validate controls 

  isControlValid(controlName: string) {
    let control = this.callbackFormControls[controlName];
    return control.invalid && control.touched;
  }

  scheduleCb() {
    console.log(this.newCallbackForm.value)
  }
}

