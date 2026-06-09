import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'loan_form_2';
@ViewChild('Form')Form!:NgForm;
  onFormSubmit(){
     if(this.Form.valid){
      console.log(this.Form.controls);
     }
  }
}
