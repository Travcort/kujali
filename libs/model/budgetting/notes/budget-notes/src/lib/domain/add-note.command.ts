export class AddNoteToBudgetCommand {
    constructor (
        public readonly budgetID: string, // The identifier for the budget the note is to be attached to
        public readonly content: string, // The actual note
        public readonly authorID?: string, // Track a note to a specific user
        public readonly createdAt?: number
    ) {}
}