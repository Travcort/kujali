export interface BudgetNote {
  id: string;
  budgetID: string;
  content: string;
  authorID?: string;
  createdAt: number;
}

export interface BudgetNoteRepository {
  addNote(budgetId: string, note: Omit<BudgetNote, 'id'>): Promise<{ id: string }>;
}

export type HandlerToolkit = {
    getRepository: (name: 'BudgetNote') => BudgetNoteRepository
}

export interface AddNoteToBudgetResult {
  success: boolean;
  noteId?: string;
  message?: string;
}