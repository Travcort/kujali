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