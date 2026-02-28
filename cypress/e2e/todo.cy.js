describe('Skenario End-to-End Todo App', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('Harus bisa mengambil data dari API saat pertama kali dimuat', () => {
    cy.contains('Loading data...').should('not.exist');
    cy.contains('Belum Selesai').should('be.visible');
    cy.get('.flex.items-start.gap-3').should('have.length.greaterThan', 0);
  });

  it('Harus bisa menjalankan alur: Tambah -> Selesai -> Hapus', () => {
    const teksTugas = 'Tugas Cypress E2E Hancurkan Kelemahan';

    cy.get('input[type="text"]').type(`${teksTugas}{enter}`);
    
    cy.contains(teksTugas).should('be.visible');

    cy.contains(teksTugas)
      .parent()
      .find('button')
      .first()
      .click();

    cy.contains(teksTugas).should('have.class', 'line-through');

    cy.contains(teksTugas)
      .parent()
      .find('button')
      .last()
      .click();

    cy.contains(teksTugas).should('not.exist');
  });
});