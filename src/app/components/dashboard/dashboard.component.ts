import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { BudgetStateService } from '../../services/budget-state.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-5 md:p-6">
          <h2 class="text-sm font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-3 mb-4">Resumen Financiero</h2>
          <div class="flex flex-col gap-4">
            <div class="bg-slate-50 p-4 rounded-lg border border-slate-100 flex justify-between items-center">
              <div>
                <div class="text-xs text-slate-500 font-medium uppercase">Ingreso Actual</div>
                <div class="text-2xl font-bold text-slate-800">{{ state.currency() }} {{ state.totalActualIncome() | number:'1.2-2' }}</div>
              </div>
              <div class="text-right text-xs text-slate-400">
                <div>Ppto.</div><div>{{ state.currency() }}{{ state.totalBudgetedIncome() | number:'1.2-2' }}</div>
              </div>
            </div>
            <div class="bg-slate-50 p-4 rounded-lg border border-slate-100 flex justify-between items-center">
              <div>
                <div class="text-xs text-slate-500 font-medium uppercase">Total Gastado</div>
                <div class="text-2xl font-bold text-slate-800">{{ state.currency() }} {{ state.totalActualExpenses() | number:'1.2-2' }}</div>
              </div>
              <div class="text-right text-xs text-slate-400">
                <div>Ppto.</div><div>{{ state.currency() }}{{ state.totalBudgetedExpenses() | number:'1.2-2' }}</div>
              </div>
            </div>
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-100 flex justify-between items-center">
              <div>
                <div class="text-xs text-blue-600 font-medium uppercase">Total Ahorrado</div>
                <div class="text-2xl font-bold text-blue-900">{{ state.currency() }} {{ state.totalActualSavings() | number:'1.2-2' }}</div>
              </div>
              <div class="text-right text-xs text-blue-500">
                <div>Libre</div><div class="font-semibold">{{ state.currency() }}{{ state.remainingActual() | number:'1.2-2' }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-5 md:p-6">
          <h2 class="text-sm font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-3 mb-4">Análisis 50/30/20</h2>
          
          <div class="mb-5">
            <div class="flex justify-between items-end mb-1 text-sm font-medium">
              <span class="text-slate-700">Necesidades <span class="text-slate-400 text-xs font-normal">(50%)</span></span>
              <span [class]="state.percentNeeds() > 50 ? 'text-red-500 font-bold' : 'text-slate-700'">{{ state.percentNeeds() | number:'1.1-1' }}%</span>
            </div>
            <progress class="progress progress-primary w-full h-2" [value]="state.percentNeeds()" max="100"></progress>
            <div class="text-xs text-slate-500 mt-1">{{ state.currency() }} {{ state.totalNeeds() | number:'1.2-2' }} ejecutado</div>
          </div>

          <div class="mb-5">
            <div class="flex justify-between items-end mb-1 text-sm font-medium">
              <span class="text-slate-700">Deseos <span class="text-slate-400 text-xs font-normal">(30%)</span></span>
              <span [class]="state.percentWants() > 30 ? 'text-red-500 font-bold' : 'text-slate-700'">{{ state.percentWants() | number:'1.1-1' }}%</span>
            </div>
            <progress class="progress progress-neutral w-full h-2" [value]="state.percentWants()" max="100"></progress>
            <div class="text-xs text-slate-500 mt-1">{{ state.currency() }} {{ state.totalWants() | number:'1.2-2' }} ejecutado</div>
          </div>

          <div class="mb-2">
            <div class="flex justify-between items-end mb-1 text-sm font-medium">
              <span class="text-slate-700">Ahorros <span class="text-slate-400 text-xs font-normal">(20%)</span></span>
              <span [class]="state.percentSavings() < 20 ? 'text-slate-700' : 'text-green-600 font-bold'">{{ state.percentSavings() | number:'1.1-1' }}%</span>
            </div>
            <progress class="progress progress-success w-full h-2" [value]="state.percentSavings()" max="100"></progress>
            <div class="text-xs text-slate-500 mt-1">{{ state.currency() }} {{ state.totalSavingsCat() | number:'1.2-2' }} ejecutado</div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {
  state = inject(BudgetStateService);
}