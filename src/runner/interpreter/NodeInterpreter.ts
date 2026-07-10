import { TestError } from "../error/TestError.js";
import { type TestNode } from "../ITestConfig.js";
import { SubTypeRegistry } from "./registry/SubTypeRegistry.js";
import { TypeRegistry } from "./registry/TypeRegistry.js";

export class NodeInterpreter {
    
    constructor(private typeRegistry: TypeRegistry) {
        this._injectStructureSubTypes(typeRegistry);
    }

    async interpretNode(node: TestNode) {
        this.validateNode(node);    // early escapes by throwing errors
        const subTypes = this.typeRegistry.get(node.type);
        if(subTypes) {
            await this.executeSubRegistryFunction(subTypes, node);
        } else {
            throw new Error("Type not implemented or registered: " + node.type);
        }
    }

    private async executeSubRegistryFunction(registry: SubTypeRegistry, node: TestNode) {
        if(!node.subType) {     
            throw new Error("Subtype missing on " + node.type + "-node with blocklyId " + node.blocklyId);
        }  
        let fn = registry.get(node.subType);
        if(fn) {
            await fn(node);
        } else {
            throw new Error("SubType not implemented or registered: " + node.subType);
        }
    }

    private validateNode(node: TestNode): void {
        if(node.type) {
            if(node.type == "structure" && (!node.subType || !node.value)) {
                throw new Error("step sequence formatted incorrectly!");
            }
            if(node.type == "action" && !node.subType) {
                throw new Error("action formatted incorrectly!");
            }
            if(node.type == "assertion" && !node.subType) {
                throw new Error("assertion formatted incorrectly! | " + node);
            }
            return;
        } else {
            throw new Error("No NodeType specified!");
        }
    }

    private _injectStructureSubTypes(types: TypeRegistry) {
        const structureReg = new SubTypeRegistry();
        structureReg.register("step", async (node: TestNode, path: string = "") => {
            let currentPath = path ? `${path} - ${node.value}` : node.value;
            if (!node.sequence) {
                throw new TestError(node, "Missing Sequence in Step!");
            }
            try {
                for (const subNode of node.sequence) {
                    await this.interpretNode(subNode);
                }
                console.log(currentPath + " --> PASSED");
            } catch(err) {
                console.error(currentPath + " !--> FAILED");
                throw err;
            }
        });
        types.register("structure", structureReg);
    }
}