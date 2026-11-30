import {
 IsEmail,
 IsString,
 IsNotEmpty,
 MaxLength,
 MinLength,
} from 'class-validator';

export class CreateUserDto {
 @IsString()
 @IsNotEmpty()
 @MaxLength(255)
 keycloakId: string;

 @IsEmail()
 @MaxLength(255)
 email: string;

 @IsString()
 @MinLength(3)
 @MaxLength(50)
 username: string;

 @IsString()
 @IsNotEmpty()
 @MaxLength(100)
 displayName: string;
}