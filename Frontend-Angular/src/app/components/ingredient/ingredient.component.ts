import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ingredient } from 'src/app/models/ingredient';

@Component({
  selector: 'app-ingredient',
  templateUrl: './ingredient.component.html',
  styleUrls: ['./ingredient.component.css'],
})
export class IngredientComponent {
  @Input() ingredient!: Ingredient;
  @Input() selected = false;

  @Output() selectionChange = new EventEmitter<boolean>();

  onSelectionChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.selectionChange.emit(checkbox.checked);
  }

}
