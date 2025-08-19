import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageUpdateService {
  // Subject to emit events when messages are updated
  private messageUpdateSource = new Subject<void>();
  
  // Observable that components can subscribe to
  messageUpdate$ = this.messageUpdateSource.asObservable();
  
  // Method to notify subscribers that messages have been updated
  notifyMessageUpdate(): void {
    this.messageUpdateSource.next();
  }
}
