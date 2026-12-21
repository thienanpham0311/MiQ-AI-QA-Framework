# Test Completion Report — MiQ Product List

All 7 runs passed across 6 cases and 5 features. Human QA still needs to resolve one Draft review and define release criteria.

## Test Summary

| Item | Details |
| --- | --- |
| Application | MiQ / Hàng hóa / Danh sách hàng hóa (Product List). |
| Objective | Check that an admin can identify a product, save and reopen it, change its details, cancel or confirm deletion, and find it by full name. |
| Environment | test.miq.com.vn · authenticated admin · Playwright MCP manual browser session. Compact navigation for Visibility. Build and browser version: Not Available. |
| Execution period | 21 December 2026 (all seven workbook rows). Exact start and finish times: Not Available. Executor: Codex (Manual QA). |
| Execution source | test-management/test-cases/product-list.xlsx · Test Cases · rows 6–12. Each row contributes its final outcome once. |

Cross-checks used the Product List checklist and case Markdown, MiQ discovery notes, the 21 December Playwright MCP console log and session snapshots, and 35 screenshots in the seven final evidence folders. Earlier attempts explain the setup delays. No separate defect register was available.

[Executed workbook](../test-management/test-cases/product-list.xlsx) · [Cases](../test-management/test-cases/product-list.md) · [Checklist](../test-management/checklists/product-list.md) · [Discovery](../knowledge-base/navigation-and-hang-hoa.md)

## Test Execution Metrics

| Feature | Cases | Runs | Passed | Failed | Blocked | Not Run | Skipped | Execution rate | Pass rate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Visibility | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 100% | 100% |
| Add | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 100% | 100% |
| Edit | 1 | 2 | 2 | 0 | 0 | 0 | 0 | 100% | 100% |
| Delete | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 100% | 100% |
| Search | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 100% | 100% |
| Total | 6 | 7 | 7 | 0 | 0 | 0 | 0 | 100% | 100% |

Cases count distinct Test Case IDs. Runs count distinct (Test Case ID, Run ID) pairs. Edit used two datasets for one case. Retries count once. Executed = Passed + Failed = 7 + 0 = 7. Execution rate = Executed / Runs × 100 = 7/7 × 100 = 100%. Pass rate = Passed / Executed × 100 = 7/7 × 100 = 100%. Blocked, Not Run and Skipped contribute only to total runs.

### Run results and evidence

| Case ID | Run ID | Review | Outcome | Actual result | Screenshots |
| --- | --- | --- | --- | --- | --- |
| TC-PL-02 | TC-PL-02-R01 | Approved | Pass | At #products, all eight headings and search, add, edit, and delete controls were visible. | [toolbar](../evidence/TC-PL-02/TC-PL-02-R01/toolbar.png), [columns](../evidence/TC-PL-02/TC-PL-02-R01/columns.png), [average-cost](../evidence/TC-PL-02/TC-PL-02-R01/average-cost.png), [stock](../evidence/TC-PL-02/TC-PL-02-R01/stock.png), [orders](../evidence/TC-PL-02/TC-PL-02-R01/orders.png), [created](../evidence/TC-PL-02/TC-PL-02-R01/created.png), [stockout](../evidence/TC-PL-02/TC-PL-02-R01/stockout.png), [row-actions](../evidence/TC-PL-02/TC-PL-02-R01/row-actions.png) |
| TC-PL-09 | TC-PL-09-R01 | Approved | Pass | Reopened SP001638 as QA-PL-ADD-01. Cost 4200000 and price 7000000 matched. The list showed stock 100. | [initial-stock](../evidence/TC-PL-09/TC-PL-09-R01/initial-stock.png), [saved-code](../evidence/TC-PL-09/TC-PL-09-R01/saved-code.png), [saved-product](../evidence/TC-PL-09/TC-PL-09-R01/saved-product.png), [saved-stock](../evidence/TC-PL-09/TC-PL-09-R01/saved-stock.png), [reopened-name](../evidence/TC-PL-09/TC-PL-09-R01/reopened-name.png), [reopened-prices](../evidence/TC-PL-09/TC-PL-09-R01/reopened-prices.png), [cleanup-confirm](../evidence/TC-PL-09/TC-PL-09-R01/cleanup-confirm.png), [cleanup-result](../evidence/TC-PL-09/TC-PL-09-R01/cleanup-result.png) |
| TC-PL-14 | TC-PL-14-R01 | Draft | Pass | Reopened SP001639 as QA-PL-EDIT-01-R with cost 4300000 and price 7100000. | [reopened-name](../evidence/TC-PL-14/TC-PL-14-R01/retry-20261221-1036/reopened-name.png), [reopened-prices](../evidence/TC-PL-14/TC-PL-14-R01/retry-20261221-1036/reopened-prices.png), [restored-name](../evidence/TC-PL-14/TC-PL-14-R01/retry-20261221-1036/restored-name.png), [restored-prices](../evidence/TC-PL-14/TC-PL-14-R01/retry-20261221-1036/restored-prices.png) |
| TC-PL-14 | TC-PL-14-R02 | Approved | Pass | Reopened SP001639 with name QA-PL-EDIT-01 unchanged, cost 15000 and price 20000. | [reopened-name](../evidence/TC-PL-14/TC-PL-14-R02/retry-20261221-1036/reopened-name.png), [reopened-prices](../evidence/TC-PL-14/TC-PL-14-R02/retry-20261221-1036/reopened-prices.png), [restored-name](../evidence/TC-PL-14/TC-PL-14-R02/retry-20261221-1036/restored-name.png), [restored-prices](../evidence/TC-PL-14/TC-PL-14-R02/retry-20261221-1036/restored-prices.png) |
| TC-PL-15A | TC-PL-15A-R01 | Approved | Pass | Hủy closed the dialog. Sửa QA-PL-DEL-01 remained visible on SP001641. | [confirm-dialog](../evidence/TC-PL-15A/TC-PL-15A-R01/retry-20261221-1036/confirm-dialog.png), [after-cancel](../evidence/TC-PL-15A/TC-PL-15A-R01/retry-20261221-1036/after-cancel.png), [edit-after-cancel](../evidence/TC-PL-15A/TC-PL-15A-R01/retry-20261221-1036/edit-after-cancel.png), [suite-cleanup-query](../evidence/TC-PL-15A/TC-PL-15A-R01/retry-20261221-1036/suite-cleanup-query.png), [suite-cleanup-result](../evidence/TC-PL-15A/TC-PL-15A-R01/retry-20261221-1036/suite-cleanup-result.png) |
| TC-PL-15B | TC-PL-15B-R01 | Approved | Pass | Confirming deletion of SP001642 displayed “Đã đưa hàng vào mục Đã xóa”. | [confirm-dialog](../evidence/TC-PL-15B/TC-PL-15B-R01/retry-20261221-1036/confirm-dialog.png), [deleted-filter](../evidence/TC-PL-15B/TC-PL-15B-R01/retry-20261221-1036/deleted-filter.png), [deleted-fixtures](../evidence/TC-PL-15B/TC-PL-15B-R01/retry-20261221-1036/deleted-fixtures.png) |
| TC-PL-03 | TC-PL-03-R01 | Approved | Pass | Exact name QA-PL-FIND-01 returned SP001640 with the matching Sửa action. | [query](../evidence/TC-PL-03/TC-PL-03-R01/retry-20261221-1036/query.png), [exact-name](../evidence/TC-PL-03/TC-PL-03-R01/retry-20261221-1036/exact-name.png), [edit-action](../evidence/TC-PL-03/TC-PL-03-R01/retry-20261221-1036/edit-action.png) |

