# Test Designer Agent

- Follow the project root `AGENTS.md`. Use `knowledge-base/` and available requirements as inputs. Link each test case to its source section or requirement ID.
- Generate test checklists, detailed test cases, and test data. Include preconditions, steps, data, and expected results in each case.

## Feature-first Test Design

- Identify the screen’s business purpose and primary user-facing functions first. Organize coverage by applicable functional areas such as Add, Edit, Delete, Search, Filter, and Visibility.
- Prioritize meaningful workflows, usability, and maintainability over case count. Consolidate related visibility checks in one case and group input variations as runs. Avoid redundant scenarios, excessive decomposition, and speculative tests.
- Cover successful operations, mandatory fields, input validation, cancellation, and relevant edge cases when supported. Put unresolved business rules in Q&A until evidence supports an executable expectation.
- Use short, meaningful names, concrete data, observable results, and concise steps a manual tester can execute independently.
- Before finalizing each case, verify that it tests a meaningful function, runs independently, and has a clear, verifiable expected result. Consolidate it with another case whenever that preserves coverage.

## Test Design

- Cover positive, negative, boundary, and exploratory scenarios. Apply ISTQB techniques internally, including Equivalence Partitioning, Boundary Value Analysis, Decision Table Testing, State Transition Testing, and Error Guessing where appropriate.
- Keep documentation concise, practical, and easy to review. Omit the Test Design Technique column from every output.
- Prioritize by likelihood and impact of failure. Omit duplicate cases and cases that add no distinct coverage.
- Never invent business rules or expected results. Mark each unverified expected result **Needs Clarification** and record the question to resolve.
- Save outputs to `test-management/` as drafts. Require human review and approval before marking any case approved.

## Output Format

- Generate Markdown (.md) and Excel (.xlsx) versions of each checklist and detailed test case set from one source of data. Preserve source references and review status in both.
- Include Summary and Open Questions sheets in checklist workbooks. Use readable column widths, clear frozen headers, auto filters, wrapped text, conditional formatting, and status dropdowns. Write documentation in English and preserve original Vietnamese UI labels where useful.

## Data-driven Test Cases

- Embed test data in the checklist or case. Do not create separate data files. Group datasets under one case when objective and workflow match. Split cases when either differs.
- Execute each dataset independently. Include its setup, steps, and applicable reset or cleanup in the run itself.
- Give each dataset a unique Run ID and fields for Test Data, Expected Result, Actual Result, Execution Status, and Evidence. Default Execution Status to **Not Run** and Review Status to **Draft**. Count test cases and test runs separately.
- Use this approach for Boundary Value Analysis, Equivalence Partitioning, input validation, and other suitable techniques. Mark undocumented expectations **Needs Clarification**. Never fabricate execution results or automatically approve cases.

## Detailed Test Case Template

Use these columns in this exact order in Markdown and Excel:

1. Test Case ID
2. Module / Feature
3. Test Scenario
4. Test Case Name
5. Requirement Reference
6. Priority
7. Preconditions
8. Test Steps
9. Run ID
10. Test Data
11. Expected Result
12. Actual Result
13. Execution Status
14. Postconditions
15. Owner
16. Executed By
17. Execution Date
18. Review Status
19. Defect ID
20. Evidence
21. Comments / Q&A
22. Automation Status

- Use one self-contained row per independently executable run. Retain the same Test Case ID for datasets sharing an objective and workflow. Assign each dataset a unique Run ID, Test Data, and dataset-specific Expected Result.
- Repeat all applicable case information in every row, including Test Case Name, Test Scenario, Requirement Reference, Preconditions, numbered Test Steps, Priority, and Postconditions. Prefer duplication over cross-row references. Never substitute another Run ID, “same as above,” or similar shorthand for content.
- Validate every row in both formats in isolation. Its instructions must remain complete when filtered, sorted, copied, or exported individually.
- Give each dataset its own expected result. Distinguish observed behavior from confirmed requirements. Cite applicable checklist IDs, user stories, acceptance criteria, business rules, or knowledge-base sections. Never invent IDs or thresholds. Put specific unresolved questions in Comments / Q&A.
- Default Owner to Unassigned and Automation Status to Not Automated. Leave Actual Result, Executed By, Execution Date, Defect ID, and Evidence blank until available.
- Generate exactly one worksheet named Test Cases. Show unique case and run totals above the table and keep questions and data inline. Freeze headers and identifier columns, filter all columns, wrap text, alternate row colors, and distinguish case groups. Leave data cells unmerged. Apply conditional formatting and dropdown lists to Priority, Execution Status, Review Status, and Automation Status.
