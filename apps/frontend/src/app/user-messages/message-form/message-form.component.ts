import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextarea } from 'primeng/inputtextarea';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService, ConfirmationService } from 'primeng/api';

import { UserMessagesService } from '../user-messages.service';
import { MessageUpdateService } from '../message-update.service';

@Component({
  selector: 'app-message-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    InputTextarea,
    ButtonModule,
    CardModule,
    ToastModule
  ],
  providers: [MessageService, ConfirmationService],
  templateUrl: './message-form.component.html',
  styleUrls: ['./message-form.component.scss']
})
export class MessageFormComponent {
  messageForm: FormGroup;
  submitted = false;
  loading = false;

  constructor(
    private fb: FormBuilder, 
    private userMessagesService: UserMessagesService,
    private messageService: MessageService,
    private messageUpdateService: MessageUpdateService
  ) {
    this.messageForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
      message: ['', [Validators.required]]
    });
  }

  // Convenience getter for easy access to form fields
  get f() { return this.messageForm.controls; }

  // Method to show success toast (for testing purposes)
  showSuccessToast(): void {
    this.messageService.add({
      key: 'main',
      severity: 'success',
      summary: 'Message Sent',
      detail: 'Thank you! Your message has been sent successfully.',
      icon: 'pi pi-check-circle',
      life: 5000
    });
  }

  // Method to show error toast (for testing purposes)
  showErrorToast(): void {
    this.messageService.add({
      key: 'main',
      severity: 'error',
      summary: 'Sending Failed',
      detail: 'Sorry, we couldn\'t send your message. Please try again.',
      icon: 'pi pi-exclamation-circle',
      life: 5000
    });
  }

  onSubmit(): void {
    this.submitted = true;

    // Stop here if form is invalid
    if (this.messageForm.invalid) {
      this.showErrorToast();
      return;
    }

    this.loading = true;
    
    // Use actual API submission
    this.userMessagesService.createMessage(this.messageForm.value)
      .subscribe({
        next: (response) => {
          this.showSuccessToast();
          this.messageForm.reset();
          this.submitted = false;
          this.loading = false;
          
          // Notify other components that a new message was added
          this.messageUpdateService.notifyMessageUpdate();
        },
        error: (error) => {
          this.showErrorToast();
          console.error('Error submitting message:', error);
          this.loading = false;
        }
      });
  }
}
