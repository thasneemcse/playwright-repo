Feature:saucedemo login
@validlogin
Scenario:successful login with valid credentials
Given user is on login page
When user enter username and password
And user clicks login button 
Then user should see inventory page

