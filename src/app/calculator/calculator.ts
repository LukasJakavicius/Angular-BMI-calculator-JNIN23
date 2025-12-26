import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css',
})
export class Calculator {
    public weight: number|null = null;
    public height: number|null = null;
    public bmi: string|null = null;

    public CalculateBMI(){
        if(this.weight != null && this.height != null){
	this.bmi = (this.weight / (this.height * this.height)).toFixed(2);
	}
    }
}
