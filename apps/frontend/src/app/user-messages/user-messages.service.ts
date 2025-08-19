import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserMessage, UserMessageResponse } from './user-message.model';

@Injectable({
  providedIn: 'root'
})
export class UserMessagesService {
  private apiUrl = '/api/messages';

  constructor(private http: HttpClient) { }

  createMessage(message: UserMessage): Observable<UserMessage> {
    return this.http.post<UserMessage>(this.apiUrl, message);
  }

  getMessages(page: number = 1, limit: number = 3): Observable<UserMessageResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());
      
    return this.http.get<UserMessageResponse>(this.apiUrl, { params });
  }

  getMessage(id: number): Observable<UserMessage> {
    return this.http.get<UserMessage>(`${this.apiUrl}/${id}`);
  }
}
