describe('Art Institute of Chicago E2E', () => {
    beforeEach(() => {
        cy.visit('http://localhost:5173');
    });

    it('Debe cargar la página y mostrar obras de arte', () => {
        cy.contains('Art Institute of Chicago').should('be.visible');
        cy.get('img').should('have.length.greaterThan', 0);
    });

    it('Debe filtrar cuando el usuario escribe en el buscador', () => {
        cy.get('input[type="text"]').type('Monet')
        cy.wait(2000);
        cy.get('body').should('contain', 'Monet');
    });

    it('Debe cargar más obras al hacer scroll (Infinite Scroll)', () => {
        cy.get('img').should('have.length.at.least', 10);
        cy.scrollTo('bottom');
        cy.wait(2000);
        cy.get('img').should('have.length.greaterThan', 12);
    });

});