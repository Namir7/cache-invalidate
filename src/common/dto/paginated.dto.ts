import { ApiProperty } from '@nestjs/swagger';

export class Paginated<T> {
  @ApiProperty({ isArray: true })
  items: T[];

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  step: number;

  @ApiProperty({ example: 50 })
  total: number;
}
