import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { CacheInterceptor } from 'src/cache/interceptors/cache.interceptor';
import { CommonException } from 'src/common/common-exception';
import { Pagination } from 'src/common/dto/pagination.dto';
import { NotEmptyObjectPipe } from 'src/common/pipes/not-empty-object.pipe';
import { GetPostsDro } from './dro/get-posts.dro';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post as PostEntity } from './entities/post.entity';
import { PostsService } from './posts.service';

@Controller('posts')
@ApiResponse({ status: 400, type: CommonException })
@UseInterceptors(CacheInterceptor)
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Get(':id')
  @ApiResponse({ status: 404, type: CommonException })
  async getPost(@Param('id', ParseUUIDPipe) id: string) {
    const post = await this.postsService.getOne(id);

    if (!post) {
      throw new NotFoundException(`Post not found`);
    }

    return post;
  }

  @Get()
  @ApiResponse({ status: 200, type: GetPostsDro })
  getPosts(@Query() pagination: Pagination) {
    return this.postsService.getMany({ pagination });
  }

  @Post()
  @ApiResponse({ status: 201, type: PostEntity })
  @ApiResponse({ status: 409, type: CommonException })
  createPost(@Body() dto: CreatePostDto) {
    return this.postsService.create(dto);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, type: PostEntity })
  @ApiResponse({ status: 404, type: CommonException })
  @ApiResponse({ status: 409, type: CommonException })
  updatePost(
    @Param('id') id: string,
    @Body(NotEmptyObjectPipe) dto: UpdatePostDto,
  ) {
    return this.postsService.update(id, dto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, type: PostEntity })
  @ApiResponse({ status: 404, type: CommonException })
  deletePost(@Param('id') id: string) {
    return this.postsService.remove(id);
  }
}
