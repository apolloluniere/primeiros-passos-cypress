class DashboardPage {
    
    selectors = {
        dashboardGride: ".oxd-text--h6",
    }

    checkDashboardPage() {
        cy.location('pathname', { timeout: 10000 }).should('equal', '/web/index.php/dashboard/index')
        cy.get(this.selectors.dashboardGride).should('be.visible')
    }
}

export default DashboardPage