import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty } from '@nestjs/swagger';
import { CreatePostDto } from './create-post.dto';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  @ApiProperty({ maxLength: 100, required: false })
  title: string;

  @ApiProperty({ maxLength: 200, required: false })
  description: string;
}
