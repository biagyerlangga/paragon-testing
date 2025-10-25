/// <reference types="cypress" />

describe("Testing Paragon", function () {

    it("TC001", function () {

        // cy.origin("https://recruitment-staging-queenbee.paradev.io/register", =>{
        // cy.on("unhandled:exception", () =>{
        // })
        // })
        cy.visit("https://recruitment-staging-queenbee.paradev.io/register")
        cy.get("#chakra-modal--header-1").click(610, 50)
        cy.wait(3000)
        cy.get(".chakra-input__group css-4302v8").type("testing123")
        cy.get(".chakra-input__group css-4302v8 ").type("98324982734")
        cy.get("chakra-input styles_field-input__J4YcK css-1v6sh78").type("Testing123!")

   
        // NETWORK ERROR 503 Server Unavailable di network
    })
    
})