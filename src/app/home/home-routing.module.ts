import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { ShortcutsComponent } from './shortcuts/shortcuts.component';
import { SearchComponent } from './search/search.component';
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

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      {
        path: 'shortcuts',
        component: ShortcutsComponent,
      },
      {
        path: 'search',
        component: SearchComponent
      },
      {
        path: 'budgets',
        component: BudgetsComponent
      },
      {
        path: 'bills-to-pay',
        component: BillsToPayComponent
      },
      {
        path: 'bills-to-receive',
        component: BillsToReceiveComponent
      },
      {
        path: 'cash-flow',
        component: CashFlowComponent
      },
      {
        path: 'monthly-payment',
        component: MonthlyPaymentComponent
      },
      {
        path: 'purchases',
        component: PurchasesComponent
      },
      {
        path: 'training',
        component: TrainingComponent
      },
      {
        path: 'billboard',
        component: BillboardComponent
      },
      {
        path: 'backup',
        component: BackupComponent
      },
      {
        path: 'support',
        component: SupportComponent
      },
      {
        path: '',
        redirectTo: 'billboard',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
