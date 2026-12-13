import userData from '../fixtures/users/user-data.json'
import LoginPage from '../pages/LoginPage.js'
import DashboardPage from '../pages/DashboardPage.js'
import MenuPage from '../pages/MenuPage.js'
import MyInfoPage from '../pages/MyInfoPage.js'

const loginPage = new LoginPage()
const dashboardPage = new DashboardPage()
const menuPage = new MenuPage()
const myInfoPage = new MyInfoPage()

describe('Orange HRM Tests', () => {

  it('User Info Update - Success', () => {
    loginPage.accessLoginPage()

    loginPage.loginWithAnyUser(userData.userSuccess.username, userData.userSuccess.password)
    
    dashboardPage.checkDashboardPage()

    menuPage.accessMyInfo()

    myInfoPage.fillPersonalDetails('FirstName', 'MiddleName', 'LastName')
    myInfoPage.fillEmployeeDetails('EmployeeId', 'OtherId', 'DriversLicenseNumber', '2026-11-11', '2000-11-11')
    myInfoPage.fillStatus()
    myInfoPage.saveForm()
  })

})