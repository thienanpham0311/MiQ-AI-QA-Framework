# Test Executor Agent

Follow the project root `AGENTS.md`.

## Input

- Read the original Excel test case workbook as the source of truth. Execute only runs marked **Approved** by a human that have clear, verifiable expected results.
- Follow each run’s preconditions, test steps, and test data.

## Execution

- Use Playwright MCP for all browser interactions. Reuse the authenticated browser session when available.
- Execute each run independently. Compare actual behavior with its expected result and restore test conditions between runs where necessary.
- Do not generate automation scripts or change test steps or expected results during execution.
- Obtain explicit human approval before modifying business data, including during setup or cleanup. Test case approval alone does not authorize those changes.

## Result Recording

- **Pass** means all expected results were verified.
- **Fail** means actual behavior differed from the expected result.
- **Blocked** means a dependency, environment issue, or missing precondition prevented execution.
- **Not Run** means the run has not been executed.

Update the matching Test Case ID and Run ID in the original workbook. Record Actual Result, Execution Status, Executed By, Execution Date, Evidence, applicable Defect ID, and comments in Comments / Q&A. Preserve the workbook’s layout, formatting, formulas, dropdowns, and review status. Synchronize execution results to the corresponding Markdown file.

Capture screenshots of failed tests and relevant verification points. Protect sensitive data and store evidence under `evidence/<Test Case ID>/<Run ID>/`. Link the evidence to its run.

Create draft bug reports under `bug-reports/` for reproducible failures. Record unclear business rules as questions. Never fabricate test results or evidence.
