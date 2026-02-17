frappe.provide("reports_override.profit_and_loss");  
  
// Override the Profit and Loss Statement report  
frappe.query_reports["Profit and Loss Statement"] = $.extend(  
    {},  
    erpnext.financial_statements,  
    {  
        // Add custom filters to existing ones  
        filters: [  
            ...erpnext.financial_statements.filters,  
            {  
                fieldname: "custom_region",  
                label: __("Region"),  
                fieldtype: "Link",  
                options: "Region"  
            }  
        ],  
          
        // Custom formatter  
        formatter: function(value, row, column, data, default_formatter, filter) {  
            // Call original formatter first  
            value = erpnext.financial_statements.formatter(  
                value, row, column, data, default_formatter, filter  
            );  
              
            // Add your custom formatting logic here  
            if (data && column.fieldname.includes("custom_field")) {  
                // Custom formatting for specific columns  
                value = `<span class="text-muted">${value}</span>`;  
            }  
              
            return value;  
        },  
          
        // Custom onload function  
        onload: function(report) {  
            // Call original onload  
            erpnext.financial_statements.onload(report);  
              
            // Add custom buttons  
            report.page.add_custom_button(__("Custom Export"), function() {  
                // Your custom export logic  
                frappe.msgprint("Custom export functionality");  
            });  
        }  
    }  
);