/// <reference types="cypress" />

describe("Testes para a home", () => {
  it("Deve renderizar 3 contatos inicialmente adicionados", () => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
    cy.get(".sc-iAEyYk .sc-beqWaB").should("have.length", 3);
  });

  it("Deve ser adicionado o quarto contato de forma correta", () => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
    cy.get(".sc-gLDzan").find('[type="text"]').type("Michael Ueda Matias");
    cy.get(".sc-gLDzan").find('[type="email"]').type("mi-ueda@outlook.com");
    cy.get(".sc-gLDzan").find('[type="tel"]').type(41999008890);

    cy.get(".sc-gLDzan").submit();
  });

  it("No contato adicionado, deve ser removido o sobrenome do meio 'Ueda', trocar 'outlook' para 'hotmail' e alterar o numero de telefone", () => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
    cy.get("button.edit").last().click();
    cy.get(".sc-gLDzan").find('[type="text"]').clear().type("Michael Matias");
    cy.get(".sc-gLDzan")
      .find('[type="email"]')
      .clear()
      .type("mi-ueda@hotmail.com");
    cy.get(".sc-gLDzan").find('[type="tel"]').clear().type(41999149209);

    cy.get(".sc-gLDzan").submit(".alterar");
  });

  it("O contato adicionado deve ser removido", () => {
    cy.visit("https://ebac-agenda-contatos-tan.vercel.app/");
    cy.get("button.delete").last().click();
  });
});
