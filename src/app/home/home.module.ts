import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { ThemeModule } from '../@theme/theme.module';
import { CoreModule } from '../@core/core.module';
import { SearchComponent } from './search/search.component';
import { ShortcutsComponent } from './shortcuts/shortcuts.component';
import { BudgetsComponent } from './budgets/budgets.component';
import { BillsToPayComponent } from './bills-to-pay/bills-to-pay.component';
import { BillsToReceiveComponent } from './bills-to-receive/bills-to-receive.component';
import { CashFlowComponent } from './cash-flow/cash-flow.component';
import { MonthlyPaymentComponent } from './monthly-payment/monthly-payment.component';
import { PurchasesComponent } from './purchases/purchases.component';
import { TrainingComponent } from './training/training.component';
import { BillboardComponent } from './billboard/billboard.component';
import { BackupComponent } from './backup/backup.component';
import { SupportComponent } from './support/support.component';

@NgModule({
  declarations: [
    HomeComponent,
    SearchComponent,
    ShortcutsComponent,
    BudgetsComponent,
    BillsToPayComponent,
    BillsToReceiveComponent,
    CashFlowComponent,
    MonthlyPaymentComponent,
    PurchasesComponent,
    TrainingComponent,
    BillboardComponent,
    BackupComponent,
    SupportComponent,
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    ThemeModule,
    CoreModule,
  ]
})
export class HomeModule { }
