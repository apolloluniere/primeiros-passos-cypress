class MyInfoPage {

    selectorsList() {
        const selectors = {
            firstNameField: "[name='firstName']",
            middleNameField: "[name='middleName']",
            lastNameField: "[name='lastName']",
            genericField: ".oxd-input",
            dateField: "[placeholder='yyyy-dd-mm']",
            dateCloseButton: ".--close",
            nationalityField: ".oxd-select-text-input",
            maritalStatusField: ".oxd-select-text",
            submitButton: "[type='submit']",  
        }

        return selectors
    }


    fillPersonalDetails(firstName, middleName, lastName) {
        cy.get(this.selectorsList().firstNameField, { timeout:10000 }).clear().type(firstName)
        cy.get(this.selectorsList().middleNameField).clear().type(middleName)
        cy.get(this.selectorsList().lastNameField).clear().type(lastName)
    }

    fillEmployeeDetails(employeeId, otherId, driversLicenseNumber,licenseExpiryDate, dateOfBirth) {
        cy.get(this.selectorsList().genericField).eq(4).clear().type(employeeId)
        cy.get(this.selectorsList().genericField).eq(5).clear().type(otherId)
        cy.get(this.selectorsList().genericField).eq(6).clear().type(driversLicenseNumber)
        cy.get(this.selectorsList().dateField).eq(0).clear().type(licenseExpiryDate)
        cy.get(this.selectorsList().dateCloseButton).click()
        cy.get(this.selectorsList().dateField).eq(1).clear().type(dateOfBirth)
        cy.get(this.selectorsList().dateCloseButton).click()
    }

    fillStatus() {
        cy.get(this.selectorsList().nationalityField).eq(0).click({ force: true })
        cy.get('[role="listbox"]').contains('American').click()
        cy.get(this.selectorsList().maritalStatusField).eq(1).click({ force: true })
        cy.get('[role="listbox"]').contains('Married').click()
    }

    saveForm() {
        cy.get(this.selectorsList().submitButton).eq(0).click({ force: true })
        cy.get('body', { timeout: 10000 }).should('contain', 'Successfully Update')
        }
}

export default MyInfoPage