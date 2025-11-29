import { AddNoteToBudgetCommand } from "./add-note.command";
import { AddNoteToBudgetResult, BudgetNote, BudgetNoteRepository, HandlerToolkit } from "./types";

export interface ICommandHandler<TCommand> {
  execute(command: TCommand): Promise<void>;
}

abstract class FunctionHandler<TCommand, TResult> {
    abstract execute(command: TCommand, toolkit: HandlerToolkit): Promise<TResult>;
}

export class AddNoteToBudgetHandler extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult> {
    async execute(command: AddNoteToBudgetCommand, toolkit: HandlerToolkit): Promise<AddNoteToBudgetResult> {
        // Destructure the note properties from the command
        const { budgetID, content, authorID } = command;

        // Start Validation
        if (!budgetID || typeof budgetID !== 'string' || !budgetID.trim()) {
            return { success: false, message: 'budgetID is required' };
        }
        if (!content || typeof content !== 'string' || !content.trim()) {
            return { success: false, message: 'content is required' };
        }

        // Get repository from the HandlerToolkit
        const repo = toolkit.getRepository('BudgetNote') as BudgetNoteRepository;
        if (!repo || typeof repo.addNote !== 'function') {
            return { success: false, message: 'the budget repository is not available' };
        }

        const notePayload: Omit<BudgetNote, 'id'> = {
            budgetID,
            content: content.trim(),
            authorID,
            createdAt: Date.now(), // Always system initialized at the time of the write-intent
        };

        try {
            const { id } = await repo.addNote(budgetID, notePayload);
            return { success: true, noteId: id };
        } catch (err) {
            // For Debugging
            console.error("Failure occurred in the AddNoteToBudgetHandler:", err);
            return { success: false, message: (err as Error)?.message ?? 'failed to add note' };
        }
    }
}