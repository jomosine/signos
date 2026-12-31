'use strict';

var assert = require('assert');
var zodiac = require('./zodiac.js');

// 1. Validate parseBirthDate with ISO and BR formats (no UTC off-by-one shift)
var isoParsed = zodiac.parseBirthDate('1995-03-21');
assert.deepStrictEqual(
  { year: isoParsed.year, month: isoParsed.month, day: isoParsed.day },
  { year: 1995, month: 3, day: 21 }
);

var brParsed = zodiac.parseBirthDate('21/03/1995');
assert.deepStrictEqual(
  { year: brParsed.year, month: brParsed.month, day: brParsed.day },
  { year: 1995, month: 3, day: 21 }
);

var leapParsed = zodiac.parseBirthDate('2024-02-29');
assert.deepStrictEqual(
  { year: leapParsed.year, month: leapParsed.month, day: leapParsed.day },
  { year: 2024, month: 2, day: 29 }
);

// Invalid dates must return null
assert.strictEqual(zodiac.parseBirthDate(''), null);
assert.strictEqual(zodiac.parseBirthDate('   '), null);
assert.strictEqual(zodiac.parseBirthDate('2023-02-29'), null);
assert.strictEqual(zodiac.parseBirthDate('2024-04-31'), null);
assert.strictEqual(zodiac.parseBirthDate('99/99/2000'), null);
assert.strictEqual(zodiac.parseBirthDate('abc'), null);
assert.strictEqual(zodiac.parseBirthDate(null), null);

// 2. Verify all 24 exact sign boundary dates
var boundaryExpectations = [
  [12, 22, 'capricornio'],
  [12, 31, 'capricornio'],
  [1, 1, 'capricornio'],
  [1, 19, 'capricornio'],
  [1, 20, 'aquario'],
  [2, 18, 'aquario'],
  [2, 19, 'peixes'],
  [2, 29, 'peixes'],
  [3, 20, 'peixes'],
  [3, 21, 'aries'],
  [4, 20, 'aries'],
  [4, 21, 'touro'],
  [5, 20, 'touro'],
  [5, 21, 'gemeos'],
  [6, 20, 'gemeos'],
  [6, 21, 'cancer'],
  [7, 22, 'cancer'],
  [7, 23, 'leao'],
  [8, 22, 'leao'],
  [8, 23, 'virgem'],
  [9, 22, 'virgem'],
  [9, 23, 'libra'],
  [10, 22, 'libra'],
  [10, 23, 'escorpiao'],
  [11, 21, 'escorpiao'],
  [11, 22, 'sagitario'],
  [12, 21, 'sagitario']
];

boundaryExpectations.forEach(function (entry) {
  var sign = zodiac.getZodiacSign(entry[0], entry[1]);
  assert.ok(sign, 'Expected a sign for ' + entry[0] + '/' + entry[1]);
  assert.strictEqual(sign.id, entry[2], 'Mismatch on ' + entry[0] + '/' + entry[1]);
});

// 3. Cover every single day of leap year 2024 (366 days) with zero gaps
var dayCursor = new Date(2024, 0, 1);
var coveredDays = 0;
while (dayCursor.getFullYear() === 2024) {
  var m = dayCursor.getMonth() + 1;
  var d = dayCursor.getDate();
  var mm = m < 10 ? '0' + m : String(m);
  var dd = d < 10 ? '0' + d : String(d);
  var parsedDay = zodiac.parseBirthDate('2024-' + mm + '-' + dd);
  assert.ok(parsedDay, 'Expected valid parse for 2024-' + mm + '-' + dd);
  var matchedSign = zodiac.getZodiacSign(parsedDay.month, parsedDay.day);
  assert.ok(matchedSign && matchedSign.name, 'Expected sign for 2024-' + mm + '-' + dd);
  coveredDays += 1;
  dayCursor.setDate(dayCursor.getDate() + 1);
}
assert.strictEqual(coveredDays, 366);

// Out-of-range month/day returns null
assert.strictEqual(zodiac.getZodiacSign(0, 10), null);
assert.strictEqual(zodiac.getZodiacSign(13, 10), null);
assert.strictEqual(zodiac.getZodiacSign(2, 30), null);

// 4. Verify cusp detection
assert.strictEqual(zodiac.isCuspDate(3, 21), true);
assert.strictEqual(zodiac.isCuspDate(3, 20), true);
assert.strictEqual(zodiac.isCuspDate(4, 20), true);
assert.strictEqual(zodiac.isCuspDate(4, 21), true);
assert.strictEqual(zodiac.isCuspDate(12, 22), true);
assert.strictEqual(zodiac.isCuspDate(1, 19), true);
assert.strictEqual(zodiac.isCuspDate(7, 10), false);
assert.strictEqual(zodiac.isCuspDate(2, 30), false);

// 5. Verify getBirthdayInfo (before, on, after birthday, future date, Feb 29)
var refDate = new Date(2026, 11, 7); // 7 de dezembro de 2026

