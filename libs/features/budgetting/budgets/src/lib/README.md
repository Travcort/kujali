# Development Notes
- Since Angular is a Framework I have not used before, I had to first do the Angular tutorial on their Website to grasp the basics.

- Here is what I learnt in shortened form:
1. *Components*:
    - Core building blocks
    - Each is made up of:
        1. A TypeScript file
        2. An HTML template
        3. A styling sheet

2. Components communication:
    - Use `@Input()` when passing data from parent to child
    - Use `@Output()` when passing data from child to parent

3. *Module* - Several **related** components grouped together

4. Data binding:
    - {{ }} -> Display dynamic text
    - ( ) -> Event binding
    - [ ] -> Property binding
    - [( )] -> Two-way data binding (especially for form properties)

5. Services - Hold reusable logic. Angular then uses **dependency injection** to provide that data where it is needed.


## Refactor Steps
1. The first step was to convert any `Observables` into `Signals` since it ensures there are minimal changes to code logic.

2. The dependency variables in `constructor` are converted to `inject()`. This method lets you get a dependency without necessarily using a `constructor() {}`

3. Any combined `Observables` are move to `computed()` signal.

4. Instead of subscribing (an RxJS paradigm), use the signal update method.

5. Convert the template to use signals instead of `async pipe`.

6. Use `effect()` signal instead of subscriptions using RxJS. It runs automatically whenever a signal you read inside it changes