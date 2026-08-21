# [SapaGo AI] Customer Segmentation, CRM Automation, Member Management & Gymbook Integration

## 1. Background

SapaGo AI saat ini memiliki capability utama seperti:

- AI Agent.
- WhatsApp Integration.
- Contact.
- Campaign / Broadcast.
- Knowledge Base.
- Appointment.
- Reporting.
- Human Handover.

Untuk prospect Enterprise **Everyday i'm Fitness**, terdapat kebutuhan tambahan:

1. Campaign / blasting WhatsApp.
2. Reminder otomatis ke member.
3. Follow-up member berdasarkan kategori.
4. AI Agent yang berfungsi sebagai Customer Service.
5. Pemanfaatan data member dari aplikasi Gymbook.
6. Pengelolaan data member per cabang.
7. Dashboard member per cabang.
8. Informasi membership, kunjungan, transaksi, dan aktivitas member.

Saat ini Everyday i'm Fitness menggunakan aplikasi **Gymbook** untuk mengelola data member.

Workflow existing:

```text
Gymbook
↓
Filter Member berdasarkan kategori / periode
↓
Export data member
↓
Admin melakukan follow-up secara manual
```

SapaGo saat ini belum memiliki CRM automation yang dapat melakukan follow-up otomatis berdasarkan kondisi customer/member.

Prinsip utama solusi:

> Contact tetap menjadi single source of customer identity, Customer Segmentation menjadi capability core, Member Management menjadi add-on bisnis membership/gym, dan Gymbook menjadi integration connector.

---

# 2. Product Objective

Membangun fondasi Customer Data, Segmentation, Member Management, dan Automation yang reusable.

High-level flow:

```text
Customer / Member Data
↓
SapaGo Contact
↓
Member Management Add-on
↓
Customer Segmentation
↓
Campaign / Automation
↓
WhatsApp
↓
AI Agent
↓
Customer Interaction
```

Tujuan:

- Mengurangi manual follow-up member.
- Membuat campaign lebih targeted.
- Memberikan context customer ke AI Agent.
- Menyediakan dashboard member per cabang.
- Memungkinkan monitoring membership, visit, dan transaksi.
- Menghindari custom development per client.
- Membuat Gymbook hanya sebagai connector, bukan core data model.

---

# 3. Product Scope

Solusi dibagi menjadi empat capability utama.

## A. Contact Enhancement — Core Feature

Enhancement module Contact SapaGo agar dapat menyimpan customer profile yang lebih kaya.

Termasuk:

- Contact information.
- Tags.
- Source.
- External ID.
- Custom Attributes.
- Customer Segment.
- Last interaction.

## B. Customer Segmentation — Core Feature

Customer dapat dikelompokkan berdasarkan rule.

Digunakan oleh:

- Campaign.
- Automation.
- Reporting.
- AI Agent.

## C. Member Management — Add-on

Add-on untuk bisnis berbasis membership seperti gym.

Termasuk:

- Branch Dashboard.
- Member List.
- Member Profile.
- Membership.
- Visit History.
- Transaction History.
- Membership History.
- Renewal.
- Follow-up.
- Activity Timeline.

## D. Gymbook Integration — Add-on

Gymbook menjadi data source untuk Member Management.

Phase awal:

- CSV / Excel Import.

Future:

- API.
- Webhook.
- Scheduled Sync.

---

# 4. Recommended Product Architecture

```mermaid
flowchart TD

    A[Gymbook / External Data]

    A --> B[Gymbook Integration]

    B --> C[Member Management Add-on]

    C --> D[SapaGo Contact]

    D --> E[Customer Segmentation]

    E --> F[Campaign]
    E --> G[Automation]

    C --> H[AI Agent Tools]

    F --> I[Shared WhatsApp Number]
    G --> I

    I --> J[Customer]

    J --> K[AI Agent]

    H --> K
```

---

# 5. Core Principle

Pisahkan jelas antara:

```text
Customer Identity
=
Contact
```

```text
Customer Categorization
=
Customer Segmentation
```

```text
Membership Operational Data
=
Member Management Add-on
```

```text
External Data Source
=
Gymbook Integration
```

Jangan mencampur semuanya menjadi satu module besar.

