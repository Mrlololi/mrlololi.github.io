import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };

const all = pages(config, { buildDate: new Date('2026-10-15T12:00:00Z') });
const de = all.find((p) => p.file === 'index.html').html;
const en = all.find((p) => p.file === 'en/index.html').html;
const count = (html, re) => (html.match(re) || []).length;

test('hero: H1, CTAs to contact and to the offers (v9)', () => {
  assert.match(de, /<h1[^>]*>Ich begleite Ihren Launch in der <em class="accent">Technik\.<\/em><\/h1>/);
  assert.match(de, /<a class="btn btn--primary" href="#contact">Kostenloses Erstgespräch, 30 Minuten<\/a>/);
  assert.match(de, /<a class="text-link" href="#services">Preise ansehen<\/a>/);
  assert.match(en, /<h1[^>]*>I take care of the tech for your <em class="accent">launch\.<\/em><\/h1>/);
});

test('process: numbered list of three steps (v9)', () => {
  for (const h of [de, en]) assert.equal(count(h, /<li class="step">/g), 3);
});

test('references: quotes typographic, in German with a translation on the English page; the case site link on its service page', () => {
  const site = all.find((p) => p.file === 'website-one-pager/index.html').html;
  assert.match(site, /<a class="ext[^"]*" href="https:\/\/alexandrafry\.ch"[^>]*target="_blank" rel="noopener">/);
  assert.match(de, /„Sehr gerne bestätige ich/);
  assert.match(de, /übertroffen hat\.“/);
  assert.equal(count(en, /<blockquote lang="de">/g), 2);
  assert.equal(count(en, /<p class="quote__translation">Translation:/g), 2);
});

test('about: the Hallstatt photo 1x/2x (Stage 6g 1a: unchanged, no second photo), two chips, no timeline (v9)', () => {
  assert.match(de, /<source type="image\/avif" srcset="\/assets\/img\/about-340\.avif 340w, \/assets\/img\/about-680\.avif 680w"/);
  assert.match(de, /<img src="\/assets\/img\/about-340\.jpg"[^>]*width="340" height="425"[^>]*loading="lazy"[^>]*alt="Iva Tsatskrialashvili/);
  assert.ok(!de.includes('/portrait-'), 'the CV photo is gone');
  assert.ok(!/about__second|class="path"/.test(de));
  assert.equal(count(de, /<li class="trust">/g), 2);
});

test('faq: six questions on home, the passwords first (v9)', () => {
  for (const h of [de, en]) assert.equal(count(h, /<details class="faq__item" id="faq-\d+">/g), 6);
  assert.match(de, /<div class="faq9">\n<details class="faq__item" id="faq-5">\n<summary>Brauchen Sie meine Passwörter\?<\/summary>/);
});

test('contact: mailto with prefilled subject, LinkedIn and Malt', () => {
  assert.match(de, /href="mailto:hello@mrlololi\.com\?subject=Anfrage%20%C3%BCber%20mrlololi\.com"/);
  // English subject chosen by Iva (15.10.2026): "Inquiry via mrlololi.com"
  assert.match(en, /href="mailto:hello@mrlololi\.com\?subject=Enquiry%20via%20mrlololi\.com"/);
  assert.match(de, new RegExp(`href="${config.linkedin}"`));
  assert.match(de, new RegExp(`href="${config.malt}"`));
});
