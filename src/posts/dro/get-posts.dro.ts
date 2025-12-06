import { ApiProperty } from '@nestjs/swagger';
import { Paginated } from 'src/common/dto/paginated.dto';
import { Post } from '../entities/post.entity';

export class GetPostsDro extends Paginated<Post> {
  @ApiProperty({ type: [Post] })
  items: Post[];
}
