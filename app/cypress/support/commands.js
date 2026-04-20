// ***********************************************
// For more comprehensive examples of custom commands please read more here:
// https://on.cypress.io/custom-commands
Cypress.Commands.add("createSpaceApiRequest", (teamId, name) => {
  cy.request({
    url: `https://api.clickup.com/api/v2/team/${teamId}/space`,
    headers: {
      Authorization: "pk_80473210_WOFIKTDMJYNYGT7R0U0DTAVXC7XYOX9X",
    },
    method: "POST",
    body: {
      multiple_assignees: true,
      features: {
        due_dates: {
          enabled: true,
          start_date: true,
          remap_due_dates: true,
          remap_closed_due_date: true,
        },
        time_tracking: {
          enabled: true,
        },
        tags: {
          enabled: true,
        },
        time_estimates: {
          enabled: true,
        },
        checklists: {
          enabled: true,
        },
        custom_fields: {
          enabled: true,
        },
        remap_dependencies: {
          enabled: true,
        },
        dependency_warning: {
          enabled: true,
        },
        portfolios: {
          enabled: true,
        },
      },
      name: name,
    },
  }).then((response) => {
    expect(response.status).to.eq(200);
    return response.body;
  });
});

Cypress.Commands.add("getAllSpaces", (teamId) => {
  return cy.request({
    url: `https://api.clickup.com/api/v2/team/${teamId}/space`,
    headers: {
      Authorization: "pk_80473210_WOFIKTDMJYNYGT7R0U0DTAVXC7XYOX9X",
      accept: 'application/json'
    },
    method: "GET",
  }).then((response) => {
    expect(response.status).to.eq(200);
    return response.body.spaces.map(space => space.id);
  });
});


Cypress.Commands.add("deleteAllSpaces", (spaceIds) => {
  spaceIds.forEach((spaceId) => {
    cy.request({
      url: `https://api.clickup.com/api/v2/space/${spaceId}`,
      headers: {
        Authorization: "pk_80473210_WOFIKTDMJYNYGT7R0U0DTAVXC7XYOX9X",
        accept: 'application/json'
      },
      method: "DELETE",
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});
