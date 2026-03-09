import { Component, inject, signal } from '@angular/core';
import { BudgetStateService } from './services/budget-state.service';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TransactionsComponent } from './components/transactions/transactions.component';
import { PlanningComponent } from './components/planning/planning.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DashboardComponent, TransactionsComponent, PlanningComponent],
  template: `
    <div data-theme="corporate" class="min-h-screen bg-slate-100 font-sans text-slate-800 tracking-tight flex flex-col md:flex-row">
      <!-- Sidebar -->
      <aside class="w-full md:w-64 bg-slate-900 text-slate-300 md:min-h-screen flex flex-col shadow-xl z-10 relative">
        <div class="p-5 border-b border-slate-800 flex items-center gap-3">
          <div class="w-8 h-8 rounded bg-blue-500 flex items-center justify-center text-white font-bold">FP</div>
          <span class="font-bold text-white tracking-wide">Finanzas Pro</span>
        </div>
        <nav class="flex-1 px-3 py-4 flex md:flex-col gap-1 overflow-x-auto md:overflow-hidden">
          <button class="btn btn-ghost justify-start gap-3 w-auto md:w-full" [class.bg-slate-800]="activeRoute() === 'dashboard'" [class.text-white]="activeRoute() === 'dashboard'" (click)="navigate('dashboard')">
            Dashboard
          </button>
          <button class="btn btn-ghost justify-start gap-3 w-auto md:w-full" [class.bg-slate-800]="activeRoute() === 'transactions'" [class.text-white]="activeRoute() === 'transactions'" (click)="navigate('transactions')">
            Transacciones
          </button>
          <button class="btn btn-ghost justify-start gap-3 w-auto md:w-full" [class.bg-slate-800]="activeRoute() === 'planning'" [class.text-white]="activeRoute() === 'planning'" (click)="navigate('planning')">
            Deudas & Ahorro
          </button>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 flex flex-col h-screen overflow-hidden">
        <header class="bg-white shadow-sm px-6 py-4 flex flex-wrap items-center justify-between gap-4 z-0">
          <h1 class="text-xl font-bold text-slate-800 capitalize">
            {{ activeRoute() === 'dashboard' ? 'Resumen General' : activeRoute() === 'transactions' ? 'Gestión de Transacciones' : 'Planificación y Deudas' }}
          </h1>
          
          <!-- Controles de Fecha y Moneda -->
          <div class="flex items-center gap-2">
            <select class="select select-bordered select-sm bg-slate-50 border-slate-200" [value]="state.month()" (change)="updateGlobalSetting('month', $event)">
              <option>Enero</option><option>Febrero</option><option>Marzo</option><option>Abril</option>
              <option>Mayo</option><option>Junio</option><option>Julio</option><option>Agosto</option>
              <option>Septiembre</option><option>Octubre</option><option>Noviembre</option><option>Diciembre</option>
            </select>
            <input type="number" class="input input-bordered input-sm w-20 bg-slate-50 border-slate-200 text-center" [value]="state.year()" (input)="updateGlobalSetting('year', $event)">
            <select class="select select-bordered select-sm bg-slate-50 border-slate-200 w-16" [value]="state.currency()" (change)="updateGlobalSetting('currency', $event)">
              <option value="$">USD</option><option value="€">EUR</option><option value="S/">PEN</option><option value="MXN">MXN</option>
            </select>
          </div>
        </header>

        <div class="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-100/50">
          @switch (activeRoute()) {
            @case ('dashboard') { <app-dashboard /> }
            @case ('transactions') { <app-transactions /> }
            @case ('planning') { <app-planning /> }
          }
        </div>
      </main>
    </div>
  `
})
export class AppComponent {
  state = inject(BudgetStateService);
  activeRoute = signal<'dashboard' | 'transactions' | 'planning'>('dashboard');

  navigate(route: 'dashboard' | 'transactions' | 'planning') {
    this.activeRoute.set(route);
  }

  updateGlobalSetting(type: string, event: Event) {
    const value = (event.target as HTMLSelectElement | HTMLInputElement).value;
    if (type === 'month') this.state.month.set(value);
    if (type === 'year') this.state.year.set(Number(value));
    if (type === 'currency') this.state.currency.set(value);
  }
}
