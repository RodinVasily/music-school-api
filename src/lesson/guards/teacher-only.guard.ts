import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class TeacherOnlyGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const teacherHeader = request.headers['teacher'];

    // Check if the "Teacher: true" header is present
    if (teacherHeader === 'true') {
      return true;
    }

    // If not, throw a ForbiddenException
    throw new ForbiddenException(
      'Only teachers can approve lessons. Please provide "Teacher: true" header.',
    );
  }
}
