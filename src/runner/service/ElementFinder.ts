import type { TargetElement } from "../ITestConfig.js";

export class ElementFinder {

    constructor(private pageState: any) {}

    async createFromTarget(target: TargetElement) {
        switch(target.getBy) {
            case "getByText":
                if(target.exact == null) {
                    throw new Error("Missing exact field on TargetElement!");
                }
                return await this.getByText(target.value, target.exact);
            case "getByLocator":
                return await this.getByLocator(target.value);
        }
    }

    async getByLocator(locator: string) {
        return await this.currentPage().locator("body").locator(locator);
    }
    async getByText(text: string, exact: boolean) {
        return await this.currentPage().locator("body").getByText(text, {exact: exact});    
    }

    currentPage() {
        return this.pageState.currentPage;
    }

}