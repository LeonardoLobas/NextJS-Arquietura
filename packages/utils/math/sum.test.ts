import { sum } from "./sum";

describe("sum()", () => {
    it("when receives 1 and 2, returns 3", () => {
        expect(sum(1, 2)).toBe(3);
    });
});
