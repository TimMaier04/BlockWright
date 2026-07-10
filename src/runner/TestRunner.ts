import { BrowserContext, chromium, firefox, type Browser} from 'playwright';
import type { TestConfig, TestNode, TestResult } from './ITestConfig.js';
import { NodeInterpreter } from './interpreter/NodeInterpreter.js';
import { AssertionSubtypes } from './subTypeImplementation/AssertionSubtypes.js';
import { ElementFinder } from './service/ElementFinder.js';
import { SubTypeRegistry } from './interpreter/registry/SubTypeRegistry.js';
import { TestError } from './error/TestError.js';
import { ActionSubtypes } from './subTypeImplementation/ActionSubtypes.js';
import { TypeRegistry } from './interpreter/registry/TypeRegistry.js';

// Orchestrator
export class TestRunner {

    // Entry point for testrunner core
    async start(testConfig: TestConfig): Promise<TestResult> {
        let result: TestResult = {status: "success", message: "Test Sucessful!"};
        for(let br of testConfig.browsers) {
            //init context
            let browser: Browser = await this.launchBrowser(br);
            const context: BrowserContext = await browser.newContext({ignoreHTTPSErrors: true});
            
            let pageState = {currentPage: await context.newPage()};
            // current strategy is following the newest page
            context.on("page", async (page) => {
                pageState.currentPage = page;
            });

            // init type- & according subtype registry with elementfinder to encapsulate page access
            let types = this.createTypeRegistry(new ElementFinder(pageState));
            // init TestNode interpreter (handles structure Nodes & subType execution)
            const interpreter = new NodeInterpreter(types);

            console.log("------------ Test started! ------------");
            try {
                await this.executeTestSequence(testConfig.sequence, testConfig.retries, interpreter);
            } catch(err) {
                console.error("------------ Reason ------------");
                //console.log(err);
                if(err instanceof TestError) {
                    console.log(err.message);
                    return {status: "failure", invalidBlocklyID: err.node.blocklyId,message: err.message};
                } 
                console.error(err);
                return {status: "failure", message: "" + err}
            } finally {
                await browser.close();
            }
        }
        console.log("------------ Test finished sucessfuly! ------------");
        return result;
    }  
    private async executeTestSequence(rootSequence: TestNode[], maxRetries: number, interpreter: NodeInterpreter) {
        for (const node of rootSequence) {
            let attempt = 0;
            while (attempt <= maxRetries) { // retry block at composite root
                try {
                    attempt++;    
                    await interpreter.interpretNode(node);
                    break;
                } catch (err) { // catch error, & rethrow if max errors are passed
                    if (attempt > maxRetries) {
                        console.error(`>>>>>>> Failed after ${attempt} attempts`);
                        throw err;
                    }
                    console.log(`>>>>>>> Retrying...`);
                } 
            }
        }
    } 
    private createTypeRegistry(elementFinder: ElementFinder) {
        const types = new TypeRegistry();

        const actionReg = new SubTypeRegistry();
        ActionSubtypes.register(actionReg, elementFinder);
        types.register("action", actionReg);

        const assertionReg = new SubTypeRegistry();
        AssertionSubtypes.register(assertionReg, elementFinder);
        types.register("assertion", assertionReg);

        return types;
    }

    

    private async launchBrowser(browserType: string): Promise<Browser> {
        let browser: Browser;
        if(browserType === "chromium") {
            browser = await chromium.launch({headless: false});
        } else if(browserType === "firefox") {
            browser = await firefox.launch({headless: false})
        } else { // default to chromium
            browser = await chromium.launch({headless: false});
        }
        return browser;
    }

}