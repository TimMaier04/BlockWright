import type { TestNode } from "../ITestConfig.js";
import type { SubTypeRegistry } from "../interpreter/registry/SubTypeRegistry.js";
import type { ElementFinder } from "../service/ElementFinder.js";
import { TestError } from "../error/TestError.js";

export class ActionSubtypes {
    static register(subTypeRegistry: SubTypeRegistry, elementFinder: ElementFinder): void {
            subTypeRegistry.register("pressKey", async (node: TestNode) => {
                if(node.value) {
                    await elementFinder.currentPage().keyboard.press(node.value);
                } else {
                    throw new TestError(node, "Missing key for button press")
                }
            });

            subTypeRegistry.register("fillInput", async (node: TestNode) => {
                if(node.target && node.value) {
                    const element = await elementFinder.createFromTarget(node.target);
                    await element.fill(node.value);        
                } else {
                    throw new TestError(node, "Missing target or value for");
                }
            });

            subTypeRegistry.register("setExtraHTTPHeaders", async (node: TestNode) => {
                await elementFinder.currentPage().context().setExtraHTTPHeaders(node.value);
            });

            subTypeRegistry.register("click", async (node: TestNode) => {
                if(node.target) {
                    try {
                        await (await elementFinder.createFromTarget(node.target))?.click()
                    } catch(err) {
                        throw new TestError(node, "Klick auf Zielelement nicht möglich!");
                    }
                } else {
                    throw new TestError(node, "Target element for click not set!");
            }
            });

            subTypeRegistry.register("navigateTo", async (node: TestNode) => {
                try {
                    await elementFinder.currentPage().goto(node.value);
                } catch(err) {
                    throw new TestError(node, "Navigation auf " + node.value + " nicht möglich!");
                }
            });
            
            subTypeRegistry.register("waitForTimeout", async (node: TestNode) => {
                await elementFinder.currentPage().waitForTimeout(node.value);
            });
        }    
}