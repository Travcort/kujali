# model-budgetting-notes-budget-notes

This library was generated with [Nx](https://nx.dev).

## Running unit tests

Run `nx test model-budgetting-notes-budget-notes` to execute the unit tests via [Jest](https://jestjs.io).

## Running lint

Run `nx lint model-budgetting-notes-budget-notes` to execute the lint via [ESLint](https://eslint.org/).

## Development Notes
Command Query Responsibility Segragation (CQRS) is split into two:
```bash
1. Commands - Only concerned with executing commands
2. Queries - Only concerned with accessing the stored data
```
- It allows you to separate the 2 and scale each one separately as well as flexibility on how data is stored and retrieved.
- It is different from CRUD because each command represents an intention to make a change to the system and not making the change directly as in CRUD operations.
- Commands don't change data. They just trigger the actions that lead to those changes

### Step 1:
- Implement the class **AddNoteToBudgetCommand** in `add-note.command.ts` which is a write-intent in CQRS terms - holds the data needed to perform the action but no methods.

### Step 2:
- Define the generic **ICommandHandler interface**
- Define the **Function Handler** abstract class
- Define the **HandlerToolkit** type that has the `getRespository` method on it
- Define the **AddNoteToBudgetHandler** class that extends the **Function Handler** and has one execute function that receives the `command` and `toolkit` needed within `add-note.handler.ts`
- Validate that the required properties (`budgetID` and `content`) are existent and in good shape. Exit early if any of the validation parameters fails.
- The response from the handler will always have a boolean indicating the final status of the operation and either the `noteID` on success or the `message` for the failure that occured.