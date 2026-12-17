# Automação de testes E2E com Cypress – OrangeHRM

![Testes Cypress](https://github.com/apolloluniere/primeiros-passos-cypress/actions/workflows/cypress.yml/badge.svg)

Projeto de automação de testes do sistema de RH **OrangeHRM** (site de demonstração), feito em JavaScript com Cypress.

## O que é testado

| Arquivo | Cenário | O que confere |
|---|---|---|
| `login.spec.cy.js` | Login com sucesso | Entra no sistema e abre o painel (Dashboard) |
| `login.spec.cy.js` | Login com dados inválidos | Aparece o aviso de credenciais inválidas |
| `user.spec.cy.js` | Atualizar dados do usuário | Preenche e salva os dados pessoais na página My Info |

## Tecnologias e boas práticas

- **Cypress** e **JavaScript**
- **Page Objects**: cada tela tem a sua classe, com os seletores em um só lugar (`selectorsList()`)
- **Fixtures**: os dados de login ficam em um arquivo separado (`cypress/fixtures/users/user-data.json`)
- **ChanceJS**: nomes gerados aleatoriamente a cada execução
- **Esperas inteligentes**: sem `cy.wait` fixo; o teste espera os elementos ficarem prontos

## Estrutura

```
cypress/
  e2e/        → os testes
  pages/      → os Page Objects (LoginPage, DashboardPage, MenuPage, MyInfoPage)
  fixtures/   → os dados de teste
```

## Como rodar

Pré-requisito: ter o [Node.js](https://nodejs.org) instalado.

```bash
npm install          # instala as dependências
npx cypress open     # abre a janela do Cypress
npm test             # roda todos os testes pelo terminal
```

## Problema conhecido

Ao abrir a página **My Info**, o próprio site de demonstração gera um erro de JavaScript (`can't access property "map"`). Como o erro é do site, e não do teste, ele é ignorado **somente** no `user.spec.cy.js`, com um comentário explicando o motivo. Os outros erros continuam fazendo o teste falhar.

## Autor

**Apollo Luniere** – [LinkedIn](https://www.linkedin.com/in/apollo-luniere-7273a93b6)