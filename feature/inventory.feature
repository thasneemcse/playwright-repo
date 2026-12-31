Feature: Inventory page

Scenario: verify inventory item count for different users

Given user is an application login page
When user logs in "<username>" and "<password>"
Then user should see "<result>"
And Inventory item should be "<count>"



Examples:
    | username        | password     | result         | count |
    | standard_user   | secret_sauce | Inventory page | 6     |
    | locked_out_user | secret_sauce | Error message  | 0     |
    | problem_user    | secret_sauce | Inventory page | 6     |