# Discovery test 3: discovery and exploration, per outline

# Outline full

## full: agreement across the passes, per outline line

| line | key |  |
|---|---||
| Our people | dbo_Employee; populate yes |  |
| Companies we deal with | dbo_Customer, dbo_Vendor; populate yes |  |
| Stations | dbo_Work_Center; populate yes |  |
| Shop equipment | dbo_Equipment; populate yes |  |
| Material and parts | dbo_Material; populate yes |  |
| Jobs | dbo_Job; populate no |  |
| Customer orders | dbo_Sales_Order; populate no |  |
| Purchases | dbo_Purchase_Order; populate no |  |
| Maintenance work | dbo_Maintenance; populate no |  |
| Work done | dbo_Job_Operation, dbo_Time_Punch; populate no |  |
| Problems | none; populate no |  |
| Decisions | none; populate no |  |
# Outline half

## half: agreement across the passes, per outline line

| line | key |  |
|---|---||
| Our people | dbo_Employee; populate yes |  |
| Companies we deal with | dbo_Customer, dbo_Vendor; populate yes |  |
| Material and parts | dbo_Material; populate yes |  |
| Jobs | dbo_Job; populate no |  |
| Purchases | dbo_Purchase_Order; populate no |  |
| Work done | dbo_Job_Operation, dbo_Time_Punch; populate no |  |
| Decisions | none; populate no |  |
# Outline bare

## bare: agreement across the passes, per outline line

| line | key |  |
|---|---||
| Who we deal with (agents) | dbo_Employee, dbo_Customer, dbo_Vendor; populate yes |  |
| What we work with (resources) | dbo_Work_Center, dbo_Equipment, dbo_Material; populate yes |  |
| What has been promised (commitments) | dbo_Job, dbo_Sales_Order, dbo_Purchase_Order, dbo_Maintenance; populate no |  |
| What happened (events) | dbo_Job_Operation, dbo_Time_Punch; populate no |  |
