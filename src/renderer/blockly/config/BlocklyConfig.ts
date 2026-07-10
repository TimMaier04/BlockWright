// this class is used to centralize Blockly-Toolbox & Runner Feature configuration.
// Definition is spread over exported definition variables from the blocks/ folder.ts files and 
// bundled into actual Block & toolbox definitions here to be used in the renderer.
// The definition is based on Blockly's blockdefinition model + Metainfo for the According
// TestRunners understood data model.
// 
// supposed to help this Project's maintainers

import { actionBlocks } from "./blocks/ActionBlocks.js";
import { assertionBlocks } from "./blocks/AssertionBlocks.js";
import { targetElementBlocks } from "./blocks/TargetElementBlocks.js";
import { structureBlocks } from "./blocks/StructureBlocks.js";

// parse all blocks and merge into one list
export const blocks: any = [...structureBlocks, 
                    ...actionBlocks, 
                    ...assertionBlocks, 
                    ...targetElementBlocks];

// extracts blockly toolblox definition from additional self implemented fields
export function buildToolboxDefinition() {
    let categories: any[] = [];
    for (let block of blocks) {
        let catName = block.toolboxCategory || "Standard";
        let existingCat = categories.find((c: any) => c.name === catName);

        if (!existingCat) {
            existingCat = {
                kind: 'category',
                name: catName,
                colour: block.colour,
                contents: []
            };
            categories.push(existingCat);
        }
        existingCat.contents.push({
            kind: 'block',
            type: block.subType
        });
    }
    return {
        kind: 'categoryToolbox',
        contents: categories
    };
}

export function buildBlockDefinition() {
    let blockDefinition = [];

    for(const block of blocks) {
        let blocklyFormatBlock = { ...block }; 
        blocklyFormatBlock.type = block.subType;
        blocklyFormatBlock["subType"] = block.type; 
        
        blockDefinition.push(blocklyFormatBlock);
    }
    return blockDefinition;
}
