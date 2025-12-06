import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { mergeMap, Observable, of } from 'rxjs';
import { Request } from 'src/common/types/request.type';
import { sortUrlQueryParams } from 'src/utils/url';
import { CacheService } from '../cache.service';

@Injectable()
export class CacheInterceptor<T> implements NestInterceptor {
  constructor(private cacheService: CacheService<T>) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest<Request>();

    // if (req.method === 'POST') {
    //   return this._handleCreate(req, next);
    // }

    if (req.method === 'GET') {
      return this._handeRead(req, next);
    }

    // if (req.method === 'PATCH') {
    //   return this._handleUpdate(req, next);
    // }

    // if (req.method === 'DELETE') {
    //   return this._handleDelete(req, next);
    // }

    return next.handle();
  }

  // private _handleCreate(
  //   req: Request,
  //   next: CallHandler,
  // ): Promise<Observable<any>> {
  //   throw new NotImplementedException();
  // }

  private async _handeRead(
    req: Request,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const key = this.generateKey(req);
    const cached = await this.cacheService.get(key);

    if (cached) return of(cached);

    return next.handle().pipe(
      mergeMap(async (data: T) => {
        // TODO: сделать нормальным
        const meta = (data: any) => ({
          backmapIds: data.items ? data.items.map(({ id }) => id) : data,
          total: data.total || -1,
        });

        // TODO: перенести в параменты Interceptor-а
        await this.cacheService.read(key, data, meta);
        return data;
      }),
    );
  }

  // private _handleUpdate(req: Request, next: CallHandler): Observable<any> {
  //   const key = this.generateKey(req);

  //   return next.handle().pipe(
  //     mergeMap(async (data: T) => {
  //       await this.cacheService.set(key, data);
  //       return data;
  //     }),
  //   );
  // }

  // private _handleDelete(req: Request, next: CallHandler): Observable<any> {
  //   const key = this.generateKey(req);

  //   return next.handle().pipe(
  //     mergeMap(async (data: T) => {
  //       await this.cacheService.clear(key);
  //       return data;
  //     }),
  //   );
  // }

  private generateKey(request: Request): string {
    return sortUrlQueryParams(request.url);
  }
}
