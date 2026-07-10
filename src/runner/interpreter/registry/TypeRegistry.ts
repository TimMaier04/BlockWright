import { SubTypeRegistry } from "./SubTypeRegistry";

// Mapper für Types zu entsprechenden SubTypeRegistries
export class TypeRegistry {
    
    private map: Record<string, SubTypeRegistry> = {};

    public register(type: string, subTypeRegisty: SubTypeRegistry) {
        this.map[type] = subTypeRegisty;
    }
    public get(type: string): SubTypeRegistry | undefined{
        return this.map[type];
    }
}