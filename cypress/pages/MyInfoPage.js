class MyInfoPage {

    selectors = {
        firstNameField: "[name='firstName']",
        middleName: ".orangehrm-middlename",
        lastNameField: "[name='lastName']",
        genericField: ".oxd-input",
        dateField: "[placeholder='yyyy-dd-mm']",
        dateCloseButton: ".--close",
        submitButton: "[type='submit']",
        nationalityField: ".oxd-select-text-input",
        maritalStatusField: ".oxd-select-text",
    }

    fillPersonalDetails(firstName, middleName, lastName) {
        cy.get(this.selectors.firstNameField, { timeout: 10000 }).clear({ force: true }).type(firstName)
        cy.get(this.selectors.middleName).clear().type(middleName)
        cy.get(this.selectors.lastNameField).clear().type(lastName)
    }

    fillEmployeeDetails(employeeId, otherId, driversLicenseNumber,licenseExpiryDate, dateOfBirth) {
        cy.get(this.selectors.genericField).eq(4).clear().type(employeeId)
        cy.get(this.selectors.genericField).eq(5).clear().type(otherId)
        cy.get(this.selectors.genericField).eq(6).clear().type(driversLicenseNumber)
        cy.get(this.selectors.dateField).eq(0).clear().type(licenseExpiryDate)
        cy.get(this.selectors.dateCloseButton).click()
        cy.get(this.selectors.dateField).eq(1).clear().type(dateOfBirth)
        cy.get(this.selectors.dateCloseButton).click()
    }

    saveForm() {
        cy.get(this.selectors.submitButton).eq(0).click({ force: true })
        cy.get('body', { timeout: 10000}).should('contain', 'Successfully Update')
        cy.get('.oxd-text--toast-message')
    }

    fillStatus() {
        cy.get(this.selectors.nationalityField).eq(0).click({ force: true })
        cy.get('[role="listbox"]').contains('American').click()
        cy.get(this.selectors.maritalStatusField).eq(1).click({ force: true })
        cy.get('[role="listbox"]').contains('Married').click()
    
        
    }
}

export default MyInfoPage