---

# 6. Contact Module Enhancement

Contact dikembangkan menjadi lightweight customer profile.

Contoh:

```text
Name:
Andi Wijaya

WhatsApp:
081234567890

Email:
andi@email.com

Sources:
WhatsApp
Gymbook

External ID:
GYM-10293

Tags:
Member
Gold

Segments:
Active Member
Membership Expiring
```

---

# 7. Contact Data Structure

Conceptual:

```text
contacts

id
tenant_id
name
phone
email
created_at
updated_at
last_interaction_at
```

Supporting data:

```text
Contact
├── Contact Tags
├── Contact Attributes
├── Contact Sources
├── Contact Segments
└── Contact Activity
```

---

# 8. Custom Attributes

Custom Attribute tetap diperlukan untuk data generic.

Contoh:

```text
Membership Plan
Membership Status
Membership Expiry
Join Date
```

Namun data yang sudah menjadi domain khusus Member Management tidak perlu seluruhnya di-flat sebagai Contact field.

---

# 9. Customer Segmentation

Menu:

```text
Contacts

├── All Contacts
├── Segments
├── Tags
├── Import
└── Custom Attributes
```

Segment dapat bersifat:

- Static.
- Dynamic.

---

# 10. Dynamic Segment Example

```text
Segment Name:
Membership Expiring H-7

Condition:

Membership Status
IS
Active

AND

Membership Expiry
WITHIN NEXT
7 Days
```

System menampilkan:

```text
327 Contacts Matched
```

CTA:

```text
Save Segment
Create Campaign
Create Automation
```

---

# 11. Segment Operators

## Text

```text
IS
IS NOT
CONTAINS
NOT CONTAINS
IS EMPTY
IS NOT EMPTY
```

## Number

```text
=
>
<
>=
<=
BETWEEN
```

## Date

```text
BEFORE
AFTER
BETWEEN
WITHIN NEXT X DAYS
WITHIN LAST X DAYS
TODAY
```

## Select

```text
IS
IS NOT
IN
NOT IN
```

---

# 12. Example Segment

```text
Active Member
```

```text
Membership Status = Active
```

```text
Membership Expiring H-7
```

```text
Membership Status = Active
AND
Membership Expiry = within next 7 days
```

```text
Expired Member
```

```text
Membership Expiry < Today
```

```text
Inactive Member
```

```text
Membership Status = Active
AND
Last Visit > 30 Days
```

---

# 13. Campaign Integration

Campaign menggunakan segment sebagai audience.

Flow:

```text
Create Campaign
↓
Select Customer Segment
↓
Select WhatsApp Template
↓
Preview Audience
↓
Schedule / Send
↓
Campaign Reporting
```

Jangan membuat segmentation/filter engine terpisah di Campaign.

---

# 14. CRM Automation

Automation menggunakan konsep:

```text
Trigger
↓
Condition
↓
Action
```

Example:

```text
Contact enters segment:
Membership Expiring H-7
```

Action:

```text
Send WhatsApp Renewal Reminder
```

---

# 15. Initial Automation Trigger

MVP:

```text
Contact enters segment
Contact exits segment
Scheduled time
Specific date attribute
```

---

# 16. Initial Automation Action

MVP:

```text
Send WhatsApp Template
Add Tag
Remove Tag
Create Activity Log
```

Future:

```text
Call API
Webhook
Create Appointment
Assign Agent
Create Lead
Schedule Follow-Up
Human Handover
```

---

# 17. Member Management Add-on

Member Management merupakan add-on khusus untuk tenant yang memiliki use case membership.

Tidak seluruh tenant SapaGo harus melihat menu ini.

Recommended structure:

```text
Member Management

├── Overview
├── Members
├── Branches
├── Membership
├── Visits
├── Transactions
├── Renewal
├── Follow-Up
└── Activity
```

---

# 18. Multi-Branch Concept

Everyday i'm Fitness memiliki beberapa cabang.

Contoh:

```text
Everyday i'm Fitness

├── BSD
├── Bintaro
├── Alam Sutera
└── Gading Serpong
```

Tetap menggunakan:

```text
1 Tenant SapaGo
+
1 Shared WhatsApp Number
```

