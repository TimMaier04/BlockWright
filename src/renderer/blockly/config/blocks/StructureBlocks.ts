const COLOR_STRUCTURE = 210;

export const structureBlocks = [
    {
        "toolboxCategory": "Teststruktur",
        "type": "structure",
        "subType": "step",
        "message0": "Schritt %1 %2 %3",
        "args0": [
            { "type": "field_input", "name": "VALUE", "text": "Neuer Schritt" },
            { "type": "input_dummy" },
            { "type": "input_statement", "name": "SEQUENCE" }
            ],
        "previousStatement": "COMPOSITE",
        "nextStatement": "COMPOSITE",
        "colour": COLOR_STRUCTURE
    }
];