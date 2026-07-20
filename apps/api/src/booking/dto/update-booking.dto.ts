import { IsEnum, IsOptional } from 'class-validator';
import { SessionType, BookingStatus } from '../../generated/prisma/enums';

export class UpdateBookingDto {
  @IsOptional()
  @IsEnum(SessionType)
  sessionType?: SessionType;

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;
}
