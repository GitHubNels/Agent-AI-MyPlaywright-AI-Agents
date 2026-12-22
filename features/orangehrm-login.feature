@smoke
Feature: OrangeHRM login
  As an OrangeHRM user
  I want to sign in with valid or invalid credentials
  So that I can verify successful and unsuccessful login behavior

  Scenario Outline: <scenario>
    Given I am on the OrangeHRM login page
    When I log in with username "<username>" and password "<password>"
    Then I should see the "<expectedResult>" login result
    And I should return to the login page, logging out if needed

    Examples:
      | scenario                       | username     | password      | expectedResult    |
      | valid admin can log in and out | Admin        | admin123      | dashboard         |
      | invalid credentials are denied | invalid-user | wrong-password | invalid credentials |
