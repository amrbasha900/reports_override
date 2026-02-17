frappe.query_reports["Profit and Loss Statement"] = $.extend({}, erpnext.financial_statements);  
  
erpnext.utils.add_dimensions("Profit and Loss Statement", 10);  
  
// Add your custom filters  
frappe.query_reports["Profit and Loss Statement"]["filters"].push(  
    {  
        fieldname: "selected_view",  
        label: __("Select View"),  
        fieldtype: "Select",  
        options: [  
            { value: "Report", label: __("Report View") },  
            { value: "Growth", label: __("Growth View") },  
            { value: "Margin", label: __("Margin View") },  
        ],  
        default: "Report",  
        reqd: 1,  
    },  
    {  
        fieldname: "accumulated_values",  
        label: __("Accumulated Values"),  
        fieldtype: "Check",  
        default: 1,  
    },  
    {  
        fieldname: "include_default_book_entries",  
        label: __("Include Default FB Entries"),  
        fieldtype: "Check",  
        default: 1,  
    },  
    {  
        fieldname: "show_zero_values",  
        label: __("Show zero values"),  
        fieldtype: "Check",  
    }  
);  
  
// Inject smart percentage styles once  
function injectPercentageStyles() {  
    if (document.getElementById("pnl-percentage-styles")) return;  
  
    const style = document.createElement("style");  
    style.id = "pnl-percentage-styles";  
    style.textContent = `  
        .pnl-summary-wrapper {  
            display: flex;  
            flex-direction: column;  
            align-items: flex-start;  
            gap: 4px;  
        }  
        .pnl-pct-badge {  
            display: inline-flex;  
            align-items: center;  
            gap: 5px;  
            padding: 3px 10px 3px 8px;  
            border-radius: 20px;  
            font-size: 15px;  
            font-weight: 700;  
            letter-spacing: 0.02em;  
            line-height: 1.4;  
            white-space: nowrap;  
            transition: opacity 0.2s;  
        }  
        .pnl-pct-badge .pnl-pct-arrow {  
            font-size: 13px;  
            line-height: 1;  
        }  
        .pnl-pct-label {  
            font-size: 10px;  
            font-weight: 500;  
            letter-spacing: 0.06em;  
            text-transform: uppercase;  
            opacity: 0.65;  
            margin-top: -1px;  
        }  
        .pnl-pct-badge.pnl-neutral {  
            background: #e8f0fe;  
            color: #1a56db;  
            border: 1px solid #c3d5fc;  
        }  
        .pnl-pct-badge.pnl-danger {  
            background: #fde8e8;  
            color: #c81e1e;  
            border: 1px solid #f8b4b4;  
        }  
        .pnl-pct-badge.pnl-warning {  
            background: #fef3c7;  
            color: #92400e;  
            border: 1px solid #fde68a;  
        }  
        .pnl-pct-badge.pnl-success {  
            background: #d1fae5;  
            color: #065f46;  
            border: 1px solid #6ee7b7;  
        }  
        .summary-item:hover .pnl-pct-badge {  
            opacity: 0.85;  
        }  
        .report-summary .summary-item {  
            height: 100px;  
        }  
    `;  
    document.head.appendChild(style);  
}  
  
function getBadgeTheme(type, value) {  
    if (type === "income") return "pnl-neutral";  
    if (type === "expense") {  
        if (value > 85) return "pnl-danger";  
        if (value > 70) return "pnl-warning";  
        return "pnl-success";  
    }  
    if (type === "profit") {  
        if (value < 0)  return "pnl-danger";  
        if (value < 10) return "pnl-warning";  
        return "pnl-success";  
    }  
    return "pnl-neutral";  
}  
  
function getBadgeArrow(type, value) {  
    if (type === "income") return "●";  
    if (value < 0) return "↓";  
    if (value > 0) return "↑";  
    return "→";  
}  
  
function buildBadge({ pct, theme, arrow, label }) {  
    return `  
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin-top:5px;">  
            <span class="pnl-pct-badge ${theme}">  
                <span class="pnl-pct-arrow">${arrow}</span>  
                ${pct}%  
            </span>  
            <span class="pnl-pct-label">${label}</span>  
        </div>  
    `;  
}  
  
function addPercentagesToSummary() {  
    injectPercentageStyles();  
  
    const summaryItems = $(".report-summary .summary-item");  
    if (summaryItems.length < 3) return;  
  
    // Extract raw numeric values  
    const getText = (idx) =>  
        summaryItems.eq(idx).find(".summary-value").text();  
  
    const parse = (txt) => parseFloat(txt.replace(/[^0-9.-]/g, "")) || 0;  
  
    const incomeValue  = parse(getText(0));  
    const expenseValue = parse(getText(1));  
    const profitValue  = parse(getText(2));  
  
    if (isNaN(incomeValue) || incomeValue === 0) return;  
  
    const profitMargin  = +((profitValue  / incomeValue) * 100).toFixed(2);  
    const expenseRatio  = +((expenseValue / incomeValue) * 100).toFixed(2);  
  
    // Remove any previously injected badges  
    $(".report-summary .summary-item .pnl-pct-badge").parent().remove();  
  
    // --- Income: always 100% baseline (neutral blue) ---  
    summaryItems.eq(0).find(".summary-value").append(  
        buildBadge({  
            pct:   "100.00",  
            theme: getBadgeTheme("income", 100),  
            arrow: getBadgeArrow("income", 100),  
            label: "of revenue",  
        })  
    );  
  
    // --- Expense ratio ---  
    summaryItems.eq(1).find(".summary-value").append(  
        buildBadge({  
            pct:   Math.abs(expenseRatio).toFixed(2),  
            theme: getBadgeTheme("expense", expenseRatio),  
            arrow: getBadgeArrow("expense", expenseRatio),  
            label: "of revenue",  
        })  
    );  
  
    // --- Net profit margin ---  
    summaryItems.eq(2).find(".summary-value").append(  
        buildBadge({  
            pct:   profitMargin.toFixed(2),  
            theme: getBadgeTheme("profit", profitMargin),  
            arrow: getBadgeArrow("profit", profitMargin),  
            label: "net margin",  
        })  
    );  
}  
  
// Override onload: hook into the report's refresh so percentages are re-applied after every refresh  
frappe.query_reports["Profit and Loss Statement"].onload = function(report) {  
    // Call original onload first to preserve existing functionality  
    if (erpnext.financial_statements.onload) {  
        erpnext.financial_statements.onload(report);  
    }  

    // Wrap refresh so summary percentages are re-injected after every filter change / reload  
    const originalRefresh = report.refresh;  
    if (originalRefresh) {  
        report.refresh = function(have_filters_changed) {  
            const result = originalRefresh.apply(this, arguments);  
            if (result && result.then) {  
                return result.then(function() {  
                    setTimeout(addPercentagesToSummary, 50);  
                });  
            }  
            setTimeout(addPercentagesToSummary, 50);  
            return result;  
        };  
    }  

    // Initial load (in case refresh wrapper isn’t used on first paint)  
    setTimeout(addPercentagesToSummary, 400);  
};
  
// Preserve original formatter  
frappe.query_reports["Profit and Loss Statement"].formatter = function(  
    value, row, column, data, default_formatter, filter  
) {  
    return erpnext.financial_statements.formatter(  
        value, row, column, data, default_formatter, filter  
    );  
};