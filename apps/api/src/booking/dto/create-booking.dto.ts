import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsDateString,
  Matches,
  MinLength,
} from 'class-validator';
import { SessionType } from '../../generated/prisma/enums';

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

  @IsDateString()
  date: string;

  @IsString()
  @IsNotEmpty()
  timeSlot: string;
}