Setiap cabang memiliki dashboard scope masing-masing.

---

# 19. Branch Workspace

Secara UI, setiap branch dapat terasa seperti dashboard terpisah.

Contoh:

```text
Member Management

Branch:
[ BSD ▼ ]
```

Saat user memilih BSD, seluruh data menjadi BSD scope.

Saat memilih Bintaro, data berubah ke Bintaro.

---

# 20. Jangan Membuat Tenant Terpisah per Branch

Tidak direkomendasikan:

```text
BSD = Tenant 1

Bintaro = Tenant 2
```

Recommended:

```text
1 Tenant
↓
Multiple Branch Workspace
```

Alasan:

- Tidak duplicate contact.
- Shared WhatsApp tetap mudah.
- Owner bisa melihat seluruh cabang.
- Reporting pusat lebih mudah.
- Maintenance lebih sederhana.

---

# 21. Branch Entity

Conceptual model:

```text
branches

id
tenant_id
name
code
status
address
phone
timezone
created_at
updated_at
```

---

# 22. Member Dashboard per Branch

Contoh KPI:

| KPI | Contoh |
|---|---:|
| Total Member | 1.285 |
| Active Member | 1.042 |
| Membership Expiring | 137 |
| Expired Member | 106 |
| New Member Bulan Ini | 83 |
| Visit Hari Ini | 214 |
| Inactive >30 Hari | 92 |
| Revenue Bulan Ini | Rp328 jt |
| Renewal Bulan Ini | 167 |
| Average Visit / Member | 7,3 |

Quick CTA:

```text
View Members
Create Campaign
Follow-up Expiring Members
```

---

# 23. Member List

Recommended columns:

| Member | Status | Package | Expiry | Last Visit | Visits | LTV | Follow-up |
|---|---|---|---|---|---:|---:|---|

Filter:

```text
Branch
Membership
Status
Expiry
Last Visit
Visit Frequency
Transaction Value
Follow-up Status
Tag
Segment
```

---

# 24. Member Profile

Contoh:

```text
Andi Wijaya

Member ID:
GYM-12345

Branch:
BSD

Status:
Active

Membership:
Gold Annual

Membership Period:
01 Sep 2025 – 31 Aug 2026

Remaining:
10 Days
```

---

# 25. Member Overview Fields

Minimum:

```text
Name
WhatsApp
Email
Member ID
Branch
Membership Status
Membership Package
Join Date
Membership Start
Membership Expiry
Member Category
Source
Account Status
```

Optional jika memang tersedia dan dibutuhkan:

```text
Birth Date
Gender
Emergency Contact
```

Hindari collecting PII yang tidak diperlukan.

---

# 26. Visit History

Recommended data:

| Date | Time | Branch |
|---|---|---|
| 20 Aug | 18:40 | BSD |
| 18 Aug | 07:15 | BSD |
| 15 Aug | 18:22 | BSD |

Summary:

```text
Last Visit:
20 August 2026

Visits This Month:
12

Visits Last 30 Days:
14

Average:
3.5 visits/week
```

---

# 27. Visit-Based Segmentation

Contoh:

```text
Membership Status = Active
AND
Last Visit > 30 Days
```

Output:

```text
Inactive Member
```

Use case:

```text
Inactive Member
↓
Automation
↓
WhatsApp Engagement Reminder
```

---

# 28. Transaction History

Recommended:

| Date | Transaction | Amount | Status |
|---|---|---:|---|
| 01 Aug | Membership Renewal | Rp750.000 | Paid |
| 20 Jul | Personal Trainer | Rp1.200.000 | Paid |
| 10 Jul | Supplement | Rp250.000 | Paid |

Summary:

```text
Lifetime Value
Rp12.750.000

Total Transactions
18

Last Transaction
01 August 2026

Average Transaction
Rp708.000
```

---

# 29. Membership History

Jangan hanya menyimpan membership aktif.

Example:

```text
Gold Annual
Sep 2025 – Aug 2026
Active
```

```text
Silver Monthly
Aug 2025 – Aug 2025
Completed
```

Manfaat:

- Renewal count.
- Upgrade/downgrade history.
- Membership gap.
- Customer lifetime.

---

# 30. Renewal History

Recommended:

