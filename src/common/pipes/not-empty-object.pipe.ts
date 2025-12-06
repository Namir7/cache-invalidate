import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class NotEmptyObjectPipe implements PipeTransform {
  transform(value: Record<string, unknown>, metadata: ArgumentMetadata) {
    const isValid = Object.keys(value).length > 0;

    if (!isValid) {
      throw new BadRequestException(
        `Provided ${metadata.type} should be not empty`,
      );
    }

    return value;
  }
}
