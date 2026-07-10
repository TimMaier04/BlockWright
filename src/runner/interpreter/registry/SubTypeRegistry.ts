// Maps subType to async TypeScript function that encapsulates Playwright logic
export class SubTypeRegistry {
    
    private map: Record<string, Function> = {};

    public register(subType: string, fn: Function) {
        this.map[subType] = fn;
    }
    public get(subType: string): Function | undefined{
        return this.map[subType];
    }
}