```text
Renewal Count:
4

Last Renewal:
01 September 2025

Previous Package:
Gold Annual

Current Package:
Gold Annual
```

Bisa digunakan untuk segment seperti:

```text
High Renewal Member
```

atau:

```text
Previously Loyal Member
AND
Currently Expired
```

---

# 31. Follow-Up Status

Gunakan lightweight CRM status.

```text
No Follow-up

Need Follow-up

Follow-up Scheduled

Contacted

Interested

Not Interested

Renewed
```

Tidak perlu langsung membuat CRM pipeline kompleks.

---

# 32. Member Notes

Admin dapat menambahkan note.

Example:

```text
Member tertarik upgrade Personal Trainer bulan depan.

Follow-up tanggal 25 Agustus.

Prefer datang malam.
```

Wajib menyimpan:

```text
Author
Timestamp
Activity History
```

---

# 33. Member Activity Timeline

Gabungkan aktivitas membership dan SapaGo.

Contoh:

```text
20 Aug
Member visited BSD

19 Aug
WhatsApp Renewal Reminder Sent

19 Aug
Customer Replied

19 Aug
AI Agent Conversation

01 Aug
Transaction Rp750.000

29 Jul
Entered Membership Expiring H-30
```

Tujuan:

> 360° Member View.

---

# 34. Campaign History per Member

Contoh:

```text
August Renewal Reminder
Delivered
Replied

Personal Trainer Promo
Delivered
No Response

Ramadan Promo
Delivered
Clicked
```

Berguna untuk mencegah over-contacting member.

---

# 35. AI Conversation Summary

Member profile dapat menampilkan:

```text
Last AI Conversation:
19 August 2026

Intent:
Membership Renewal

Outcome:
Interested

Human Handover:
No
```

---

# 36. Member Health Indicator — Future Enhancement

Future:

```text
Healthy
At Risk
High Risk
```

Rule-based terlebih dahulu.

Example High Risk:

```text
Membership Active
AND
Last Visit > 30 Days
AND
Membership Expiry < 30 Days
```

Tidak perlu predictive AI pada MVP.

---

# 37. Quick Segments per Branch

Recommended:

```text
All Members
Active
Expiring H-30
Expiring H-14
Expiring H-7
Expired
Inactive 14 Days
Inactive 30 Days
New Member
High Value Member
Never Visited
Need Follow-up
```

Klik quick segment membuka member list.

---

# 38. Head Office Dashboard

Selain branch dashboard, Owner/HO dapat melihat:

```text
All Branches Dashboard
```

Contoh:

| Branch | Active | Expiring | Inactive | Visits | Revenue |
|---|---:|---:|---:|---:|---:|
| BSD | 1.042 | 137 | 92 | 4.210 | Rp328 jt |
| Bintaro | 884 | 102 | 74 | 3.702 | Rp276 jt |
| Alam Sutera | 697 | 83 | 61 | 2.904 | Rp221 jt |

---

# 39. Relationship with Core Segmentation

Member Management tidak memiliki segmentation engine sendiri.

Flow:

```text
Member Management
↓
Member Data
↓
SapaGo Contact / Customer Data
↓
Customer Segmentation Engine
```

Contoh:

```text
Branch = BSD
Membership Status = Active
Last Visit > 30 Days
```

Output:

```text
BSD Inactive Member
```

Kemudian:

```text
Create Campaign
```

atau:

```text
Create Automation
```

---

# 40. Shared WhatsApp Number

Semua branch menggunakan satu nomor.

Concept:

```text
Tenant
↓
Shared WhatsApp Channel
```

Branch tidak membutuhkan WhatsApp Channel sendiri.

Flow:

```text
Branch Segment
↓
Campaign / Automation
↓
Shared WhatsApp Number
↓
Customer
```

---

# 41. Incoming WhatsApp

Branch context tidak ditentukan dari receiver number.

Flow:

```text
Customer Sends WhatsApp
↓
Shared Everyday i'm Fitness WhatsApp
↓
Identify Customer Phone
↓
Find Contact / Member
↓
Load Branch
↓
Load Membership Data
↓
AI Agent
```

---

# 42. AI Agent Member Context

Example:

