import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-search-input',
  templateUrl: './search-input.component.html',
  styleUrl: './search-input.component.scss'
})
export class SearchInputComponent {

  @Input() searchInput: string = '';
  @Input() placeholder: string = 'Search...'; // Customizable placeholder
  @Input() debounceTime: number = 300; // Debounce time in ms
  @Output() searchInputUpdate = new EventEmitter<string>();
  private timeout : any;
  
  @Input() label: string = 'Search';
  // @Input() placeholder: string = 'Search here....';

  @Output() actionEvent = new EventEmitter<Event>();
   
  onSearchFilter(event: Event): void {
    this.actionEvent.emit(event);  // Emit the event
  }
}
