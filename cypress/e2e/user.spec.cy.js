import userData from '../fixtures/users/user-data.json'
import LoginPage from '../pages/LoginPage.js'
import DashboardPage from '../pages/DashboardPage.js'
import MenuPage from '../pages/menuPage.js'

const loginPage = new LoginPage()
const dashboardPage = new DashboardPage()
const menuPage = new MenuPage()

// Bug conhecido do site demo OrangeHRM (erro de JS ao abrir My Info).
// Ignorado aqui para não bloquear o fluxo testado.
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('map')) {
    return false
  }
})

describe('Orange HRM Tests', () => {

  const selectorsList = {
    usernameField: "[name='username']",
    passwordField: "[name='password']",
    loginButton: "[type='submit']",
    dashboardGrid: ".oxd-text--h6",
    wrongCredentialAlert: "[role='alert']",
    myInfoButton: "[href='/web/index.php/pim/viewMyDetails']",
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

  it.only('User Info Update - Success', () => {
    loginPage.accessLoginPage()
    //cy.visit('/auth/login')

    loginPage.loginWithAnyUser(userData.userSuccess.username, userData.userSuccess.password)
    // cy.get(selectorsList.usernameField).type(userData.userSuccess.username)
    // cy.get(selectorsList.passwordField).type(userData.userSuccess.password)
    // cy.get(selectorsList.loginButton).click()
    
    dashboardPage.checkDashboardPage()
    // cy.location('pathname', { timeout: 10000}).should('equal', '/web/index.php/dashboard/index')
    // cy.get(selectorsList.dashboardGrid)

    menuPage.accessMyInfo()
    // cy.get(selectorsList.myInfoButton).click()

    cy.get(selectorsList.firstNameField, {timeout: 10000}).clear().type('FirstName')
    cy.get(selectorsList.middleName).clear().type('MiddleNameTest')
    cy.get(selectorsList.lastNameField).clear().type('LastNameTest')
    cy.get(selectorsList.genericField).eq(4).clear().type('EmployeeId')
    cy.get(selectorsList.genericField).eq(5).clear().type('OtherId')
    cy.get(selectorsList.genericField).eq(6).clear().type('DriversLicenseNumber')
    cy.get(selectorsList.dateField).eq(0).clear().type('2026-11-11')
    cy.get(selectorsList.dateCloseButton).click()
    cy.get(selectorsList.dateField).eq(1).clear().type('2000-11-11')
    cy.get(selectorsList.dateCloseButton).click()

    cy.get(selectorsList.nationalityField).eq(0).click({ force: true })
    cy.get('[role="listbox"]').contains('American').click()
    cy.get(selectorsList.maritalStatusField).eq(1).click({ force: true })
    cy.get('[role="listbox"]').contains('Married').click()
    cy.get(selectorsList.submitButton).eq(0).click({ force: true })
    cy.get('body').should('contain', 'Successfully Update')
    cy.get('.oxd-text--toast-message')
  })

  it('Login - Fail', () => {
    loginPage.accessLoginPage()
    //cy.visit('/auth/login')

    loginPage.loginWithUser(userData.userFail.username, userData.userFail.password)
    // cy.get(selectorsList.usernameField).type(userData.userFail.username)
    // cy.get(selectorsList.passwordField).type(userData.userFail.password)
    // cy.get(selectorsList.loginButton).click()

    cy.get(selectorsList.wrongCredentialAlert)
  })
})