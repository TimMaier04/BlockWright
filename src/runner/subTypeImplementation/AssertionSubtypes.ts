import type { TestNode } from "../ITestConfig.js";
import type { ElementFinder } from "../service/ElementFinder.js";
import { expect } from "playwright/test"
import type { SubTypeRegistry } from "../interpreter/registry/SubTypeRegistry.js";
import { TestError } from "../error/TestError.js";

export class AssertionSubtypes {

    static register(subTypeRegistry: SubTypeRegistry, elementFinder: ElementFinder): void {

        subTypeRegistry.register("assertInputValue", async (node: TestNode) => {
            if(node.target && node.value) {
                try {
                    let element = await elementFinder.createFromTarget(node.target);
                    expect(await element.inputValue()).toBe(node.value);
                } catch(error) {
                    throw new TestError(node, `Expected Value "${node.value}" does not match TagetElement's value!`)
                }
            } else {
                throw new TestError(node, "Missing TargetElement or Inputvalue!")
            }
        });
        
        subTypeRegistry.register("assertElementVisible", async (node: TestNode) => {
            if(!node.target) {
                throw new TestError(node, "TargetElement missing!");
            }
            try {
                let element = await elementFinder.createFromTarget(node.target);
                await expect(element).toBeVisible({timeout: 10000});
            } catch(err) {
                throw new TestError(node, `Text "${node.target.value}" nicht gefunden!`)
            }
        });

    }    
}