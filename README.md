# Corporate Vendor & Contract Management System (CV-CMS)

A comprehensive web-based application designed to streamline the management of vendors, contracts, purchase orders, and performance evaluations within a corporate environment.

## 🚀 Features

- **Vendor Management**: Register and manage vendor profiles, including contact details and compliance certifications (ISO 9001, ISO 27001, GDPR, SOC2).
- **Contract Lifecycle Management**: Submit new contracts, track start and end dates, and manage renewal schedules.
- **Purchase Order Processing**: Create and track purchase orders linked to specific contracts and vendors.
- **Vendor Performance Evaluation**: Evaluate vendors based on delivery timeliness, service quality, and compliance adherence with an automated overall rating system.
- **Procurement Budget Monitoring**: Track departmental budgets, expended amounts, and remaining balances in real-time.
- **Notification System**: Stay updated with unread alerts regarding contract renewals and system updates.

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Middleware**: Body-parser, CORS

## 📊 Database Schema

The system relies on a robust relational database schema consisting of the following core tables:
- `Vendors`: Stores vendor information and compliance status.
- `Contracts`: Manages contract details, dates, and statuses.
- `Departments`: Tracks departmental budgets and procurement data.
- `PurchaseOrders`: Records transactions and item descriptions.
- `VendorPerformanceEvaluation`: Stores ratings and evaluation dates.
- `Notifications`: Handles system alerts.

*Refer to `ProjectERD.jpg` for the full Entity Relationship Diagram.*

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MySQL Server](https://www.mysql.com/)

### Database Setup
1. Open your MySQL client.
2. Execute the SQL scripts in the following order to set up the schema and seed data:
   - `Departments.sql`
   - `Vendors.sql`
   - `Contracts.sql`
   - `VPETable.sql`
   - `purchaseOrders.sql`
3. (Optional) Run `SQL Queries.sql` for initial configuration and testing.

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure database credentials in `database.js` (lines 8-13):
   ```javascript
   const db = mysql.createConnection({
       host: 'localhost',
       user: 'root',
       password: 'YOUR_PASSWORD',
       database: 'CorporateVendor_ContractManagement_System'
   });
   ```
4. Start the server:
   ```bash
   node database.js
   ```

## 🖥️ Usage

1. Once the server is running, open your browser and navigate to `http://localhost:5000`.
2. Use the navigation menu to access different modules:
   - **Vendor Registration**: Add new vendors to the system.
   - **Contract Submission**: Record new contracts and set renewal alerts.
   - **Performance Evaluation**: Rate vendors after service delivery.
   - **Reports**: View procurement budget and contract renewal reports.

## 📁 Project Structure

```text
.
├── backend/
│   ├── database.js          # Main server and API routes
│   ├── package.json         # Backend dependencies
│   └── public/              # Frontend assets (HTML, CSS, JS)
│       ├── contract/        # Contract management UI
│       ├── vendor/          # Vendor management UI
│       ├── purchaseOrder/   # PO management UI
│       └── ...
├── Contracts.sql            # SQL script for Contracts table
├── Vendors.sql              # SQL script for Vendors table
├── Departments.sql          # SQL script for Departments table
├── ProjectERD.jpg           # Entity Relationship Diagram
└── README.md                # Project documentation
```

## 📄 License

This project is developed as part of the DB Lab Fall 2024.
