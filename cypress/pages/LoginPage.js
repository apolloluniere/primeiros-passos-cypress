class LoginPage {
    
    selectors = {
        usernameField: "[name='username']",
        passwordField: "[name='password']",
        loginButton: "[type='submit']",
    }

    accessLoginPage() {
        cy.visit('auth/login')
    }

    loginWithAnyUser(username,password) {
        cy.get(this.selectors.usernameField).type(username)
        cy.get(this.selectors.passwordField).type(password)
        cy.get(this.selectors.loginButton).click()
    }
}

export default LoginPage