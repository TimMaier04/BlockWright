import { TargetElement, TestConfig, TestNode } from "../../runner/ITestConfig";

export function translateWorkspaceToTestConfig(workspace: any, blockDefinition: any, retries: number, browsers: Array<'chromium' | 'firefox'>): TestConfig {
    const config: TestConfig = {
        browsers: browsers,
        retries: retries,
        editorState: undefined,
        sequence: []
    };
    const topBlocks = workspace.getTopBlocks(true);
    
    topBlocks.forEach((rootBlock: any) => {
        let currentBlock = rootBlock;
        while (currentBlock) {
            config.sequence.push(blockToTestNode(currentBlock, blockDefinition));
            currentBlock = currentBlock.getNextBlock(); 
        }
    });
    return config;
}

export function blockToTestNode(block: any, blockDefintion: any): TestNode {
    // objekt initialisieren, type & subtype befüllen
    let node: TestNode = {type: blockDefintion.find((def: { type: any; }) => def.type === block.type).subType,
                          subType: block.type,
                          blocklyId: block.id,
                          value: parseValues(block)};

    // Parse Targets(if any)
    const targetBlock = block.getInputTargetBlock('TARGET');
    if(targetBlock) {
        node.target = parseTargetElement(targetBlock);
    }

    // recursively parse subNodes
    let childBlock = block.getInputTargetBlock('SEQUENCE');
    if(childBlock) {
        const sequence: TestNode[] = [];
        while (childBlock) {
            sequence.push(blockToTestNode(childBlock, blockDefintion));
            childBlock = childBlock.getNextBlock();
        }
        if (sequence.length > 0) {
            node.sequence = sequence;
        }
    }

    return node;
}

function parseValues(block: any) {
    switch(block.type) {
        case "setExtraHTTPHeaders": // Sonderfall-Wert
            return {[block.getFieldValue("KEY")]: block.getFieldValue("VALUE")};
        default: // Standard is to extract VALUE field
            return block.getFieldValue("VALUE");
      
    } 
}

function parseTargetElement(targetBlock: any) {
    let targetElement: TargetElement = {
        getBy: targetBlock.type, 
        value: targetBlock.getFieldValue("VALUE")
    };
    if (targetBlock.type === "getByText") {
        targetElement.exact = targetBlock.getFieldValue("EXACT") === "EXACT_MATCH";
    }
    return targetElement;
}
