import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };

const all = pages(config, { buildDate: new Date('2026-10-15T12:00:00Z') });
const de = all.find((p) => p.file === 'index.html').html;
const en = all.find((p) => p.file === 'en/index.html').html;
const count = (html, re) => (html.match(re) || []).length;

test('hero: H1, CTAs to contact and to the offers (v9)', () => {
  assert.match(de, /<h1[^>]*>Sie geben Kurse\. <br>Ich mache die <em class="accent">Technik\.<\/em><\/h1>/);
  assert.match(de, /<a class="btn btn--primary" href="#contact">Kostenloses Erstgespräch, 30 Minuten<\/a>/);
  assert.match(de, /<a class="text-link" href="#services">Preise ansehen<\/a>/);
  assert.match(en, /<h1[^>]*>You run courses\. <br>I take care of the <em class="accent">tech\.<\/em><\/h1>/);
});

test('process: numbered list of three steps (v9)', () => {
  for (const h of [de, en]) assert.equal(count(h, /<li class="step">/g), 3);
});

test('references: quotes typographic, on the English page in English and marked as translated (v9.2); the case site link on its service page', () => {
  const site = all.find((p) => p.file === 'website-one-pager/index.html').html;
  assert.match(site, /<a class="ext[^"]*" href="https:\/\/alexandrafry\.ch"[^>]*target="_blank" rel="noopener">/);
  assert.match(de, /„Iva hat unsere Landing Pages/);
  assert.match(de, /Prozent gestiegen\.“/);
  assert.equal(count(en, /<blockquote lang="de">/g), 0);
  assert.equal(count(en, /\(translated from German\)/g), 2);
});

test('about: the Hallstatt photo 1x/2x (Stage 6g 1a: no second photo; phones get a closer crop), four plain labels, no timeline (v9)', () => {
  assert.match(de, /<source type="image\/avif" srcset="\/assets\/img\/about-340\.avif 340w, \/assets\/img\/about-680\.avif 680w"/);
  assert.match(de, /<img src="\/assets\/img\/about-340\.jpg"[^>]*width="340" height="425"[^>]*loading="lazy"[^>]*alt="Iva Tsatskrialashvili/);
  assert.ok(!de.includes('/portrait-'), 'the CV photo is gone');
  assert.ok(!/about__second|class="path"/.test(de));
  assert.match(de, /<source media="\(max-width: 799\.98px\)" type="image\/avif" srcset="\/assets\/img\/about-m-400\.avif 400w, \/assets\/img\/about-m-640\.avif 640w"/);
  assert.equal((de.match(/<ul class="rely"[\s\S]*?<\/ul>/)[0].match(/<li><svg class="i i--24"/g) || []).length, 4);
  assert.equal(count(de, /Graz · Österreich/g), 1);
  assert.ok(!/DE &amp; EN|class="trust"/.test(de));
});

test('faq: six questions on home, the passwords first and open (v9)', () => {
  for (const h of [de, en]) assert.equal(count(h, /<details class="faq__item" id="faq-\d+"( open)?>/g), 6);
  assert.match(de, /<div class="faqs faq9">\n<div class="faqs__card">\n<details class="faq__item" id="faq-5" open>\n<summary>Brauchen Sie meine Passwörter\?<\/summary>/);
});

test('contact: mailto with prefilled subject, LinkedIn and Malt', () => {
  assert.match(de, /href="mailto:hello@mrlololi\.com\?subject=Anfrage%20%C3%BCber%20mrlololi\.com"/);
  // English subject chosen by Iva (15.10.2026): "Inquiry via mrlololi.com"
  assert.match(en, /href="mailto:hello@mrlololi\.com\?subject=Enquiry%20via%20mrlololi\.com"/);
  assert.match(de, new RegExp(`href="${config.linkedin}"`));
  assert.match(de, new RegExp(`href="${config.malt}"`));
});
