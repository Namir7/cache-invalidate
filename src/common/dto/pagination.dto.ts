import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDefined, IsInt, Max, Min } from 'class-validator';

export class Pagination {
  @ApiProperty({
    type: 'number',
    format: 'integer',
    minimum: 1,
  })
  @Type(() => Number)
  @IsDefined()
  @IsInt()
  @Min(1)
  page: number;

  @ApiProperty({
    type: 'number',
    format: 'integer',
    maximum: 50,
  })
  @Type(() => Number)
  @IsDefined()
  @IsInt()
  @Max(50)
  step: number;
}
