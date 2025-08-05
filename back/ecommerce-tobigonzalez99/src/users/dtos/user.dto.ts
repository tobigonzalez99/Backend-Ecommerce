import { ApiHideProperty, PickType } from '@nestjs/swagger';
import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  /**
   * @description Esta propiedad debe ser el email del usuario
   * @example pocha@mail.com
   */
  @IsNotEmpty()
  @IsEmail()
  email: string;
  /**
   * @description Esta propiedad debe ser el nombre del usuario
   * @example Pocha
   */
  @IsString()
  @MinLength(3)
  name: string;
  /**
   * @description Esta propiedad debe ser la contraseña del usuario
   * @example Password123!
   */
  @MaxLength(15)
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      minUppercase: 1,
    },
    {
      message:
        'La contraseña debe tener al menos una letra mayuscula, una letra minuscula, un simbolo y un numero',
    },
  )
  password: string;
  /**
   * @description Esta propiedad debe ser la direccion del usuario
   * @example CalleFalsa 123
   */
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(80)
  address: string;
  /**
   * @description Esta propiedad debe ser el numero de telefono del usuario
   * @example 22222222
   */
  @IsNotEmpty()
  @IsNumber()
  phone: number;
  /**
   * @description Esta propiedad debe ser el pais del usuario
   * @example Argentina
   */
  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  country: string;
  /**
   * @description Esta propiedad debe ser la ciudad del usuario
   * @example Chaves
   */
  @IsNotEmpty()
  @IsString()
  @MinLength(5)
  @MaxLength(20)
  city: string;
  @IsEmpty()
  @ApiHideProperty()
  isAdmin: boolean;
}

export class loginDto extends PickType(CreateUserDto, ['email', 'password']) {}
