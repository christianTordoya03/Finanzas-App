import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { BudgetStateService } from '../../services/budget-state.service';

@Component({
  selector: 'app-planning',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-1 xl:grid-cols-3 lg:grid-cols-2 gap-6 animate-fade-in">
      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-0">
          <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-2xl">
            <h2 class="text-base font-semibold text-slate-800">Fondos de Ahorro / Inversión</h2>
            <button class="btn btn-xs btn-outline border-slate-300" (click)="state.addItem(state.savings, 'Ahorros')">+ Agregar</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table table-zebra table-sm w-full">
              <thead class="text-slate-500 uppercase text-xs">
                <tr><th>Fondo</th><th class="w-24">Ppto.</th><th class="w-24">Actual</th><th class="w-8"></th></tr>
              </thead>
              <tbody>
                @for (item of state.savings(); track item.id) {
                  <tr>
                    <td class="p-1"><input class="input input-sm w-full bg-transparent border-transparent" [value]="item.name" (input)="state.updateItem(state.savings, item.id, 'name', $event)"></td>
                    <td class="p-1"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right" [value]="item.budgeted" (input)="state.updateItem(state.savings, item.id, 'budgeted', $event)"></td>
                    <td class="p-1"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right font-medium" [value]="item.actual" (input)="state.updateItem(state.savings, item.id, 'actual', $event)"></td>
                    <td class="p-1"><button class="btn btn-xs btn-ghost text-red-400" (click)="state.removeItem(state.savings, item.id)">✕</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-0">
          <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-2xl">
            <h2 class="text-base font-semibold text-slate-800">Control de Deudas</h2>
            <button class="btn btn-xs btn-outline border-slate-300" (click)="state.addItem(state.debts, 'Necesidades')">+ Agregar</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table table-zebra table-sm w-full">
              <thead class="text-slate-500 uppercase text-xs">
                <tr><th class="w-8">✓</th><th>Entidad</th><th class="w-20">Ppto.</th><th class="w-20">Actual</th><th class="w-32">Fecha Vcto.</th><th class="w-8"></th></tr>
              </thead>
              <tbody>
                @for (item of state.debts(); track item.id) {
                  <tr>
                    <td class="p-1 text-center"><input type="checkbox" class="checkbox checkbox-xs checkbox-primary" [checked]="item.paid" (change)="state.updateItem(state.debts, item.id, 'paid', $event)"></td>
                    <td class="p-1"><input class="input input-sm w-full bg-transparent border-transparent" [value]="item.name" [class]="item.paid ? 'line-through text-slate-400' : ''" (input)="state.updateItem(state.debts, item.id, 'name', $event)"></td>
                    <td class="p-1"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right" [value]="item.budgeted" (input)="state.updateItem(state.debts, item.id, 'budgeted', $event)"></td>
                    <td class="p-1"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right font-medium" [value]="item.actual" (input)="state.updateItem(state.debts, item.id, 'actual', $event)"></td>
                    <td class="p-1"><input type="date" class="input input-sm w-full bg-transparent border-transparent text-xs" [value]="item.date" (input)="state.updateItem(state.debts, item.id, 'date', $event)"></td>
                    <td class="p-1"><button class="btn btn-xs btn-ghost text-red-400" (click)="state.removeItem(state.debts, item.id)">✕</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Módulo: Inversiones / Donaciones -->
      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-0">
          <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-2xl">
            <h2 class="text-base font-semibold text-slate-800">Inversiones / Donaciones</h2>
            <button class="btn btn-xs btn-outline border-slate-300" (click)="state.addItem(state.investments, 'Ahorros')">+ Agregar</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table table-zebra table-sm w-full">
              <thead class="text-slate-500 uppercase text-xs">
                <tr><th class="w-8">✓</th><th>Entidad</th><th class="w-20">Ppto.</th><th class="w-20">Actual</th><th class="w-32">Fecha</th><th class="w-8"></th></tr>
              </thead>
              <tbody>
                @for (item of state.investments(); track item.id) {
                  <tr>
                    <td class="p-1 text-center"><input type="checkbox" class="checkbox checkbox-xs checkbox-primary" [checked]="item.paid" (change)="state.updateItem(state.investments, item.id, 'paid', $event)"></td>
                    <td class="p-1"><input class="input input-sm w-full bg-transparent border-transparent" [value]="item.name" [class]="item.paid ? 'line-through text-slate-400' : ''" (input)="state.updateItem(state.investments, item.id, 'name', $event)"></td>
                    <td class="p-1"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right" [value]="item.budgeted" (input)="state.updateItem(state.investments, item.id, 'budgeted', $event)"></td>
                    <td class="p-1"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right font-medium" [value]="item.actual" (input)="state.updateItem(state.investments, item.id, 'actual', $event)"></td>
                    <td class="p-1"><input type="date" class="input input-sm w-full bg-transparent border-transparent text-xs" [value]="item.date" (input)="state.updateItem(state.investments, item.id, 'date', $event)"></td>
                    <td class="p-1"><button class="btn btn-xs btn-ghost text-red-400" (click)="state.removeItem(state.investments, item.id)">✕</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  `
})
export class PlanningComponent {
  state = inject(BudgetStateService);
}