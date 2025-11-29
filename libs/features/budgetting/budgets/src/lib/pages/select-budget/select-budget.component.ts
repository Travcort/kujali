import { Component, computed, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { cloneDeep as ___cloneDeep, flatMap as __flatMap } from 'lodash';
import { toSignal } from '@angular/core/rxjs-interop';

import { Logger } from '@iote/bricks-angular';

import { Budget, BudgetRecord, BudgetStatus, OrgBudgetsOverview } from '@app/model/finance/planning/budgets';

import { BudgetsStore, OrgBudgetsStore } from '@app/state/finance/budgetting/budgets';

import { CreateBudgetModalComponent } from '../../components/create-budget-modal/create-budget-modal.component';


@Component({
  selector: 'app-select-budget',
  templateUrl: './select-budget.component.html',
  styleUrls: ['./select-budget.component.scss', 
              '../../components/budget-view-styles.scss'],
})
/** List of all active budgets on the system. */
export class SelectBudgetPageComponent {
  // 2. inject() instead of constructor
  private _orgBudgetsStore = inject(OrgBudgetsStore);
  private _budgetsStore = inject(BudgetsStore);
  private _dialog = inject(MatDialog);
  private _logger = inject(Logger);

  showFilter = false;

  // budgetsLoaded: boolean = false;

  // 1. Convert Observables become Signals
   /** Overview which contains all budgets of an organisation */
  overviewSignal = toSignal(this._orgBudgetsStore.get(), { initialValue: null });
  sharedBudgetsSignal = toSignal(this._budgetsStore.get(), { initialValue: null });

  // 3. Combined Observables become the computed() signal
  allBudgetsSignal = computed(() => {
    const overview = this.overviewSignal();
    const budgets = this.sharedBudgetsSignal();

    if (!overview || !budgets) return null;

    
    const overviewFlat = __flatMap(overview);
    const budgetsFlat = __flatMap(budgets);

    // transform budgets
    const transformedBudgets = budgetsFlat.map((budget: any) => ({
      ...budget,
      endYear: budget.startYear + budget.duration - 1
    }));

    return {
      overview: overviewFlat,
      budgets: transformedBudgets
    };
  });

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    // this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  fieldsFilter(value: (Invoice) => boolean) {    
    // this.filter$$.next(value);
  }

  toogleFilter(value) {
    // this.showFilter = value
  }

  openDialog(parent : Budget | false): void 
  {
    const dialog = this._dialog.open(CreateBudgetModalComponent, {
      height: 'fit-content',
      width: '600px',
      data: parent != null ? parent : false
    });

    dialog.afterClosed().subscribe(() => {
      // Dialog after action
    })
  }

  /** 
   * @TODO - Review and fix
   * Returns true if the budget can be activated */
  canPromote(record: BudgetRecord) {
    // Get's set on Budget Read from user privileges and budget status.
    return (record.budget as any).canBeActivated;
  }

  /** Activate budget -> Promote to be used in  */
  setActive(record: BudgetRecord) 
  {
    const toSave = ___cloneDeep(record.budget);

    // Clean up budget record values.
    delete (toSave as any).canBeActivated;
    delete (toSave as any).access;

    // Set Active
    toSave.status = BudgetStatus.InUse;

    (<any> record).updating = true;
    // 4. Convert subscription to the signal update method
    this._budgetsStore.update(toSave).subscribe({
      next: () => {
        record['updating'] = false;
        this._logger.log(() => `Updated Budget with id ${toSave.id}. Set as an active budget for this org.`);
      },
      error: (err) => {
        record['updating'] = false;
        this._logger.error(() => `Failed to activate budget ${toSave.id}: ${err}`);
      }
    });
  }
}