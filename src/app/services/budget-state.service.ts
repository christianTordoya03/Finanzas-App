import { Injectable, signal, computed, effect } from '@angular/core';
import { Transaction, Category } from '../models/transaction.model';

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

@Injectable({ providedIn: 'root' })
export class BudgetStateService {
  // Manejo de Perfil/Sesión
  currentUser = signal<string | null>(null);

  // Inicialización dinámica y por defecto
  currency = signal('S/');
  month = signal(MESES[new Date().getMonth()]);
  year = signal(new Date().getFullYear());

  incomes = signal<Transaction[]>([]);
  fixedExpenses = signal<Transaction[]>([]);
  variableExpenses = signal<Transaction[]>([]);
  savings = signal<Transaction[]>([]);
  debts = signal<Transaction[]>([]);
  investments = signal<Transaction[]>([]);

  // Cálculos Computados Centralizados
  totalBudgetedIncome = computed(() => this.incomes().reduce((a, c) => a + c.budgeted, 0));
  totalActualIncome = computed(() => this.incomes().reduce((a, c) => a + c.actual, 0));

  allExpenses = computed(() => [...this.fixedExpenses(), ...this.variableExpenses(), ...this.debts()]);
  totalBudgetedExpenses = computed(() => this.allExpenses().reduce((a, c) => a + c.budgeted, 0));
  totalActualExpenses = computed(() => this.allExpenses().reduce((a, c) => a + c.actual, 0));
  totalActualSavings = computed(() => this.savings().reduce((a, c) => a + c.actual, 0) + this.investments().reduce((a, c) => a + c.actual, 0));

  remainingActual = computed(() => this.totalActualIncome() - this.totalActualExpenses() - this.totalActualSavings());

  allTransactions = computed(() => [...this.allExpenses(), ...this.savings(), ...this.investments()]);

  totalNeeds = computed(() => this.allTransactions().filter(t => t.category === 'Necesidades').reduce((a, c) => a + c.actual, 0));
  totalWants = computed(() => this.allTransactions().filter(t => t.category === 'Deseos').reduce((a, c) => a + c.actual, 0));
  totalSavingsCat = computed(() => this.allTransactions().filter(t => t.category === 'Ahorros').reduce((a, c) => a + c.actual, 0));

  percentNeeds = computed(() => this.totalActualIncome() ? (this.totalNeeds() / this.totalActualIncome()) * 100 : 0);
  percentWants = computed(() => this.totalActualIncome() ? (this.totalWants() / this.totalActualIncome()) * 100 : 0);
  percentSavings = computed(() => this.totalActualIncome() ? (this.totalSavingsCat() / this.totalActualIncome()) * 100 : 0);

  constructor() {
    this.checkSession();

    // Auto-Guardado por perfil
    effect(() => {
      const user = this.currentUser();
      if (!user) return; // No guarda si no hay sesión iniciada

      const stateToSave = {
        currency: this.currency(),
        month: this.month(),
        year: this.year(),
        incomes: this.incomes(),
        fixedExpenses: this.fixedExpenses(),
        variableExpenses: this.variableExpenses(),
        savings: this.savings(),
        debts: this.debts(),
        investments: this.investments()
      };
      // Guarda usando una llave única para cada usuario
      localStorage.setItem('finanzas-pro-data-' + user, JSON.stringify(stateToSave));
    });
  }

  // --- LÓGICA DE LOGIN / PERFILES ---
  checkSession() {
    const savedUser = localStorage.getItem('finanzas-pro-current-user');
    if (savedUser) {
      this.login(savedUser);
    } else {
      this.resetState();
    }
  }

  login(username: string) {
    const user = username.trim().toLowerCase();
    if (!user) return;
    
    this.currentUser.set(user);
    localStorage.setItem('finanzas-pro-current-user', user);
    this.loadState(user);
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('finanzas-pro-current-user');
    this.resetState();
  }

  resetState() {
    this.currency.set('S/');
    this.month.set(MESES[new Date().getMonth()]);
    this.year.set(new Date().getFullYear());
    this.incomes.set([{ id: '1', name: 'Sueldo Principal', budgeted: 1500, actual: 1500 }]);
    this.fixedExpenses.set([{ id: '4', name: 'Alquiler', budgeted: 500, actual: 500, category: 'Necesidades', date: '2026-03-01' }]);
    this.variableExpenses.set([{ id: '7', name: 'Mercado', budgeted: 300, actual: 250, category: 'Necesidades', date: '' }]);
    this.savings.set([{ id: '10', name: 'Fondo de Emergencia', budgeted: 100, actual: 100, category: 'Ahorros' }]);
    this.debts.set([{ id: '12', name: 'Tarjeta Crédito', budgeted: 150, actual: 150, category: 'Necesidades', date: '2026-03-15', paid: false }]);
    this.investments.set([{ id: '14', name: 'Acciones / ETF', budgeted: 100, actual: 100, category: 'Ahorros', date: '2026-03-21', paid: false }]);
  }

  loadState(user: string) {
    const saved = localStorage.getItem('finanzas-pro-data-' + user);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.currency) this.currency.set(parsed.currency);
        if (parsed.month) this.month.set(parsed.month);
        if (parsed.year) this.year.set(parsed.year);
        if (parsed.incomes) this.incomes.set(parsed.incomes);
        if (parsed.fixedExpenses) this.fixedExpenses.set(parsed.fixedExpenses);
        if (parsed.variableExpenses) this.variableExpenses.set(parsed.variableExpenses);
        if (parsed.savings) this.savings.set(parsed.savings);
        if (parsed.debts) this.debts.set(parsed.debts);
        if (parsed.investments) this.investments.set(parsed.investments);
      } catch (e) {
        console.error('Error al cargar datos previos del usuario', e);
        this.resetState();
      }
    } else {
      this.resetState(); // Si es un usuario nuevo, le da la plantilla base
    }
  }

  // --- MÉTODOS CRUD TABLAS ---
  updateItem(signalRef: any, id: string, field: keyof Transaction, event: Event) {
    const target = event.target as HTMLInputElement | HTMLSelectElement;
    let value: any = target.value;
    if (target.type === 'number') value = Number(value) || 0;
    else if (target.type === 'checkbox') value = (target as HTMLInputElement).checked;

    signalRef.update((items: Transaction[]) => items.map((item: Transaction) => item.id === id ? { ...item, [field]: value } : item));
  }

  addItem(signalRef: any, defaultCategory: Category = 'Necesidades') {
    const newItem: Transaction = { id: Date.now().toString(), name: '', budgeted: 0, actual: 0, category: defaultCategory, date: '', paid: false };
    signalRef.update((items: Transaction[]) => [...items, newItem]);
  }

  removeItem(signalRef: any, id: string) {
    signalRef.update((items: Transaction[]) => items.filter((item: Transaction) => item.id !== id));
  }
}