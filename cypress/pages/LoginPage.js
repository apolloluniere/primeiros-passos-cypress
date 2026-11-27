class LoginPage {
    
    accessLoginPage() {
        cy.visit('auth/login')
    }

    loginWithUser(username,password) {
        cy.get("[name='username']").type(username)
        cy.get("[name='password']").type(password)
        cy.get("[type='submit']").click()
    }
}

export default LoginPage