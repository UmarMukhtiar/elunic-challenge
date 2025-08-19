export interface UserMessage {
  id?: number;
  name: string;
  email: string;
  message: string;
  createdAt?: Date;
}

export interface UserMessageResponse {
  messages: UserMessage[];
  total: number;
  page: number;
  limit: number;
}
