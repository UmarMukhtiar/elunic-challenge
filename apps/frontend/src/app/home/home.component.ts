import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageFormComponent } from '../user-messages/message-form/message-form.component';
import { MessageListComponent } from '../user-messages/message-list/message-list.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MessageFormComponent, MessageListComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  constructor() {}
} 
