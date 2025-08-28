describe('Beckett order for a few cards', function(){

    it('Visit the beckett page', function() {
        //visit page
        cy.visit("https://beckett.com/");

        //submit card type
        cy.get('.content').find('.links').eq(0).contains('Submit').click();

        //choosing guest as a user
        cy.get('.modal-content').find('.modal-body').find('.btn-outline-primary').contains('Continue as Guest').click({force: true});

        //select standard service
        cy.get('.osf_step2__y2yPV').find('.FrontCard2024_card__t_7pj').eq(1).find('.FrontCard2024_content__DVJSe').find('.btn-primary').contains('Submit now').click();

        //typing some text to get card from dropdown
        cy.get('.osf_lookup__3RTyd').find('.flex-grow-1').type('card');
        cy.get('.dropdown-item').eq(0).click();

        //setting declared value and checking checkbox
        cy.get('.mt-2').find('.flex-grow-2').find('.input-group').type('100');
        cy.get('.mt-2').find('.card').find('.collapse').find('.form-check').find('.form-check-input').eq(1).check();

        //selecting next cards and setting declared values
        cy.get('.osf_lookup__3RTyd').find('.flex-grow-1').find('.Input_input__kPl3n').type('card');
        cy.get('.dropdown-item').eq(1).click();
        cy.get('.mt-2').find('[data-test-id="card-2"]').find('.flex-grow-2').find('.input-group').type('200');

        cy.get('.osf_lookup__3RTyd').find('.flex-grow-1').find('.Input_input__kPl3n').type('card');
        cy.get('.dropdown-item').eq(2).click();
        cy.get('.mt-2').find('[data-test-id="card-3"]').find('.flex-grow-2').find('.input-group').type('300');

        cy.get('.osf_lookup__3RTyd').find('.flex-grow-1').find('.Input_input__kPl3n').type('card');
        cy.get('.dropdown-item').eq(3).click();
        cy.get('.mt-2').find('[data-test-id="card-4"]').find('.flex-grow-2').find('.input-group').type('400');

        cy.get('.osf_lookup__3RTyd').find('.flex-grow-1').find('.Input_input__kPl3n').type('card');
        cy.get('.dropdown-item').eq(4).click();
        cy.get('.mt-2').find('[data-test-id="card-5"]').find('.flex-grow-2').find('.input-group').type('500');

        cy.get('.osf_bottomNavigation__qW_3n').find('[data-test-id="bottom-navigation-continue"]').click();

        //setting address
        cy.get('#firstName').type('Jan');
        cy.get('#lastName').type('Kowalski');
        cy.get('#email').type('jan.kowalski@gmail.com');
        cy.get('#phone').type('4845850709');
        cy.get('#country').select('Poland');
        cy.get('#line1').type('Marszałkowska');
        //cy.get('#line2').type('');
        cy.get('#city').type('Warszawa');
        cy.get('#state').select('Masovian Voivodeship');
        cy.get('#zipcode').type('58501');
        cy.get('.checkbox-group').find('.form-check').find('.form-check-input').eq(2).check();

        cy.get('.osf_bottomNavigation__qW_3n').find('.btn-primary').click();
 
        //accepting consent
        cy.get('#checked-tos').check();
        cy.get('#checked-expiration').check();
        cy.get('.osf_bottomNavigation__qW_3n').find('.btn-primary').click();
    })
})