const COLOR_ASSERTION = 45;
export const assertionBlocks = [
    {
        "toolboxCategory": "Prüfungen",
        "type": "assertion",
        "subType": "assertElementVisible",
        "message0": "Prüfe ob %1 sichtbar ist",
        "args0": [

            { "type": "input_value", "name": "TARGET", "check": "TargetElement" }
        ],
        "previousStatement": "LEAF",
        "nextStatement": "LEAF",
        "colour": COLOR_ASSERTION
    },
    {
        "toolboxCategory": "Prüfungen",
        "type": "assertion",
        "subType": "assertInputValue",
        "message0": "Prüfe ob Input %1 den Wert %2 hat",
        "args0": [
            { "type": "input_value", "name": "TARGET", "check": "TargetElement" }, // Rechter Anschluss
            { "type": "field_input", "name": "VALUE", "text": "Lorem ipsum" }
        ],
        "previousStatement": "LEAF",
        "nextStatement": "LEAF",
        "colour": COLOR_ASSERTION
    }
];