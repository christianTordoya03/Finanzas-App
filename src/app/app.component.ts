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
    @if (!state.currentUser()) {
      <!-- PANTALLA DE LOGIN -->
      <div data-theme="corporate" class="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4 font-sans tracking-tight">
        <div class="card bg-white shadow-xl w-full max-w-sm border border-slate-200">
          <div class="card-body items-center text-center">
            <div class="w-16 h-16 rounded-2xl bg-blue-600 shadow-lg flex items-center justify-center text-white font-extrabold text-2xl mb-4">
              FP
            </div>
            <h2 class="card-title text-2xl font-bold text-slate-800 mb-1">Finanzas Pro</h2>
            <p class="text-slate-500 text-sm mb-6">Ingresa tu nombre para acceder a tu perfil personal</p>
            
            <div class="w-full form-control">
              <input 
                #usernameInput 
                type="text" 
                placeholder="Ej. Juan, Maria..." 
                class="input input-bordered w-full bg-slate-50 focus:bg-white focus:border-blue-500 transition-colors mb-4 text-center" 
                (keyup.enter)="state.login(usernameInput.value)" 
              />
              <button 
                class="btn btn-primary w-full bg-blue-600 hover:bg-blue-700 border-none text-white" 
                (click)="state.login(usernameInput.value)">
                Ingresar a mi perfil
              </button>
            </div>
          </div>
        </div>
        <p class="text-xs text-slate-400 mt-6 text-center max-w-xs">Tus datos financieros se guardan localmente de forma segura en este navegador.</p>
      </div>
    } @else {
      <!-- APLICACIÓN PRINCIPAL -->
      <div data-theme="corporate" class="min-h-screen bg-slate-100 font-sans text-slate-800 tracking-tight flex flex-col md:flex-row">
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
              Planificación y Deudas
            </button>
          </nav>
          
          <!-- SECCIÓN DEL USUARIO Y LOGOUT (Desktop) -->
          <div class="p-4 border-t border-slate-800 hidden md:block">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 uppercase font-bold text-xs">
                {{ state.currentUser()?.charAt(0) }}
              </div>
              <div class="flex-1 overflow-hidden">
                <p class="text-xs text-slate-400 truncate">Perfil activo</p>
                <p class="text-sm font-semibold text-white capitalize truncate">{{ state.currentUser() }}</p>
              </div>
            </div>
            <button class="btn btn-outline border-slate-700 text-slate-300 hover:bg-red-500 hover:text-white hover:border-red-500 btn-sm w-full" (click)="state.logout()">Cerrar sesión</button>
          </div>
        </aside>

        <main class="flex-1 flex flex-col h-screen overflow-hidden">
          <header class="bg-white shadow-sm px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-4 z-0">
            <h1 class="text-lg md:text-xl font-bold text-slate-800 capitalize">
              {{ activeRoute() === 'dashboard' ? 'Resumen General' : activeRoute() === 'transactions' ? 'Gestión de Transacciones' : 'Planificación y Deudas' }}
            </h1>
            
            <div class="flex items-center gap-2">
              <select class="select select-bordered select-sm bg-slate-50 border-slate-200" [value]="state.month()" (change)="updateGlobalSetting('month', $event)">
                <option>Enero</option><option>Febrero</option><option>Marzo</option><option>Abril</option>
                <option>Mayo</option><option>Junio</option><option>Julio</option><option>Agosto</option>
                <option>Septiembre</option><option>Octubre</option><option>Noviembre</option><option>Diciembre</option>
              </select>
              <input type="number" class="input input-bordered input-sm w-16 md:w-20 bg-slate-50 border-slate-200 text-center" [value]="state.year()" (input)="updateGlobalSetting('year', $event)">
              <select class="select select-bordered select-sm bg-slate-50 border-slate-200 w-16" [value]="state.currency()" (change)="updateGlobalSetting('currency', $event)">
                <option value="$">USD</option><option value="€">EUR</option><option value="S/">PEN</option><option value="MXN">MXN</option>
              </select>
              
              <!-- LOGOUT PARA MÓVILES -->
              <button class="btn btn-square btn-sm btn-ghost text-red-500 md:hidden ml-1" (click)="state.logout()" title="Cerrar sesión">
                ✕
              </button>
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
    }
  `,
  styles: [`
    .animate-fade-in { animation: fadeIn 0.3s ease-in-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 4px; }
    input[type=number]::-webkit-inner-spin-button, 
    input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  `]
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