const BASE_URL = 'https://api.demoblaze.com';

describe('DemoBlaze API - Pruebas de Signup y Login', () => {

  let testData;

  before(() => {
    cy.fixture('apiTestData').then((data) => {
      testData = data;
    });
  });


  describe('SIGNUP - POST /signup', () => {

    it('TC01 - Debe crear un nuevo usuario exitosamente', () => {
      cy.log('**Entrada:** username y password válidos y únicos');

      cy.request({
        method: 'POST',
        url: `${BASE_URL}/signup`,
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: testData.newUser.username,
          password: testData.newUser.password
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log(`**Salida - Status:** ${response.status}`);
        cy.log(`**Salida - Body:** ${JSON.stringify(response.body)}`);

        expect(response.status).to.eq(200);
        expect(response.body).to.not.have.property('errorMessage');
      });
    });

    it('TC02 - No debe permitir crear un usuario ya existente', () => {
      cy.log('**Entrada:** username que ya existe en la base de datos');

      cy.request({
        method: 'POST',
        url: `${BASE_URL}/signup`,
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: testData.existingUser.username,
          password: testData.existingUser.password
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log(`**Salida - Status:** ${response.status}`);
        cy.log(`**Salida - Body:** ${JSON.stringify(response.body)}`);

        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('errorMessage');
        expect(response.body.errorMessage).to.include('This user already exist');
      });
    });

  });


  describe('LOGIN - POST /login', () => {

    it('TC03 - Debe autenticar con usuario y password correctos', () => {
      cy.log('**Entrada:** username y password válidos');

      cy.request({
        method: 'POST',
        url: `${BASE_URL}/login`,
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: testData.validLogin.username,
          password: testData.validLogin.password
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log(`**Salida - Status:** ${response.status}`);
        cy.log(`**Salida - Body:** ${JSON.stringify(response.body)}`);

        expect(response.status).to.eq(200);
        expect(response.body).to.be.a('string');
        expect(response.body).to.include('Auth_token');
      });
    });

    it('TC04 - No debe autenticar con usuario y password incorrectos', () => {
      cy.log('**Entrada:** username y password que no existen');

      cy.request({
        method: 'POST',
        url: `${BASE_URL}/login`,
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: testData.invalidLogin.username,
          password: testData.invalidLogin.password
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log(`**Salida - Status:** ${response.status}`);
        cy.log(`**Salida - Body:** ${JSON.stringify(response.body)}`);

        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('errorMessage');
        expect(response.body.errorMessage).to.include('User does not exist');
      });
    });

  });

});