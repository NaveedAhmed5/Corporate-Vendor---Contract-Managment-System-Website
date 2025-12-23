USE CorporateVendor_ContractManagement_System;


CREATE TABLE contracts (
  contractid INT AUTO_INCREMENT PRIMARY KEY,
  contractDetails TEXT NOT NULL,
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  renewalDate DATE,
  currentStatus ENUM('Active', 'Expired', 'Pending') NOT NULL,
  vendorID INT,
  department_ID INT,
  FOREIGN KEY (vendorID) REFERENCES vendors(vendorid),
  FOREIGN KEY (department_ID) REFERENCES departments(department_ID)
);
DELIMITER $$

CREATE PROCEDURE InsertContract(
    IN p_contractDetails TEXT,
    IN p_startDate DATE,
    IN p_endDate DATE,
    IN p_renewalDate DATE,
    IN p_currentStatus ENUM('Active', 'Expired', 'Pending'),
    IN p_vendorID INT,
    IN p_department_ID INT
)
BEGIN
    -- Insert the contract details into the Contracts table
    INSERT INTO Contracts (contractDetails, startDate, endDate, renewalDate, currentStatus, vendorID, department_ID)
    VALUES (p_contractDetails, p_startDate, p_endDate, p_renewalDate, p_currentStatus, p_vendorID, p_department_ID);
    
END $$

DELIMITER ;
DELIMITER $$

CREATE TRIGGER update_contract_status
AFTER UPDATE ON Contracts
FOR EACH ROW
BEGIN
    -- Check if the endDate has passed and the contract status is still "Active"
    IF NEW.endDate < CURDATE() AND NEW.currentStatus = 'Active' THEN
        -- Update the contract status to "Expired"
        UPDATE Contracts
        SET currentStatus = 'Expired'
        WHERE contractid = NEW.contractid;
    END IF;
END $$

DELIMITER ;

DELIMITER $$

CREATE TRIGGER validate_contract_dates
BEFORE INSERT ON Contracts
FOR EACH ROW
BEGIN
    -- Check if endDate is after startDate
    IF NEW.endDate <= NEW.startDate THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'The end date must be after the start date.';
    END IF;

    -- Check if renewalDate is after endDate, if provided
    IF NEW.renewalDate IS NOT NULL AND NEW.renewalDate <= NEW.endDate THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'The renewal date must be after the end date.';
    END IF;
END $$

DELIMITER ;


DESC contracts;