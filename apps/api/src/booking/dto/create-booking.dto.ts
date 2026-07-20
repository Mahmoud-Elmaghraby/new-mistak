import {
  IsString,
  IsNotEmpty,
  IsEnum,
  Matches,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { SessionType, SessionMode } from '../../generated/prisma/enums';

export class CreateBookingDto {
  @IsString()
  @MinLength(2)
  studentName: string;

  @IsString()
  @Matches(/^01[0125][0-9]{8}$/, {
    message: 'رقم التليفون لازم يكون رقم مصري صحيح (مثال: 01012345678)',
  })
  studentPhone: string;

  @IsString()
  @IsNotEmpty()
  grade: string;

  @IsEnum(SessionType)
  sessionType: SessionType;

  @IsEnum(SessionMode)
  preferredMode: SessionMode;

  @ValidateIf((o) => o.sessionType === 'MONTHLY')
  @IsString()
  @IsNotEmpty()
  groupId?: string;
}
