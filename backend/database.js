// Import necessary modules
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();

// MySQL connection setup
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'CorporateVendor_ContractManagement_System'
});

// Connect to DB
db.connect(err => {
    if (err) throw err;
    console.log('Connected to the database');
});

// Middleware Setup
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Serve static files from the public directory
app.use(express.static('public'));

// Route for root (home page)
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// ===================== GET Routes =====================

// Fetch vendors
app.get('/api/vendors', (req, res) => {
    const query = "SELECT vendorid, vendorName FROM Vendors"; 
    db.query(query, (err, result) => {
        if (err) {
            console.error('Error fetching vendors:', err);
            return res.status(500).json({ error: 'Failed to fetch vendors' });
        }
        res.json(result);
    });
});

// Fetch departments
app.get('/api/departments', (req, res) => {
    db.query('SELECT Department_ID, Department_Name FROM Departments', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Fetch contracts with filters
app.get('/api/contractRenewalReport', (req, res) => {
    const { contractDetails, startDate, endDate, renewalDate, currentStatus, department, vendor } = req.query;

    let query = `
        SELECT 
            c.contractdetails AS contractDetails, 
            c.startdate AS startDate, 
            c.enddate AS endDate, 
            c.renewaldate AS renewalDate, 
            c.currentstatus AS currentStatus,
            d.department_name AS department_name,
            v.vendorname AS vendorName
        FROM 
            Contracts c
        LEFT JOIN 
            Departments d ON c.department_id = d.department_id
        LEFT JOIN 
            Vendors v ON c.vendorid = v.vendorid
        WHERE 1=1
    `;

    const filters = [];

    // Add filters to the query dynamically
    if (contractDetails) {
        query += ` AND c.contractdetails LIKE ?`;
        filters.push(`%${contractDetails}%`);
    }

    if (startDate) {
        query += ` AND c.startdate >= ?`;
        filters.push(startDate);
    }

    if (endDate) {
        query += ` AND c.enddate <= ?`;
        filters.push(endDate);
    }

    if (renewalDate) {
        query += ` AND c.renewaldate = ?`;
        filters.push(renewalDate);
    }

    if (currentStatus) {
        query += ` AND c.currentstatus = ?`;
        filters.push(currentStatus);
    }

    if (department) {
        query += ` AND d.department_name LIKE ?`;
        filters.push(`%${department}%`);
    }

    if (vendor) {
        query += ` AND v.vendorname LIKE ?`;
        filters.push(`%${vendor}%`);
    }

    query += ' ORDER BY c.startdate DESC';

    console.log('SQL Query:', query);
    console.log('Filters Applied:', filters);

    db.query(query, filters, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            return res.status(500).json({ message: 'Error fetching contract renewal data' });
        }

        console.log('Fetched Results from Database:', results);
        res.json(results);
    });
});

// Fetch procurement budget report
// Assuming you're using MySQL and Express.js

// Route to fetch the procurement budget report
// Endpoint to get procurement budget report
// API endpoint to fetch Procurement Budget Report with filters
app.get('/api/getProcurementBudgetReport', (req, res) => {
    const { department_Name, budgetAmount, expendedAmount, remainingAmount, currentStatus } = req.query;

    let query = `
        SELECT 
            d.department_name AS department_name, 
            d.budgetAmount AS budgetAmount, 
            d.expendedAmount AS expendedAmount, 
            d.remainingAmount AS remainingAmount, 
            d.currentstatus AS currentStatus
        FROM 
            Departments d
        WHERE 1=1
    `;
    
    const filters = [];

    // Dynamically add filters to the query
    if (department_Name) {
        query += ` AND d.department_name LIKE ?`;
        filters.push(`%${department_Name}%`);
    }

    if (budgetAmount) {
        query += ` AND d.budgetAmount >= ?`;
        filters.push(budgetAmount);
    }

    if (expendedAmount) {
        query += ` AND d.expendedAmount >= ?`;
        filters.push(expendedAmount);
    }

    if (remainingAmount) {
        query += ` AND d.remainingAmount >= ?`;
        filters.push(remainingAmount);
    }

    if (currentStatus) {
        query += ` AND d.currentstatus = ?`;
        filters.push(currentStatus);
    }

    query += ' ORDER BY d.department_name ASC'; 

    console.log('SQL Query:', query);  
    console.log('Filters:', filters);  

    db.query(query, filters, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            return res.status(500).json({ message: 'Error fetching procurement data' });
        }

        console.log('Fetched Results from Database:', results);
        res.json(results);  
    });
});

