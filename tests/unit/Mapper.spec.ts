import { test, expect } from 'playwright/test';
import {blockToTestNode} from '../../src/renderer/blockly/mapper';
import { TestNode } from '../../src/runner/ITestConfig';

test.describe('[BLOCKLY] Mapper Unit-Tests', () => {
    test('Block-zu-TestNode Algorithmus mit action Block aufrufen', async () => {
        const mockBlock = {
            type: 'click',
            subType: 'action',
            id: '123',
            getFieldValue: (name: any) => name === 'VALUE' ? 'Speichern' : null,
            getInputTargetBlock: () => null,
            getNextBlock: () => null
        };

        const mockDefinition = [
            {
                type: 'click',
                subType: 'action'
            }
        ];
        const testNode: TestNode = blockToTestNode(mockBlock, mockDefinition);

        expect(testNode.type).toBe('action');    
        expect(testNode.subType).toBe('click');
        expect(testNode.value).toBe('Speichern');
    });

});