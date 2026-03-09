import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { BudgetStateService } from '../../services/budget-state.service';

@Component({
  selector: 'app-transactions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-6 animate-fade-in">
      <!-- Módulo: Ingresos -->
      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-0">
          <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-2xl">
            <h2 class="text-lg font-semibold text-slate-800">Operativa de Ingresos</h2>
            <button class="btn btn-sm btn-outline border-slate-300 text-slate-600" (click)="state.addItem(state.incomes)">+ Ingreso</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table table-zebra table-sm w-full">
              <thead class="text-slate-500 uppercase text-xs">
                <tr><th>Descripción</th><th class="w-32">Ppto.</th><th class="w-32">Actual</th><th class="w-10"></th></tr>
              </thead>
              <tbody>
                @for (item of state.incomes(); track item.id) {
                  <tr>
                    <td class="p-2"><input class="input input-sm w-full bg-transparent border-transparent" [value]="item.name" (input)="state.updateItem(state.incomes, item.id, 'name', $event)"></td>
                    <td class="p-2"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right" [value]="item.budgeted" (input)="state.updateItem(state.incomes, item.id, 'budgeted', $event)"></td>
                    <td class="p-2"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right font-medium" [value]="item.actual" (input)="state.updateItem(state.incomes, item.id, 'actual', $event)"></td>
                    <td class="p-2"><button class="btn btn-xs btn-ghost text-red-400" (click)="state.removeItem(state.incomes, item.id)">✕</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Módulo: Gastos Fijos -->
      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-0">
          <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h2 class="text-lg font-semibold text-slate-800">Gastos Fijos (Facturas)</h2>
            <button class="btn btn-sm btn-outline border-slate-300 text-slate-600" (click)="state.addItem(state.fixedExpenses, 'Necesidades')">+ Gasto Fijo</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table table-zebra table-sm w-full">
              <thead class="text-slate-500 uppercase text-xs">
                <tr><th>Descripción</th><th class="w-28">Ppto.</th><th class="w-28">Actual</th><th class="w-32">Categoría</th><th class="w-36">Fecha Vcto.</th><th class="w-10"></th></tr>
              </thead>
              <tbody>
                @for (item of state.fixedExpenses(); track item.id) {
                  <tr>
                    <td class="p-2"><input class="input input-sm w-full bg-transparent border-transparent" [value]="item.name" (input)="state.updateItem(state.fixedExpenses, item.id, 'name', $event)"></td>
                    <td class="p-2"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right" [value]="item.budgeted" (input)="state.updateItem(state.fixedExpenses, item.id, 'budgeted', $event)"></td>
                    <td class="p-2"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right font-medium" [value]="item.actual" (input)="state.updateItem(state.fixedExpenses, item.id, 'actual', $event)"></td>
                    <td class="p-2">
                      <select class="select select-sm w-full bg-transparent border-transparent text-xs" [value]="item.category" (change)="state.updateItem(state.fixedExpenses, item.id, 'category', $event)">
                        <option value="Necesidades">Necesidades</option><option value="Deseos">Deseos</option><option value="Ahorros">Ahorros</option>
                      </select>
                    </td>
                    <td class="p-2"><input type="date" class="input input-sm w-full bg-transparent border-transparent text-xs" [value]="item.date" (input)="state.updateItem(state.fixedExpenses, item.id, 'date', $event)"></td>
                    <td class="p-2"><button class="btn btn-xs btn-ghost text-red-400" (click)="state.removeItem(state.fixedExpenses, item.id)">✕</button></td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Módulo: Gastos Variables -->
      <div class="card bg-white shadow-sm border border-slate-200">
        <div class="card-body p-0">
          <div class="px-5 pt-5 pb-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h2 class="text-lg font-semibold text-slate-800">Gastos Variables</h2>
            <button class="btn btn-sm btn-outline border-slate-300 text-slate-600" (click)="state.addItem(state.variableExpenses, 'Deseos')">+ Gasto Variable</button>
          </div>
          <div class="overflow-x-auto">
            <table class="table table-zebra table-sm w-full">
              <thead class="text-slate-500 uppercase text-xs">
                <tr><th>Descripción</th><th class="w-28">Ppto.</th><th class="w-28">Actual</th><th class="w-32">Categoría</th><th class="w-36">Fecha</th><th class="w-10"></th></tr>
              </thead>
              <tbody>
                @for (item of state.variableExpenses(); track item.id) {
                  <tr>
                    <td class="p-2"><input class="input input-sm w-full bg-transparent border-transparent" [value]="item.name" (input)="state.updateItem(state.variableExpenses, item.id, 'name', $event)"></td>
                    <td class="p-2"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right" [value]="item.budgeted" (input)="state.updateItem(state.variableExpenses, item.id, 'budgeted', $event)"></td>
                    <td class="p-2"><input type="number" class="input input-sm w-full bg-transparent border-transparent text-right font-medium" [value]="item.actual" (input)="state.updateItem(state.variableExpenses, item.id, 'actual', $event)"></td>
                    <td class="p-2">
                      <select class="select select-sm w-full bg-transparent border-transparent text-xs" [value]="item.category" (change)="state.updateItem(state.variableExpenses, item.id, 'category', $event)">
                        <option value="Necesidades">Necesidades</option><option value="Deseos">Deseos</option><option value="Ahorros">Ahorros</option>
                      </select>
                    </td>
                    <td class="p-2"><input type="date" class="input input-sm w-full bg-transparent border-transparent text-xs" [value]="item.date" (input)="state.updateItem(state.variableExpenses, item.id, 'date', $event)"></td>
                    <td class="p-2"><button class="btn btn-xs btn-ghost text-red-400" (click)="state.removeItem(state.variableExpenses, item.id)">✕</button></td>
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
export class TransactionsComponent {
  state = inject(BudgetStateService);
}