// API endpoint to check for notifications (alerts)
app.get('/api/getNotifications', (req, res) => {
    const query = `
        SELECT * FROM Notifications WHERE Status = 'Unread'
    `;
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching notifications:', err);
            return res.status(500).json({ message: 'Error fetching notifications' });
        }

        console.log('Fetched Notifications:', results);
        res.json(results);
    });
});

// API endpoint to mark notifications as read
app.post('/api/markNotificationsAsRead', (req, res) => {
    const query = `
        UPDATE Notifications SET Status = 'Read' WHERE Status = 'Unread'
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error('Error updating notifications:', err);
            return res.status(500).json({ message: 'Error updating notifications' });
        }

        console.log('Notifications marked as read');
        res.json({ message: 'Notifications marked as read' });
    });
});

// Fetch Vendor Performance Evaluation Records with filters
app.get('/api/vendor-performance-evaluation', (req, res) => {
    const { startDate, endDate, vendor } = req.query;

    let query = `
        SELECT 
            v.vendorName, 
            p.RatingDeliveryTimeliness, 
            p.RatingServiceQuality, 
            p.RatingComplianceAdherence, 
            p.OverallRating, 
            p.Date AS evaluationDate
        FROM 
            VendorPerformanceEvaluation p
        JOIN 
            Vendors v ON p.vendorid = v.vendorid
        WHERE 1=1
    `;

    const filters = [];

    if (vendor) {
        query += ` AND v.vendorName LIKE ?`;
        filters.push(`%${vendor}%`);
    }

    if (startDate) {
        query += ` AND p.Date >= ?`;
        filters.push(startDate);
    }

    if (endDate) {
        query += ` AND p.Date <= ?`;
        filters.push(endDate);
    }

    query += ' ORDER BY p.Date DESC';

    console.log('Executing query:', query);
    console.log('Filters:', filters);

    db.query(query, filters, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            return res.status(500).json({ message: 'Error fetching vendor performance evaluations', error: err });
        }

        console.log('Results:', results);
        res.json(results);  
    });
});




// ===================== POST Routes =====================

// Endpoint to fetch vendor data
app.get('/api/vendors', (req, res) => {
    const query = "SELECT vendorid, vendorName FROM Vendors";
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching vendors:', err);
            return res.status(500).json({ message: 'Error fetching vendor data' });
        }
        res.json(results);
    });
});

// Endpoint to fetch contract data
app.get('/api/contracts', (req, res) => {
    const query = "SELECT contractid, contractDetails FROM Contracts";
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching contracts:', err);
            return res.status(500).json({ message: 'Error fetching contract data' });
        }
        res.json(results);
    });
});

// Endpoint to handle the performance evaluation submission
app.post('/submit-performance-evaluation', (req, res) => {
    const { date, vendorID, contractID, ratingDeliveryTimeliness, ratingServiceQuality, ratingComplianceAdherence, overallRating } = req.body;

    // Log received data for debugging
    console.log('Received Form Data:', req.body);

    // Ensure that vendorID and contractID are valid integers
    if (!vendorID || isNaN(vendorID)) {
        return res.status(400).json({ message: 'Invalid or missing vendorID.' });
    }

    if (!contractID || isNaN(contractID)) {
        return res.status(400).json({ message: 'Invalid or missing contractID.' });
    }

    // Call the stored procedure to insert the performance evaluation
    const query = `
        CALL InsertVendorPerformanceEvaluation(
            ?, ?, ?, ?, ?, ?, ?
        );
    `;
    
    // Execute the query with the appropriate values
    db.query(query, [date, vendorID, contractID, ratingDeliveryTimeliness, ratingServiceQuality, ratingComplianceAdherence, overallRating], (err, result) => {
        if (err) {
            console.error('Error calling stored procedure:', err);
            return res.status(500).json({ message: 'Error submitting performance evaluation.' });
        }
        res.json({ message: 'Performance evaluation submitted successfully!' });
    });
});


// Submit vendor
app.post('/submit-vendor', (req, res) => {
    const { vendorName, contactEmail, contactPhone, serviceCategory, iso9001, iso27001, gdpr, soc2 } = req.body;

    if (!vendorName || !contactEmail || !contactPhone || !serviceCategory) {
        return res.status(400).json({ error: 'Please provide all required fields.' });
    }

    const query = `
        INSERT INTO Vendors (vendorName, contactEmail, contactPhone, serviceCategory, iso9001, iso27001, gdpr, soc2)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(query, [vendorName, contactEmail, contactPhone, serviceCategory, iso9001, iso27001, gdpr, soc2], (err, result) => {
        if (err) {
            if (err.message.includes('The phone number is already in use')) {
                return res.status(400).json({ error: 'The phone number is already in use by another vendor.' });
            }
            if (err.message.includes('The email address is already registered')) {
                return res.status(400).json({ error: 'The email address is already registered.' });
            }
            console.error('Error submitting vendor:', err);
            return res.status(500).json({ error: 'Failed to submit vendor' });
        }
        res.json({ message: 'Vendor submitted successfully' });
    });
});

