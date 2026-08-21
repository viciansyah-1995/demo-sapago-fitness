# Gymbook Export Analysis — EIF Driyorejo

Source analyzed locally: `EIF_-_DRIYOREJO_Expire In One To Three Days Members.xlsx`.

The raw workbook is intentionally **not committed** because it contains member names, mobile numbers, email addresses, and other personal data. The CSV fixture in this directory is anonymized and safe for demo/reference use.

## Dataset profile

- Category: one-month members expiring in one to three days.
- Sheet: `Members`.
- Records: 17.
- Source columns: 13.
- Unique Member IDs: 17.
- Unique normalized mobile numbers: 17.
- Duplicate Member IDs/mobile numbers: 0.
- Missing email: 1 record.
- Invalid mobile number: 0.
- Formula-like cells: 0.
- Payment: all 17 records fully paid; total pending amount is Rp0.
- Total plan value and paid amount: Rp2,800,000.
- Gender distribution: 11 male, 6 female.
- Plan distribution:
  - Member 1 Month (Male): 10 records at Rp175,000.
  - Member 1 Month (Female): 7 records at Rp150,000.
- Expiry dates represented: 21–24 August 2026.

## Findings for the demo

1. Gymbook headers contain spaces (`Member Id`, `Plan Name`, `Expiry Date`). The importer must canonicalize headers before mapping.
2. The export has no Branch column. For this source, `DRIYOREJO` in the filename supplies branch context.
3. `Member Added`, `Purchase Date`, and `Expiry Date` arrive as text in `dd MMM yyyy` format rather than native Excel dates.
4. `Paid` and `Pending Amount` are transaction facts. They should not be flattened into Contact.
5. `Age` and `Gender` are available, but Age is excluded from the demo import under PII-minimization principles. Gender is retained only as an optional tag.
6. The dataset is suitable for the `Expiring H-1/H-3` segment and renewal reminder demonstration.

## Repository assets

- `EIF_DRIYOREJO_expiring_1_to_3_days_ANONYMIZED.csv`: 17 synthetic identities with representative non-PII business values.
- `gymbook-driyorejo-field-mapping.json`: explicit Gymbook-to-SapaGo mapping and branch inference rule.

## Expected import outcome

When the anonymized fixture is imported into a clean demo state:

- 17 rows should be classified as `Create`.
- Branch should resolve to Driyorejo from the filename.
- Each member should receive an active/expired membership based on current date.
- Each paid plan should create a membership purchase transaction.
- Follow-up status should default to `Need Follow-up`.
- Re-importing the same fixture should classify all 17 rows as `Update`.

