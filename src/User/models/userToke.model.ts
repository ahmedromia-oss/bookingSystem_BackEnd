import { UserType } from 'Shared/constants';

export class UserToken {
  sub: string;
  type: UserType;
  Approved: boolean;
}
