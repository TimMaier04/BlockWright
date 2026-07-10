import { test } from 'playwright/test';

import { TestNode } from '../../src/runner/ITestConfig';
import {TypeRegistry} from '../../src/runner/interpreter/registry/TypeRegistry';
import {SubTypeRegistry} from '../../src/runner/interpreter/registry/SubTypeRegistry';
import {NodeInterpreter} from '../../src/runner/interpreter/NodeInterpreter';

test.describe("[TESTRUNNER] NodeInterpreter Unit-Tests", ()=> {

     test('TestNode interpretieren (Blatt-Element)', async () => {
        const mockActionFn = async () => {
            console.log("Simulating click!");
        }; 

        const typeRegistry = new TypeRegistry();
        const actionRegistry = new SubTypeRegistry();
        
        actionRegistry.register('click', mockActionFn);
        typeRegistry.register('action', actionRegistry);
        
        const interpreter = new NodeInterpreter(typeRegistry);
        const node: TestNode = { type: 'action', subType: 'click', value: 'btn-save' };

        await interpreter.interpretNode(node);
    });

    test('Rekursive verarbeitung von TestNode.sequence', async () => { 
        const typeRegistry = new TypeRegistry();
        
        const interpreter = new NodeInterpreter(typeRegistry);

        const node: TestNode = { type: 'structure', subType: 'step', value: 'Testschritt', sequence: [
                                    {type: "structure", subType: "step", value: "Teschritt ebene 2", sequence: [
                                        {type: "structure", subType: "step", value: "Teschritt ebene 3", sequence: []}]}]};

        await interpreter.interpretNode(node);
    });
});