class DashboardPage {
    
    selectors = {
        dashboardGrid: ".oxd-text--h6",
    }

    checkDashboardPage() {
        cy.location('pathname', { timeout: 10000 }).should('equal', '/web/index.php/dashboard/index')
        cy.get(this.selectors.dashboardGrid).should('be.visible')
    }
}

export default DashboardPage