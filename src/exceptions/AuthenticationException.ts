import { Exception } from './Exception';

export class AuthenticationException extends Exception {
  constructor(message: string = 'Session expired. Please login again to continue') {
    super('authentication', { message }, message);
    this.message = message;
  }
}
