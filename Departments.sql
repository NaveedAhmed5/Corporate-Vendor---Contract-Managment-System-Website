USE CorporateVendor_ContractManagement_System;


-- Create Departments Table
CREATE TABLE Departments (
    Department_ID INT AUTO_INCREMENT PRIMARY KEY,
    Department_Name VARCHAR(255) NOT NULL,
    BudgetAmount DECIMAL(10, 2) NOT NULL,
    ExpendedAmount DECIMAL(10, 2) NOT NULL,
    RemainingAmount DECIMAL(10, 2) NOT NULL,
    currentStatus VARCHAR(50) NOT NULL
);

drop trigger CheckExpendedAmount;
-- Create Notifications Table
CREATE TABLE Notifications (
    Notification_ID INT AUTO_INCREMENT PRIMARY KEY,
    Department_ID INT,
    Message TEXT,
    Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Status ENUM('Unread', 'Read') DEFAULT 'Unread',
    FOREIGN KEY (Department_ID) REFERENCES Departments(Department_ID)
);

DESC departments;
-- Trigger to notify when expended amount exceeds budget
DELIMITER $$

CREATE TRIGGER CheckBudgetExceed
AFTER UPDATE ON Departments
FOR EACH ROW
BEGIN
    IF NEW.ExpendedAmount > NEW.BudgetAmount THEN
        INSERT INTO Notifications (Department_ID, Message)
        VALUES (NEW.Department_ID, CONCAT('Warning: Expended amount exceeds budget for department ', NEW.Department_Name, '.'));
    END IF;
END $$

DELIMITER ;


INSERT INTO Departments (Department_Name, BudgetAmount, ExpendedAmount, RemainingAmount, currentStatus)
VALUES 
('IT', 200000.00, 300000.00, -100000.00, 'Pending');