```text
Customer:
Andi Wijaya

Branch:
BSD

Membership:
Gold

Membership Status:
Active

Membership Expiry:
28 August 2026

Last Visit:
20 August 2026
```

AI dapat menjawab:

```text
Hai Kak Andi, membership Gold Kakak di cabang BSD aktif sampai 28 Agustus 2026.
```

---

# 43. AI Agent Tool Layer

AI tidak boleh membaca database secara direct.

Recommended tools:

```text
get_contact

get_member_profile

get_membership

get_visit_history

get_last_visit

get_transaction_summary

get_membership_history

get_contact_segments
```

Future:

```text
create_followup

schedule_followup

create_lead

create_appointment

human_handover
```

---

# 44. AI Tool Principle

AI wajib menggunakan tool result.

AI tidak boleh mengarang:

```text
Membership status
Expiry date
Visit history
Transaction
Package
Branch
Promo
```

Jika tool gagal:

```text
Maaf, saya belum dapat mengecek data membership saat ini. Saya bantu hubungkan ke admin.
```

Kemudian:

```text
Human Handover
```

---

# 45. Gymbook Integration

Gymbook menjadi integration adapter.

Flow:

```mermaid
flowchart LR

    A[Gymbook]

    A --> B[Gymbook Integration]

    B --> C[Member Management]

    C --> D[Contact]

    D --> E[Segmentation]

    E --> F[Campaign]
    E --> G[Automation]

    C --> H[AI Agent Tools]
```

---

# 46. Data yang Idealnya Diambil dari Gymbook

Jika tersedia:

```text
Member
Branch
Membership
Membership History
Visit / Check-In
Transaction
Payment Status
Package
Membership Expiry
Join Date
```

Capability Gymbook harus diverifikasi terlebih dahulu.

Jangan mengasumsikan semua data tersedia dari export atau API.

---

# 47. MVP Gymbook Flow

```text
Gymbook
↓
Export CSV / Excel
↓
Upload ke SapaGo
↓
Select Source: Gymbook
↓
Map Fields
↓
Validate
↓
Duplicate Detection
↓
Import / Update Contact
↓
Update Member Management
↓
Recalculate Segment
```

---

# 48. Gymbook Field Mapping

| Gymbook | SapaGo |
|---|---|
| Member ID | External ID |
| Member Name | Contact Name |
| Phone | WhatsApp |
| Email | Email |
| Branch | Branch |
| Membership | Membership |
| Status | Membership Status |
| Join Date | Join Date |
| Expiry Date | Membership Expiry |
| Last Visit | Visit |
| Transaction | Transaction |

Mapping harus configurable.

---

# 49. Duplicate Handling

Priority:

```text
1. External ID + Source
2. Phone Number
3. Email
```

Phone wajib dinormalisasi.

Example:

```text
081234567890
6281234567890
+6281234567890
```

harus dianggap sama.

---

# 50. Existing Contact Update

Jika member sudah ada dari WhatsApp:

```text
Existing Contact
↓
Update Gymbook Data
↓
Append Source
↓
Update Member Profile
```

Jangan create duplicate contact.

---

# 51. Branch Mapping

Gymbook Branch:

```text
Everyday Fitness BSD
```

dipetakan ke:

```text
BSD
```

Unknown branch:

```text
Everyday Fitness PIK
```

System:

```text
Branch Mapping Required
```

Pilihan:

```text
Map Existing Branch

Create New Branch
```

---

# 52. Branch-Based Member Dashboard

Setiap branch memiliki scoped data.

```text
Branch:
BSD
```

Maka:

```text
Member List
Visits
Transactions
Renewal
Follow-Up
Reporting
```

hanya menampilkan BSD.

---

# 53. User Permission

Recommended:

```text
Owner
→ All Branches

Head Office Admin
→ All Branches

BSD Admin
→ BSD

Bintaro Admin
→ Bintaro
```

Conceptual:

```text
user_branch_access

user_id
branch_id
```

---

# 54. Branch Permission Principle

Walaupun WhatsApp sama:

```text
WhatsApp
=
Tenant Level
```

Member Management permission tetap dapat dibatasi berdasarkan branch.

Future conversation visibility juga dapat mengikuti branch.

---

# 55. Branch Transfer

