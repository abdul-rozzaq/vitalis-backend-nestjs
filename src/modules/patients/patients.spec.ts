import assert from "node:assert/strict";
import { test } from "node:test";
import { PATIENT_PHONE_REGEX } from "./patients.dto";
import { normalizeLocation } from "./patients.service";

test("telefon: o'zbek va chet el raqamlari qabul qilinadi", () => {
  for (const phone of ["+998901234567", "+77011234567", "+992901234567", "+4915112345678", "+123456789012345"]) {
    assert.match(phone, PATIENT_PHONE_REGEX);
  }
});

test("telefon: noto'g'ri raqamlar rad etiladi", () => {
  for (const phone of ["", "+", "+998", "+99890123456", "+9989012345678", "77011234567", "+0123456789", "+1234567890123456"]) {
    assert.doesNotMatch(phone, PATIENT_PHONE_REGEX);
  }
});

test("hudud: davlat tanlansa tuman tozalanadi va aksincha", () => {
  assert.deepEqual(normalizeLocation({ country: "Qozog'iston", city: "Olmaota", districtId: "d1" }), {
    country: "Qozog'iston", city: "Olmaota", districtId: null,
  });
  assert.deepEqual(normalizeLocation({ districtId: "d1" }), { districtId: "d1", country: null, city: null });
  assert.deepEqual(normalizeLocation({ country: null, city: "Olmaota" }), { country: null, city: null });
});

test("hudud yuborilmasa o'zgarmaydi", () => {
  assert.deepEqual(normalizeLocation({ first_name: "Ali" }), { first_name: "Ali" });
});
