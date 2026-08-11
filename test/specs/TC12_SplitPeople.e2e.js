const allure = require('@wdio/allure-reporter').default;
const LoginPage = require('../Pages/LoginPage');
const HomePage = require('../Pages/HomePage');
const TakeawayPage = require('../Pages/TakeawayPage');
const BranchPage = require('../Pages/BranchPage');
const SplitPeoplePage = require('../Pages/SplitPeoplePage');

const { loginData,TakeawayData,branchData,splitPeopleData } = require('../Testdata/Data');

describe('Payyap Mobile', () => {

    // beforeEach(async () => {

    // await driver.terminateApp('ch.payyap.smartpos');

    // await driver.activateApp('ch.payyap.smartpos');

    // await driver.pause(2000);

    // });

     beforeEach(async () => {
        await driver.activateApp('ch.payyap.smartpos');
        await driver.pause(2000);
    });

    afterEach(async () => {
        try {
            console.log("Terminating Payyap app...");

            await driver.terminateApp('ch.payyap.smartpos');

            console.log("Clearing Payyap app data...");

            await browser.execute('mobile: clearApp', {
                appId: 'ch.payyap.smartpos'
            });

            console.log("Payyap app reset completed.");

        } catch (error) {
            console.log(`Failed to reset Payyap app: ${error.message}`);
        }
    });



    it('Create Split by People ', async function () {

       this.timeout(180000); 

       await LoginPage.clickAllowPermission();

        await LoginPage.login(
            loginData.email,
            loginData.password
        );

        await HomePage.waitForHomeScreen();
        await HomePage.Navigation();
        await BranchPage.selectBranch(branchData);
        await TakeawayPage.unlinkAndSelectRegister();
        


    });
});