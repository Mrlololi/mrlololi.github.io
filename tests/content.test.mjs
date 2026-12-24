import { test } from 'node:test';
import assert from 'node:assert/strict';
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

// © ® ™ are Extended_Pictographic in Unicode but are not emoji here.
const EMOJI = /(?![©®™])\p{Extended_Pictographic}/u;

for (const [name, t] of [['de', de], ['en', en]]) {
  test(`${name}: no en dash, em dash or emoji anywhere`, () => {
    const all = JSON.stringify(t);
    assert.ok(!all.includes('–'), 'en dash found');
    assert.ok(!all.includes('—'), 'em dash found');
    assert.ok(!EMOJI.test(all), 'emoji found');
  });

  test(`${name}: run log has six steps with the stated seconds`, () => {
    assert.deepEqual(t.run.steps.map((s) => s.seconds), [0.2, 0.6, 0.9, 1.4, 1.9, 2.3]);
  });

  test(`${name}: section item counts match CONTENT.md`, () => {
    assert.equal(t.problems.items.length, 3);
    assert.equal(t.pricing.groups.length, 3);
    assert.deepEqual(t.pricing.groups.map((g) => g.items.length), [4, 2, 2]); // v10.1: launch (with «Kleine Reparatur»), on site, the rest
    // v10.3 (25.12.2026): four points per card, three steps, seven questions, three facts, three lines «So arbeite ich»; no tiles.
    const e = t.v9.entries;
    assert.deepEqual([e.launch.does, e.check.does, e.quick.does, t.v9.process.steps, t.v9.faq, t.v9.about.facts, t.v9.about.work, t.v9.contact.after].map((x) => x.length), [4, 4, 4, 3, 7, 3, 3, 3]);
    assert.equal(t.v9.tryIt, undefined);
    assert.equal(t.v10.line.stops.length, 6);
    assert.equal(t.about.path.length, 4);
    assert.equal(t.hero.flow.nodes.length, 4);
    assert.equal(t.about.paragraphs.length, 2); // Stage 6: two short paragraphs
    assert.equal(t.calc.inputs.length, 4);
    assert.deepEqual(t.calc.inputs.map((i) => i.value), [120, 6, 60, 25]);
  });

  test(`${name}: offers Iva does not make (yet) are gone (16.10.2026)`, () => {
    const all = JSON.stringify(t);
    for (const gone of [/Zapier-(Rechnung|Kosten)|Zapier (bill|costs)/, /Retainer|retainer/, /Standby|standby/, /Express|plus 50/, /60 €|€60/, /hunderten|hundreds/, /aufwärmen|warm up/]) {
      assert.ok(!gone.test(all), `still on the site: ${gone}`);
    }
  });

  test(`${name}: run log in plain words, ActiveCampaign the only tool`, () => {
    const log = t.run.steps.map((s) => s.text).join(' ');
    assert.ok(!/SPF|DKIM|DMARC|Leadpages|Stripe|Quaderno|Zapier/.test(log), log);
    assert.ok(log.includes('ActiveCampaign'));
  });

  test(`${name}: exactly one pricing item carries the calculator`, () => {
    const withCalc = t.pricing.groups.flatMap((g) => g.items).filter((i) => i.calc);
    assert.equal(withCalc.length, 1);
  });

  test(`${name}: full address with flat number (Iva, 15.10.2026, second answer)`, () => {
    const all = JSON.stringify(t);
    assert.ok(all.includes('Herbersteinstraße 4/4181'));
    assert.ok(!/Herbersteinstraße 4(?!\/4181)/.test(all), 'address without /4181 found');
  });
}

test('de: hero copy is verbatim', () => {
  assert.equal(de.hero.h1, 'Die Technik hinter Ihrem *Kurs-Launch.*'); // Stage 6 brief
  assert.equal(de.contact.h2, 'Erzählen Sie mir, was *ansteht.*');
  assert.equal(de.lang, 'de');
  assert.equal(de.locale, 'de-AT');
});

test('en: hero copy is verbatim', () => {
  assert.equal(en.hero.h1, 'The tech behind your *course launch.*'); // Stage 6
  assert.equal(en.contact.h2, "Tell me what's *coming up.*");
  assert.equal(en.lang, 'en');
  assert.equal(en.locale, 'en-GB');
});

test('en: German quotes keep the original plus a translation', () => {
  assert.equal(en.refs.case1.heroQuote.lang, 'de');
  assert.ok(en.refs.case1.heroQuote.translation.startsWith('I am happy to confirm'));
  assert.equal(en.refs.case1.quote.lang, 'de');
  assert.ok(en.refs.case1.quote.translation.startsWith('Should I need support'));
  assert.equal(en.refs.case3.quote.lang, 'de');
  assert.ok(en.refs.case3.quote.translation.startsWith('[…] we consider'));
  assert.equal(en.refs.quote4.lang, 'en');
});

test('prices as decided by Iva (23.12.2026): «ab» at every amount, Quick-Fix and the small repair without one', () => {
  const prices = (t) => t.pricing.groups.flatMap((g) => g.items.map((i) => [i.id, i.price]));
  assert.deepEqual(prices(de), [['launch', 'ab 2.000 €'], ['check', 'ab 490 €'], ['quick', 'Den Preis nenne ich Ihnen, bevor ich anfange.'], ['klein', 'Den Preis nenne ich Ihnen, bevor ich anfange.'], ['kurse', 'ab 990 €'], ['website', 'ab 990 €'], ['ki', 'Preis nach kurzem Gespräch'], ['support', 'Auf Anfrage']]);
  assert.deepEqual(prices(en), [['launch', 'from €2,000'], ['check', 'from €490'], ['quick', 'I tell you the price before I start.'], ['klein', 'I tell you the price before I start.'], ['kurse', 'from €990'], ['website', 'from €990'], ['ki', 'Price after a short call'], ['support', 'On request']]);
  // What an «ab» price covers stands right under it (OGH 4 Ob 163/08m, v101/pravo.md).
  for (const t of [de, en]) for (const it of t.pricing.groups.flatMap((g) => g.items)) assert.equal(/\d/.test(it.price), Boolean(it.priceSub), it.id);
  assert.equal(de.pricing.hourly, 'Begleitung nach dem Projekt auf Anfrage.');
});
