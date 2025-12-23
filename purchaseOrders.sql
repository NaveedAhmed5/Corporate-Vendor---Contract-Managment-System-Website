USE CorporateVendor_ContractManagement_System;


-- Create PurchaseOrders Table
CREATE TABLE PurchaseOrders (
	Purchase_ID INT AUTO_INCREMENT PRIMARY KEY,
	ItemDescription VARCHAR(255) NOT NULL,
	Quantity INT NOT NULL,
	TotalCost DECIMAL(10, 2) NOT NULL,
	CurrentStatus VARCHAR(50) NOT NULL,
	DateCreated DATE NOT NULL,
	DateCompleted DATE,
	ContractID INT,
	vendorid INT,
	FOREIGN KEY (ContractID) REFERENCES Contracts(ContractID),
	FOREIGN KEY (vendorid) REFERENCES Vendors(vendorid)
);

DESC purchaseorders;