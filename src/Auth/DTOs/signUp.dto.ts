import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsString,
  Length,
  Matches,
  IsNotEmpty,
  IsEnum,
} from 'class-validator';
import { UserType } from 'Shared/constants';

const PASSWORD_REGEX =
  /^(?=.*[0-9])(?=.*[!@#$%^&*()_\-+=[\]{};':"\\|,.<>/?]).{8,}$/;
const PASSWORD_MESSAGE =
  'Password must be at least 8 characters long and include at least one number and one special character.';

export class signUpDTO {
  @IsString()
  @IsNotEmpty({ message: 'username is required' })
  @Length(3, 100, { message: 'username must be between 3 and 100 characters' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  username: string;

  @IsEmail({}, { message: 'email must be a valid email address' })
  @IsNotEmpty({ message: 'email is required' })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'password is required' })
  @Matches(PASSWORD_REGEX, { message: PASSWORD_MESSAGE })
  password: string;
  @IsEnum(UserType)
  @IsNotEmpty()
  @Transform(({ value }) =>
    typeof value === 'string' ? value?.toUpperCase() : value,
  )
  userType: UserType;
}