var beforeBday = zodiac.getBirthdayInfo(zodiac.parseBirthDate('2000-12-20'), refDate);
assert.strictEqual(beforeBday.formattedDate, '20 de dezembro de 2000');
assert.strictEqual(beforeBday.age, 25);
assert.strictEqual(beforeBday.isBirthdayToday, false);
assert.strictEqual(beforeBday.daysUntilNextBirthday, 13);

var exactBday = zodiac.getBirthdayInfo(zodiac.parseBirthDate('1990-12-07'), refDate);
assert.strictEqual(exactBday.age, 36);
assert.strictEqual(exactBday.isBirthdayToday, true);
assert.strictEqual(exactBday.daysUntilNextBirthday, 0);

var afterBday = zodiac.getBirthdayInfo(zodiac.parseBirthDate('2000-01-10'), refDate);
assert.strictEqual(afterBday.age, 26);
assert.strictEqual(afterBday.isBirthdayToday, false);
assert.strictEqual(afterBday.daysUntilNextBirthday, 34);

var futureDate = zodiac.getBirthdayInfo(zodiac.parseBirthDate('2030-05-01'), refDate);
assert.strictEqual(futureDate.age, null);
assert.strictEqual(futureDate.isBirthdayToday, false);
assert.ok(futureDate.daysUntilNextBirthday > 0);

var feb29 = zodiac.getBirthdayInfo(zodiac.parseBirthDate('2000-02-29'), new Date(2025, 1, 28));
assert.strictEqual(feb29.age, 25);
assert.strictEqual(feb29.isBirthdayToday, true);
assert.strictEqual(feb29.daysUntilNextBirthday, 0);

var feb29NextYear = zodiac.getBirthdayInfo(zodiac.parseBirthDate('2000-02-29'), new Date(2025, 2, 1));
assert.strictEqual(feb29NextYear.age, 25);
assert.strictEqual(feb29NextYear.isBirthdayToday, false);
assert.strictEqual(feb29NextYear.daysUntilNextBirthday, 364);

// 6. Verify getSignById
assert.strictEqual(zodiac.getSignById('leao').name, 'Leão');
assert.strictEqual(zodiac.getSignById('desconhecido'), null);

// 7. Verify compareSigns
assert.strictEqual(zodiac.compareSigns('aries', 'desconhecido'), null);
assert.strictEqual(zodiac.compareSigns(null, 'leao'), null);

var fireAir = zodiac.compareSigns('aries', 'gemeos');
assert.ok(fireAir);
assert.strictEqual(fireAir.elementRelation, 'Elementos complementares');
assert.strictEqual(fireAir.isDirectAffinity, true);
assert.ok(fireAir.score >= 85 && fireAir.score <= 98);
assert.strictEqual(fireAir.level, 'Alta sintonia');
assert.strictEqual(fireAir.highlights.length, 3);

var sameSign = zodiac.compareSigns('virgem', 'virgem');
assert.ok(sameSign);
assert.strictEqual(sameSign.isSameSign, true);
assert.strictEqual(sameSign.elementRelation, 'Mesmo elemento');

var contrasting = zodiac.compareSigns('aries', 'cancer');
assert.ok(contrasting);
assert.strictEqual(contrasting.elementRelation, 'Elementos contrastantes');
assert.strictEqual(contrasting.isDirectAffinity, false);
assert.ok(contrasting.score >= 50 && contrasting.score < 70);

// 8. Verify constellation geometry on all 12 signs
assert.strictEqual(zodiac.ZODIAC_SIGNS.length, 12);
zodiac.ZODIAC_SIGNS.forEach(function (sign) {
  assert.ok(sign.constellation, 'Missing constellation for ' + sign.id);
  assert.ok(
    Array.isArray(sign.constellation.stars) && sign.constellation.stars.length >= 4,
    'Expected at least 4 stars for ' + sign.id
  );
  sign.constellation.stars.forEach(function (pt) {
    assert.strictEqual(pt.length, 2);
    assert.ok(pt[0] >= 0 && pt[0] <= 180, 'Star x out of bounds for ' + sign.id);
    assert.ok(pt[1] >= 0 && pt[1] <= 110, 'Star y out of bounds for ' + sign.id);
  });
  assert.ok(
    Array.isArray(sign.constellation.starSizes) &&
      sign.constellation.starSizes.length === sign.constellation.stars.length,
    'Expected matching starSizes length for ' + sign.id
  );
  sign.constellation.starSizes.forEach(function (size) {
    assert.ok(typeof size === 'number' && size > 0, 'Invalid star size for ' + sign.id);
  });
  assert.ok(
    Array.isArray(sign.constellation.lines) && sign.constellation.lines.length >= 3,
    'Expected at least 3 constellation lines for ' + sign.id
  );
  sign.constellation.lines.forEach(function (pair) {
    assert.strictEqual(pair.length, 2);
    assert.ok(
      pair[0] >= 0 && pair[0] < sign.constellation.stars.length,
      'Invalid line start index for ' + sign.id
    );
    assert.ok(
      pair[1] >= 0 && pair[1] < sign.constellation.stars.length,
      'Invalid line end index for ' + sign.id
    );
  });
});

console.log('All zodiac tests passed (' + coveredDays + ' leap-year days + boundary/birthday/constellation cases).');