Jika Gymbook menunjukkan perubahan:

```text
BSD
→
Bintaro
```

System:

```text
Update Member Branch
↓
Create Activity Log
↓
Recalculate Segment
```

---

# 56. Campaign per Branch

Example:

```text
Campaign:
BSD September Renewal

Audience:
BSD Membership Expiring

Sender:
Everyday i'm Fitness Official WhatsApp
```

Cross branch:

```text
Campaign:
Year End Membership Promo

Audience:
All Active Members

Branch:
All

Sender:
Everyday i'm Fitness Official WhatsApp
```

---

# 57. Automation per Branch

Disarankan tidak membuat automation satu per branch jika message sama.

Gunakan dynamic variable:

```text
{{customer_name}}
{{branch_name}}
{{membership_plan}}
{{expiry_date}}
```

Example:

```text
Hai Kak Andi,

membership Gold Kakak di Everyday i'm Fitness BSD akan berakhir pada 28 Agustus 2026.
```

---

# 58. Recommended Demo Flow

Demo harus menunjukkan end-to-end value.

```text
1. Open Everyday i'm Fitness

2. Open Member Management

3. Select Branch BSD

4. View Branch Dashboard

5. Upload Gymbook CSV

6. Map Member + Branch + Membership Fields

7. Import Members

8. Open Member List

9. Open Member Detail

10. Show:
    Membership
    Last Visit
    Visit History
    Transaction History
    Membership History

11. Create Segment:
    BSD Inactive Member

12. Create Campaign / Reminder

13. Use Shared WhatsApp Number

14. Simulate Customer Reply

15. AI identifies Member

16. AI loads:
    Branch
    Membership
    Expiry
    Last Visit

17. AI responds personalized

18. Switch to Bintaro Dashboard

19. Show different Member Dataset

20. Open Head Office Dashboard
```

---

# 59. Demo Screens

Minimum:

```text
1. Member Management Overview

2. Branch Dashboard

3. All Branches Dashboard

4. Member List

5. Member Detail

6. Membership History

7. Visit History

8. Transaction History

9. Customer Segment List

10. Segment Builder

11. Gymbook Import

12. Field Mapping

13. Import Preview

14. Campaign Audience

15. Automation Builder

16. AI Agent Conversation
```

---

# 60. Demo Technical Stack

Untuk interactive demo cukup:

```text
Next.js

React

TypeScript

Tailwind CSS

shadcn/ui

Mock JSON Data

Local State

Optional LocalStorage
```

Tidak perlu production backend untuk demo.

---

# 61. Functional Business Rules

1. Contact tetap tenant-specific.

2. Member Management hanya aktif jika add-on enabled.

3. Branch berada di dalam tenant.

4. Satu tenant dapat memiliki multiple branch.

5. Semua branch dapat menggunakan satu shared WhatsApp number.

6. Member harus terhubung ke Contact.

7. Import tidak boleh selalu create contact baru.

8. Existing contact harus di-update jika ditemukan.

9. Gymbook External ID digunakan untuk sync jika tersedia.

10. Branch wajib dimapping ke Branch ID.

11. Dynamic segment dihitung berdasarkan current data.

12. Segment dapat menggunakan member data seperti membership, branch, expiry, dan last visit.

13. Campaign menggunakan segment sebagai audience.

14. Automation menggunakan segment/date sebagai trigger.

15. Member visit harus memiliki timestamp.

16. Transaction harus memiliki reference/source.

17. Branch transfer harus memiliki activity log.

18. AI hanya boleh menggunakan member data melalui tool layer.

19. AI tidak boleh mengarang data.

20. Automation execution harus idempotent.

---

# 62. Security Requirements

Minimum:

```text
Authentication
Authorization
Tenant Isolation
Branch Permission
Audit Log
Input Validation
PII Protection
Encryption
Rate Limiting
```

Permission contoh:

```text
contact.view
contact.edit

segment.manage

member.view
member.edit

branch.view
branch.manage

campaign.manage

automation.manage

integration.manage
```

---

# 63. Import Security

Validate:

```text
File Type
File Size
Unexpected Column
Phone Number
Date
Amount
Formula Injection
Duplicate Data
```