## Test Evaluation

| Feature | Assessment against the objective | Coverage limit |
| --- | --- | --- |
| Visibility | Met. The default list showed eight headings and all four management controls. | One admin view. Other roles and layouts remain unverified. |
| Add | Met. The name, cost and sale price persisted after reopening. | One valid product with stock 100. Required fields, invalid values, duplicate codes and cancellation remain open (Q1–Q2). |
| Edit | Met. Both price changes persisted, with and without a rename. Original values were restored. | Field restrictions, invalid edits and discarding changes remain open (Q3–Q4). |
| Delete | Met. Cancelling retained the edit action. Confirmation produced the recorded message. | Eligibility restrictions and rejection messages remain open (Q5). |
| Search | Met. The complete name returned the intended item and its edit action. | Code and partial matching, case, spaces, no-match behavior and clearing remain open (Q6–Q7). |

Exit criteria: Not Defined. A formal test plan and release thresholds were Not Available. All seven workbook runs reached a verdict. Broader requirements coverage cannot be quantified from these cases.

## Deviations from Test Plan

- **Simulated human approval** — The user instructed the executor to assume Human QA approval for this cycle. Six rows show Approved. TC-PL-14-R01 still shows Draft, and its comment records user authorization. The run counts toward execution. Formal review remains open.
- **Stock override** — The user changed initial stock for TC-PL-09-R01 from 50 to 100. The workbook retains 50 in Test Data. The actual result and screenshots show 100. The expected result checks the saved name, cost and price.
- **Comparison basis** — The workbook and execution instructions provide the baseline for these deviations. Schedule and other plan variances are Not Available.

## Impediments and Workarounds

- **Setup and permission** — Early attempts lacked the named products or authorization to change data. After the user authorized setup and cleanup, the executor prepared disposable products and retried the affected runs. No run remained blocked.
- **Cleanup** — After both edit runs, the executor verified restored values. Cancellation left the selected item in place until suite cleanup. The final screenshots show SP001638 through SP001642 under Đã xóa and an empty active search for QA-PL-.

## Defect Summary

0 linked defects. All seven Defect ID cells are blank. No draft defect reports were found in the project. The wider application defect count is Not Available.

| Defect ID | Summary | Severity | Status | Related test case | Evidence reference |
| --- | --- | --- | --- | --- | --- |

## Residual Risks and Limitations

- **Business rules** — Seven clarification topics remain open. Unverified validation and deletion restrictions could allow invalid records or unintended removal. Incomplete search rules could hide products or return the wrong item.
- **Scope** — Filters, stock thresholds, price-book propagation, imports, exports and access restrictions were outside the measured objectives. Discovery identified these areas but supplied no acceptance criteria for this cycle.
- **Evidence** — For TC-PL-15B-R01, the executor observed the success message live. The screenshots show the confirmation dialog and deleted record. They do not independently establish the exact message text.

## Lessons Learned and Improvement Recommendations

- **Prepare test data** — The initial delays show why the executor should verify fixture names, obtain change authorization and agree on cleanup before starting.
- **Align the workbook** — Human QA should reconcile the Draft row and the stock override. The execution dropdown offers Passed and Failed while the project uses Pass and Fail. Align future templates before aggregation.
- **Improve verification** — The product owner and QA should resolve Q1–Q7 before designing negative and boundary checks. Capture transient messages at the moment of confirmation.

## QA Conclusion and Recommendation

Accept the recorded results for the five sampled workflows. Defer a production readiness decision until Human QA reviews the approval exception, defines exit criteria and evaluates the uncovered risks. Final release approval belongs to Human QA.

Reporting framework — [ISTQB CTFL v4.0.1 syllabus, sections 5.3 and 5.5](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf).
