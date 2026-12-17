import { Controller, ForbiddenException, Get, HttpCode, Param, Post } from '@nestjs/common';
import { ReservationsService } from './reservations.service';

@Controller()
export class ReservationsController {
  constructor(private readonly service: ReservationsService) {}

  @Get('reservations')
  list() {
    return this.service.list();
  }

  @Get('policy/cancel')
  policy() {
    return this.service.policy();
  }

  @Post('reservations/:id/cancel')
  @HttpCode(200)
  cancel(@Param('id') id: string) {
    return this.service.cancel(id);
  }

  /** E2E 전용: FAKE_NOW가 켜져 있을 때만 데이터를 처음 상태로 되돌린다. */
  @Post('test/reset')
  @HttpCode(204)
  reset() {
    if (!process.env.FAKE_NOW) throw new ForbiddenException();
    this.service.reset();
  }
}
