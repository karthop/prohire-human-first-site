import { describe, expect, test } from "bun:test";
import { crmConcepts, crmTotals, filterCrmRecords } from "../src/content/crmExamples";

describe("CRM concept interactions", () => {
  test("search matches the sample account, not unrelated records", () => {
    const records = filterCrmRecords(crmConcepts.franchise.records, " North territory ", "all");
    expect(records.map(record => record.id)).toEqual(["f1"]);
  });
  test("stage filtering only includes matching records", () => {
    expect(filterCrmRecords(crmConcepts.franchise.records, "", "Qualified").map(record => record.id)).toEqual(["f1", "f5"]);
  });
  test("completed follow-ups reduce the open total without changing pipeline value", () => {
    expect(crmTotals(crmConcepts.franchise.records, ["f1"])).toEqual({accounts:5,value:211000,followUps:4});
  });
  test("a record added to a concept contributes to totals and can be found", () => {
    const records = [...crmConcepts.advisory.records, {id:"new",account:"Review account",contact:"Sample contact",stage:"Introduction",value:5000,next:"Confirm scope"}];
    expect(crmTotals(records, []).value).toBe(91000);
    expect(filterCrmRecords(records,"Review account","all").map(record=>record.id)).toEqual(["new"]);
  });
});