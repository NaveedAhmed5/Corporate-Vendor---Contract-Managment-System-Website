USE CorporateVendor_ContractManagement_System;

CREATE TABLE vendors (
    vendorID INT AUTO_INCREMENT PRIMARY KEY,
    vendorName VARCHAR(255) NOT NULL,
    contactEmail VARCHAR(255) NOT NULL,
    contactPhone VARCHAR(15) NOT NULL,
    serviceCategory VARCHAR(255) NOT NULL,
    iso9001 ENUM('yes', 'no') NOT NULL,
    iso27001 ENUM('yes', 'no') NOT NULL,
    gdpr ENUM('yes', 'no') NOT NULL,
    soc2 ENUM('yes', 'no') NOT NULL
);


#Procedures:

DELIMITER $$
CREATE PROCEDURE InsertVendor(
    IN p_vendorName VARCHAR(255),
    IN p_contactEmail VARCHAR(255),
    IN p_contactPhone VARCHAR(15),
    IN p_serviceCategory VARCHAR(255),
    IN p_iso9001 ENUM('yes', 'no'),
    IN p_iso27001 ENUM('yes', 'no'),
    IN p_gdpr ENUM('yes', 'no'),
    IN p_soc2 ENUM('yes', 'no')
)
BEGIN
    -- Insert vendor data into the vendors table
    INSERT INTO vendors (
        vendorName, 
        contactEmail, 
        contactPhone, 
        serviceCategory, 
        iso9001, 
        iso27001, 
        gdpr, 
        soc2
    ) 
    VALUES (
        p_vendorName, 
        p_contactEmail, 
        p_contactPhone, 
        p_serviceCategory, 
        p_iso9001, 
        p_iso27001, 
        p_gdpr, 
        p_soc2
    );
END $$
DELIMITER ;


#Triggers:

DELIMITER $$
CREATE TRIGGER before_vendor_phone_insert	#Unique Phone Number
BEFORE INSERT ON vendors
FOR EACH ROW
BEGIN
    DECLARE phone_exists INT;

    -- Check if the phone number already exists
    SELECT COUNT(*) INTO phone_exists
    FROM vendors
    WHERE contactPhone = NEW.contactPhone;

    IF phone_exists > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'The phone number is already in use by another vendor.';
    END IF;
END $$
DELIMITER ;





DELIMITER $$
CREATE TRIGGER before_vendor_email_insert		#unique email id
BEFORE INSERT ON vendors
FOR EACH ROW
BEGIN
    DECLARE email_exists INT;

    -- Check if the email already exists
    SELECT COUNT(*) INTO email_exists
    FROM vendors
    WHERE contactEmail = NEW.contactEmail;

    IF email_exists > 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'The email address is already registered.';
    END IF;
END $$
DELIMITER ;



DESC vendors;
