
GRANT INSERT ON CorporateVendor_ContractManagement_System.vendors TO 'root'@'localhost';
FLUSH PRIVILEGES;
SHOW GRANTS FOR 'root'@'localhost';


-- Drop the database if it exists
#DROP DATABASE IF EXISTS CorporateVendor_ContractManagement_System;

-- Create the database
#CREATE DATABASE CorporateVendor_ContractManagement_System;

-- Use the newly created database
USE CorporateVendor_ContractManagement_System;

-- Drop the tables if they exist
#DROP TABLE IF EXISTS VendorPerformanceEvaluation;
#DROP TABLE IF EXISTS PurchaseOrders;
#DROP TABLE IF EXISTS Contracts;
#DROP TABLE IF EXISTS Vendors;
#DROP TABLE IF EXISTS Departments;


select * from vendors;
select * from contracts;
select * from vendorperformanceevaluation;
select * from purchaseorders;
select * from departments;







