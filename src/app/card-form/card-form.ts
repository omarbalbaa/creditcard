import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { Input } from '../input/input';
import { DateFormControl } from '../utils/date-form-control';
import { Card } from "../card/card";

@Component({
  selector: 'app-card-form',
  imports: [ReactiveFormsModule, Input, Card],
  templateUrl: './card-form.html',
  styleUrl: './card-form.css',
})
export class CardForm {
  cardForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(60),
    ]),
    cardNumber: new FormControl('', [
      Validators.required,
      Validators.minLength(16),
      Validators.maxLength(16)
    ]),
    expiration: new DateFormControl('', [
      Validators.required,
      Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)
    ]),
    securityCode: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(3)
    ])
  });
  constructor() {
    console.log(this.cardForm.get('name'));
  }
  onSubmit(){
    console.log("form submitted");
  }
  onResetClick() {
    this.cardForm.reset();    
  }
}
