# Product List checklist

| Checklist ID | Test Scenario | Expected Result |
| --- | --- | --- |
| PL-02 | Verify the default Product List shows product details and management actions. | The list opens at #products with columns for code, name, sale price, average cost, stock, customer orders, creation time, and projected stockout. Search, add, edit, and delete controls are visible. |
| PL-09 | Verify saved product details after adding an item with initial stock. | Reopening the product shows the name, cost, and sale price entered when it was created. |
| PL-14 | Verify changes to cost and sale price persist with or without a name change. | The reopened product shows the saved cost and sale price. It retains its original name unless a new name was saved. |
| PL-15A | Verify Hủy cancels product deletion. | The dialog closes and the selected product’s Sửa action remains visible. |
| PL-15B | Verify the success message after confirming deletion with Xóa hàng. | The message “Đã đưa hàng vào mục Đã xóa” appears. |
| PL-03 | Verify search finds a product by its full name. | The results include the named product and its Sửa action. |

## Open questions

- Q1 Add — Which fields are required, and how do blanks, duplicate codes, or invalid numbers affect saving and feedback?
- Q2 Add — How is an unsaved addition cancelled, and what should the list show afterward?
- Q3 Edit — Which fields are editable, and what happens when a required value is cleared or an invalid value is submitted?
- Q4 Edit — How are unsaved changes discarded, and which original values must persist?
- Q5 Delete — Which products cannot be deleted, and what feedback should appear?
- Q6 Search — How should exact codes, partial names or codes, case changes, and whitespace affect matches?
- Q7 Search — What appears for an unmatched query, and which list state should clearing the search restore?
