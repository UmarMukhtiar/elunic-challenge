import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { UserMessagesService } from '../user-messages.service';
import { UserMessage } from '../user-message.model';
import { MessageUpdateService } from '../message-update.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    CardModule,
    ButtonModule,
    TagModule,
    ToastModule
  ],
  providers: [MessageService],
  templateUrl: './message-list.component.html',
  styleUrls: ['./message-list.component.scss']
})
export class MessageListComponent implements OnInit, OnDestroy {
  messages: UserMessage[] = [];
  totalMessages: number = 0;
  loading: boolean = false;
  first: number = 0;
  rows: number = 3;
  private messageUpdateSubscription!: Subscription;
  
  constructor(
    private userMessagesService: UserMessagesService,
    private messageService: MessageService,
    private messageUpdateService: MessageUpdateService
  ) {}
  
  ngOnInit(): void {
    // Load messages initially
    this.loadMessages();
    
    // Subscribe to message updates
    this.messageUpdateSubscription = this.messageUpdateService.messageUpdate$.subscribe(() => {
      // Reload messages when notified of updates
      this.loadMessages();
    });
  }
  
  ngOnDestroy(): void {
    // Clean up subscription to prevent memory leaks
    if (this.messageUpdateSubscription) {
      this.messageUpdateSubscription.unsubscribe();
    }
  }
  
  loadMessages(page: number = 1): void {
    this.loading = true;
    
    this.userMessagesService.getMessages(page, this.rows).subscribe({
      next: (response) => {
        this.messages = response.messages;
        this.totalMessages = response.total;
        this.loading = false;
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load messages. Please try again.'
        });
        console.error('Error loading messages:', error);
        this.loading = false;
      }
    });
  }
  
  onPageChange(event: any): void {
    // PrimeNG pagination is 0-based, but our API is 1-based
    const page = Math.floor(event.first / event.rows) + 1;
    this.first = event.first;
    this.rows = event.rows;
    this.loadMessages(page);
  }
  
  formatDate(date: Date | string): string {
    if (!date) return '';
    const dateObj = new Date(date);
    return dateObj.toLocaleString();
  }
}