Jangan mengeksekusi CSV/Excel formula.

---

# 64. Automation Safety

Recommended identifier:

```text
automation_id
contact_id
trigger_reference
execution_period
```

Tujuan:

> mencegah reminder terkirim dua kali akibat duplicate sync/event.

---

# 65. Activity & Audit Log

Log minimum:

```text
Member Imported

Member Updated

Branch Changed

Membership Updated

Visit Added

Transaction Added

Segment Entered

Segment Exited

Campaign Sent

Automation Triggered

Customer Replied

AI Conversation

Human Handover
```

---

# 66. Reporting

Recommended:

```text
Total Members
Active Members
Expired Members
Expiring Members
New Members
Inactive Members
Visits
Average Visit
Transactions
Revenue
Renewal
Campaign Sent
Campaign Replied
Automation Triggered
AI Conversations
Human Handover
```

Filters:

```text
Date Range
Branch
Membership
Segment
Status
```

---

# 67. MVP Scope

## Core

```text
Contact Enhancement
Tags
Custom Attributes
Customer Segmentation
Campaign Audience from Segment
```

## Member Management Add-on

```text
Branch Dashboard
Member List
Member Detail
Membership
Membership History
Visit History
Transaction History
Follow-Up Status
Activity Timeline
```

## Gymbook Integration

```text
CSV / Excel Import
Field Mapping
Branch Mapping
Contact Upsert
Member Upsert
Duplicate Handling
```

## Automation

```text
Basic Segment Trigger
Date Trigger
WhatsApp Template
Execution Log
```

## AI

```text
Member Context Tools
Membership Lookup
Visit Lookup
Transaction Summary
Branch Context
```

---

# 68. Out of Scope MVP

```text
Real-time Gymbook API
Gymbook Webhook
Two-way Gymbook Update

Advanced CRM Pipeline

Advanced Workflow Builder

Predictive Churn

AI Member Scoring

Complex Multi-Branch Membership

Financial Accounting

PT Scheduling

Inventory

Payroll

Access Gate Integration
```

---

# 69. Future Enhancement

Potential:

```text
Gymbook API Sync

Scheduled Sync

Webhook

Member Health Score

Churn Risk

Lifetime Value

Attendance Trend

Renewal Conversion

PT Package Usage

Cross Branch Behavior

Revenue Analytics

Lead Scoring

AI Generated Segment

Advanced CRM Automation
```

---

# 70. Commercial Structure

## Core SapaGo

```text
Contact
Customer Segmentation
Campaign
AI Agent
WhatsApp
Reporting
```

## Enterprise / Advanced

```text
CRM Automation
```

## Add-on

```text
Member Management
```

## Integration Add-on

```text
Gymbook Integration
```

---

# 71. Final Product Architecture

```text
EVERYDAY I'M FITNESS
↓
SAPAGO TENANT
↓
SHARED WHATSAPP NUMBER

+
MEMBER MANAGEMENT ADD-ON
↓
MULTIPLE BRANCH DASHBOARD
↓
MEMBER PROFILE
↓
MEMBERSHIP
↓
VISITS
↓
TRANSACTIONS
↓
RENEWAL
↓
FOLLOW-UP

+
SAPAGO CONTACT
↓
CUSTOMER SEGMENTATION
↓
CAMPAIGN / AUTOMATION
↓
WHATSAPP
↓
AI AGENT

+
GYMBOOK INTEGRATION
↓
DATA SYNC / IMPORT
↓
MEMBER MANAGEMENT
```

---

# 72. Product Principle

Development ini bukan:

```text
Custom Gymbook Dashboard Everyday i'm Fitness
```

Tetapi:

```text
Reusable SapaGo Member Management Capability
+
Integration Connector
```

Everyday i'm Fitness menjadi initial use case.

Target:

```text
ANY MEMBERSHIP SYSTEM
↓
SAPAGO INTEGRATION
↓
MEMBER MANAGEMENT
↓
CUSTOMER SEGMENTATION
↓
CAMPAIGN / AUTOMATION
↓
AI AGENT
```

Sehingga jika nanti client gym lain menggunakan sistem selain Gymbook, SapaGo hanya perlu membuat connector baru tanpa membangun ulang Member Management.