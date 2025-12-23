USE CorporateVendor_ContractManagement_System;

-- Create VendorPerformanceEvaluation Table
CREATE TABLE VendorPerformanceEvaluation (
    PerformanceID INT AUTO_INCREMENT PRIMARY KEY,
    Date DATE NOT NULL,
    vendorid INT,  -- Vendor being evaluated
    ContractID INT,  -- The contract associated with this evaluation
    RatingDeliveryTimeliness INT CHECK (RatingDeliveryTimeliness BETWEEN 1 AND 10),
    RatingServiceQuality INT CHECK (RatingServiceQuality BETWEEN 1 AND 10),
    RatingComplianceAdherence INT CHECK (RatingComplianceAdherence BETWEEN 1 AND 10),
    OverallRating INT CHECK (OverallRating BETWEEN 1 AND 10),
    FOREIGN KEY (vendorid) REFERENCES Vendors(vendorid),
    FOREIGN KEY (ContractID) REFERENCES Contracts(ContractID)
);

drop procedure InsertVendorPerformanceEvaluation;
DELIMITER $$

-- Create Procedure without auto-calculating OverallRating
CREATE PROCEDURE InsertVendorPerformanceEvaluation(
    IN p_date DATE,
    IN p_vendorID INT,
    IN p_contractID INT,
    IN p_ratingDeliveryTimeliness INT,
    IN p_ratingServiceQuality INT,
    IN p_ratingComplianceAdherence INT,
    IN p_overallRating INT  -- New parameter for overall rating
)
BEGIN
    -- Insert the performance evaluation into the VendorPerformanceEvaluation table
    INSERT INTO VendorPerformanceEvaluation 
    (Date, vendorid, ContractID, RatingDeliveryTimeliness, RatingServiceQuality, RatingComplianceAdherence, OverallRating)
    VALUES 
    (p_date, p_vendorID, p_contractID, p_ratingDeliveryTimeliness, p_ratingServiceQuality, p_ratingComplianceAdherence, p_overallRating);
    
    -- Optionally, you can still update the vendor's overall performance here manually if needed
    -- UPDATE Vendors
    -- SET overallRating = p_overallRating
    -- WHERE vendorid = p_vendorID;
END $$

DELIMITER ;


CALL InsertVendorPerformanceEvaluation(
    '2024-12-01',  -- p_date
    1,              -- p_vendorID
    1,              -- p_contractID
    8,              -- p_ratingDeliveryTimeliness
    7,              -- p_ratingServiceQuality
    9,              -- p_ratingComplianceAdherence
    8               -- p_overallRating (Manually passed overall rating)
);



DESC vendorperformanceevaluation;