// Submit purchase order


// Submit Purchase Order (unchanged from your initial code)
app.post('/submit-purchase-order', (req, res) => {
    const { itemDescription, quantity, totalCost, currentStatus, contractID, vendorID } = req.body;

    if (!itemDescription || !quantity || !totalCost || !currentStatus || !contractID || !vendorID) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    if (isNaN(vendorID) || isNaN(contractID)) {
        return res.status(400).json({ message: 'Invalid vendor ID or contract ID' });
    }

    const query = `
        INSERT INTO PurchaseOrders (ItemDescription, Quantity, TotalCost, CurrentStatus, DateCreated, ContractID, vendorid)
        VALUES (?, ?, ?, ?, NOW(), ?, ?)
    `;

    db.query(query, [itemDescription, quantity, totalCost, currentStatus, contractID, vendorID], (err, result) => {
        if (err) {
            console.error('Error inserting purchase order:', err);
            return res.status(500).json({ message: 'Failed to submit purchase order. Please try again later.' });
        }

        res.json({ message: 'Purchase Order submitted successfully' });
    });
});


// Submit contract
app.post('/submit-contract', (req, res) => {
    const { contractDetails, startDate, endDate, renewalDate, currentStatus, vendorID, department_id } = req.body;

    if (!contractDetails || !startDate || !endDate || !currentStatus || !vendorID || !department_id) {
        return res.status(400).json({ error: 'Please provide all required fields.' });
    }

    const query = `
        CALL InsertContract(?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(query, [contractDetails, startDate, endDate, renewalDate || null, currentStatus, vendorID, department_id], (err, result) => {
        if (err) {
            console.error('Error inserting contract:', err);
            if (err.sqlMessage && err.sqlMessage.includes('The end date must be after the start date')) {
                return res.status(400).json({ error: 'The end date must be after the start date.' });
            } else if (err.sqlMessage && err.sqlMessage.includes('The renewal date must be after the end date')) {
                return res.status(400).json({ error: 'The renewal date must be after the end date.' });
            }

            return res.status(500).json({ error: 'Failed to submit contract.' });
        }

        res.json({ message: 'Contract submitted successfully' });
    });
});

// ===================== Server Setup =====================

const port = 5000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
