# MiQ discovery — main navigation and Hàng hóa

Read-only exploration on 2026-12-16 using Playwright MCP. Opening MiQ in the existing browser displayed the management dashboard and account avatar without a login prompt. Scope covers one authenticated session and the displayed viewport.

## Observed navigation

The dashboard displayed sales summaries and recent activity. The compact navigation offered Tổng quan, Hàng hoá, Bán hàng, Hoá đơn, and Khác. Selecting Hàng hoá opened the product list. On that page, Mở menu exposed additional destinations for purchasing, orders, returns, repairs, delivery, customers, cashbook, reports, online sales, and tax/accounting.

The goods menu listed Danh sách hàng hóa, Thiết lập giá, Bảo hành, bảo trì, Kiểm kho, Xuất dùng nội bộ, and Xuất hủy.

## Observed goods workflows

| Navigation exercised | Controls and fields observed |
| --- | --- |
| Tổng quan → Hàng hoá (`#products`) | Search by item name or code. Filters for group/status, stock, and unit. Status choices included Đang kinh doanh, Ngừng kinh doanh, and Đã xóa. Stock choices included Còn hàng, Hết hàng, and Sắp hết hàng. |
| Product list | Columns for item code, name, sale price, average cost, stock, customer orders, creation time, and projected stockout. Import, export, add, favorite, edit, stop-selling, and delete controls were present. |
| Product list → Mở menu → Thiết lập giá (`#pricebook`) | Bảng giá chung displayed item code, name, average cost, last purchase price, and sale price. Search inputs included item code and name. Group, stock, sale-price, and price-book controls were visible. |

## Potential risks and open rules

No business rules were independently confirmed. The following are questions for the product owner and candidates for later testing.

- Which stock quantities qualify as Hết hàng or Sắp hết hàng? Once confirmed, test zero and values immediately around each threshold.
- How should group, status, stock, and unit filters combine with a name or code search? Could inactive or deleted items appear unexpectedly?
- Which price book supplies the product list’s Giá bán, and when should a price-book change become visible there?

## Coverage limits

The desktop hover target was unavailable in the displayed layout. Compact navigation and Mở menu provided access. Exploration ended on Bảng giá chung.

The remaining four goods destinations and other modules were inventoried by menu label only. Search results, filter behavior, record details, create/edit forms, imports, exports, and role-specific access remain unverified. No business data was changed.
