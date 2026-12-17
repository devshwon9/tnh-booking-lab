import { Module } from '@nestjs/common';
import { ReservationsModule } from './reservations/reservations.module';
import { BillingModule } from './billing/billing.module';
import { PrescriptionsModule } from './prescriptions/prescriptions.module';
import { ClockModule } from './common/clock.module';

@Module({
  imports: [ClockModule, BillingModule, PrescriptionsModule, ReservationsModule],
})
export class AppModule {}
