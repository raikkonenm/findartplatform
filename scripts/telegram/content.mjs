import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import ts from 'typescript';
import { selectExhibitionExcerpt, sentenceSpans } from './exhibition-excerpt.mjs';

export const SITE = 'https://www.findartplatform.com';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// The existing data uses extensionless TypeScript imports. Load only trusted
// repository data, using the project's installed compiler, without rewriting it.
export function loadCatalog(root) {
  const cache = new Map();
  const dataRoot = path.join(root, 'src', 'data');
  function load(file) {
    file = path.resolve(file);
    if (!file.startsWith(dataRoot + path.sep)) throw new Error('Data import outside src/data');
    if (cache.has(file)) return cache.get(file).exports;
    const dataModule = { exports: {} };
    cache.set(file, dataModule);
    const code = ts.transpileModule(readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
    const native = createRequire(file);
    new Function('require', 'module', 'exports', code)(name => name.startsWith('.') ? load(path.resolve(path.dirname(file), name + (path.extname(name) ? '' : '.ts'))) : native(name), dataModule, dataModule.exports);
    return dataModule.exports;
  }
  const exhibitions = load(path.join(dataRoot, 'exhibitions.ts')).exhibitions;
  const features = load(path.join(dataRoot, 'editorial.ts')).editorialArtists;
  const artworksFile = path.join(dataRoot, 'artworks.ts');
  const artworks = existsSync(artworksFile) ? load(artworksFile).artworks : [];
  const records = [
    ...exhibitions.map(item => ({ ...item, type: 'exhibition', publicUrl: `${SITE}/exhibitions/${item.slug}` })),
    ...features.map(item => ({ ...item, type: 'feature', title: item.artistName, artists: [item.artistName], description: item.body, coverImage: item.coverImage.src, publicUrl: `${SITE}/features/${item.slug}` })),
    ...artworks.map(item => ({ ...item, type: 'artwork', publicUrl: item.social.publicUrl })),
  ];
  const ids = records.map(item => `${item.type}:${item.slug}`);
  if (new Set(ids).size !== ids.length) throw new Error('Duplicate content type/slug in catalog');
  return records;
}

const CYRILLIC = Object.fromEntries([...('абвгдеёжзийклмнопрстуфхцчшщъыьэюяіїєґ')].map((letter, index) => [letter, ['a','b','v','g','d','e','yo','zh','z','i','y','k','l','m','n','o','p','r','s','t','u','f','kh','ts','ch','sh','shch','','y','','e','yu','ya','i','yi','ye','g'][index]]));
export function nameHashtag(name) {
  const latin = [...name].map(letter => {
    const mapped = CYRILLIC[letter.toLowerCase()];
    return mapped === undefined ? letter : letter === letter.toUpperCase() ? mapped.charAt(0).toUpperCase() + mapped.slice(1) : mapped;
  }).join('').replace(/[ŁłØøÆæß]/g, letter => ({ Ł:'L', ł:'l', Ø:'O', ø:'o', Æ:'Ae', æ:'ae', ß:'ss' })[letter]).normalize('NFKD').replace(/\p{M}/gu, '');
  if (/[^\x00-\x7F]/.test(latin)) throw new Error(`A documented Latin spelling is required for ${name}`);
  const result = latin.replace(/[^a-z0-9]/gi, '');
  if (!result) throw new Error('A real credit name is required');
  return '#' + result;
}

export function creditName(person, warnings = []) {
  if (!person?.name || /^[@#]/.test(person.name) || /[\r\n]/.test(person.name)) throw new Error('Credit requires a real single-line full name; an unverified handle is insufficient');
  const handle = person.instagram;
  if (handle?.verified === true) {
    if (!/^@[a-zA-Z0-9._]{1,30}$/.test(handle.handle)) throw new Error('Invalid verified Instagram handle');
    return handle.handle;
  }
  warnings.push(`No verified Instagram handle for ${person.name}; using a name hashtag.`);
  return nameHashtag(person.latinName || person.name);
}

export function parseDate(text) {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  const english = /^(\d{1,2}) ([A-Za-z]+) (\d{4})$/.exec(text || '');
  const year = Number(iso?.[1] || english?.[3]);
  const month = iso ? Number(iso[2]) : MONTHS.findIndex(value => value.toLowerCase() === english?.[2]?.toLowerCase()) + 1;
  const day = Number(iso?.[3] || english?.[1]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (!year || month < 1 || month > 12 || date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) throw new Error(`Invalid exhibition date: ${text || '(missing)'}`);
  return { year, month, day, value: date.getTime() };
}

export function dateRange(start, end) {
  const a = parseDate(start), b = parseDate(end);
  if (b.value < a.value) throw new Error('Exhibition end precedes start');
  const label = value => `${value.day} ${MONTHS[value.month - 1]}`;
  if (a.value === b.value) return `${label(a)} ${a.year}`;
  return `${label(a)}${a.year !== b.year ? ` ${a.year}` : ''} - ${label(b)} ${b.year}`;
}

export function contentCaption(item) {
  const errors = [], warnings = [];
  const social = item.social || {};
  const overview = social.captionFormat === 'editorial-overview';
  if (social.captionFormat && !['curatorial-quotation', 'editorial-overview'].includes(social.captionFormat)) errors.push('Unknown caption format.');
  if (social.status !== 'published') errors.push('Content is not explicitly marked published.');
  if (!Number.isInteger(social.revision) || social.revision < 1) errors.push('A positive publication revision is required.');
  if (!item.slug || !/^[a-z0-9][a-z0-9-]*$/.test(item.slug)) errors.push('Invalid unique slug.');
  if (!item.title?.trim() || /[\r\n]/.test(item.title)) errors.push('A single-line full title is required.');
  const people = social.artists || (item.artists || []).map(person => typeof person === 'string' ? { name: person } : person);
  const names = people.map(person => person.name).filter(Boolean);
  let headline = item.title?.trim() || '';
  if (item.type === 'exhibition' && names.length >= 4) { if (!/\(group exhibition\)$/i.test(headline)) headline += ' (GROUP EXHIBITION)'; }
  else if (names.length) {
    const joined = names.length < 3 ? names.join(' and ') : names.slice(0, -1).join(', ') + ' and ' + names.at(-1);
    if (!(item.type === 'feature' && headline.toLowerCase() === joined.toLowerCase()) && !headline.toLowerCase().endsWith(` by ${joined.toLowerCase()}`)) headline += ` by ${joined}`;
  }
  const description = (item.description || '').replace(/\r\n/g, '\n');
  const documentedSource = social.quotationSource;
  let source = description;
  if (documentedSource) {
    if (!documentedSource.verified || !documentedSource.text?.trim() || !documentedSource.language) errors.push('Quotation source must contain editor-verified original text and its language.');
    else source = documentedSource.text.replace(/\r\n/g, '\n');
  }
  let excerpt = '', quotationSource = '', preferredExcerpt = '';
  if (overview) {
    if (item.type !== 'exhibition' || item.descriptionKind !== 'overview') errors.push('Editorial overview captions require an exhibition with a labelled website overview.');
    if (social.language !== 'en') errors.push('Editorial overview must be reviewed English text.');
    if (documentedSource || social.translatedExcerpt) errors.push('Editorial overview cannot be mixed with curatorial quotation metadata.');
    excerpt = (social.excerpt || description).trim();
    if (!excerpt || !description.includes(excerpt)) errors.push('Editorial overview must match the actual website overview.');
    warnings.push('Caption is an editorial exhibition overview, not a verbatim curatorial quotation.');
  } else if (social.translatedExcerpt) {
    const translation = social.translatedExcerpt;
    if (!translation.verified || translation.language !== 'en' || !translation.sourceText || !source.includes(translation.sourceText)) errors.push('Translation must be editor-verified and reference the actual source description.');
    else {
      excerpt = translation.text;
      quotationSource = translation.text;
      if (item.type === 'exhibition' && sentenceSpans(source).length >= 5 && sentenceSpans(translation.text).length < 5) errors.push('The verified English translation is too short; supply a connected translation of 5–10 original sentences.');
    }
  } else if ((documentedSource?.language || social.language) === 'en') {
    if (item.type === 'exhibition') {
      if (item.descriptionKind === 'overview' && !documentedSource) errors.push('The website description is an editorial overview, not the original curatorial text. Supply social.quotationSource with verified original English text for a 5–10-sentence quotation.');
      else { quotationSource = source; preferredExcerpt = social.excerpt || ''; }
    } else {
      excerpt = social.excerpt || description.split(/\n\s*\n/)[0]?.match(/[^.!?]+[.!?](?:["”’]|$|\s)/g)?.slice(0, 2).join('').trim() || '';
      if (excerpt && !description.includes(excerpt)) errors.push('Selected quotation is not verbatim source text.');
    }
  } else if (description) errors.push('An English source or verified English translation is required; no automatic invented quotation.');
  const sentences = (excerpt.match(/[.!?](?=\s|$|["”])/g) || []).length;
  if (item.type !== 'exhibition' && excerpt && (sentences > 3 || /\n\s*\n/.test(excerpt))) errors.push('Feature and artwork excerpts must contain one to three sentences.');
  const roles = new Map();
  if (people.length) roles.set('Artist(s)', people);
  if (item.curator) roles.set('Curator', [{ name: item.curator }]);
  if (item.photographer) roles.set('Photo', [{ name: item.photographer }]);
  for (const credit of social.credits || []) {
    if (!/^[\p{L} ()/&'-]+$/u.test(credit.role)) errors.push('Invalid documented credit role.');
    else roles.set(credit.role, credit.people);
  }
  const photoCourtesy = social.photoCreditMode === 'courtesy';
  if (photoCourtesy && roles.has('Photo')) errors.push('Courtesy mode cannot replace a documented photographer.');
  if (photoCourtesy) warnings.push('Photographer is not named in the source; the caption credits image courtesy only.');
  for (const role of new Set(['Artist(s)', ...(item.type === 'exhibition' ? [photoCourtesy ? 'Courtesy' : 'Photo'] : []), ...(social.requiredCredits || [])])) {
    if (!roles.get(role)?.length) errors.push(`Missing required credit: ${role}`);
  }
  if (item.type === 'exhibition' && !roles.has('Curator')) warnings.push('Curator is not documented; omitted.');
  const creditLines = [];
  for (const [role, participants] of roles) {
    if (!participants?.length) continue;
    try { creditLines.push(`${role}: ${participants.map(person => creditName(person, warnings)).join(', ')}`); }
    catch (error) { errors.push(error.message); }
  }
  const tail = [];
  if (item.type === 'exhibition') tail.push('~ Full exhibition documentation is available on findartplatform.com');
  if (creditLines.length) tail.push(creditLines.join('\n'));
  if (item.type === 'exhibition') {
    try {
      const gallery = social.gallery?.instagram?.verified ? creditName(social.gallery) : social.gallery?.name || item.gallery || item.venue;
      if (!gallery || !item.city || !item.country) throw new Error('Gallery, city and country are required for an exhibition.');
      if ([gallery, item.city, item.country].some(value => /[\r\n]/.test(value))) throw new Error('Gallery and location fields must each be single-line.');
      if (!social.gallery?.instagram?.verified) warnings.push('No verified gallery Instagram handle; using its documented name.');
      tail.push(`${gallery}, ${item.city}, ${item.country}, ${dateRange(item.startDate, item.endDate)}`);
    } catch (error) { errors.push(error.message); }
  }
  const url = social.publicUrl || item.publicUrl;
  try { const parsed = new URL(url); if (parsed.origin !== SITE || !parsed.pathname.startsWith('/')) throw new Error(); }
  catch { errors.push('An actual HTTPS FindArt public URL is required.'); }
  const captionFor = text => [headline.toUpperCase(), ...(text ? [overview ? `Exhibition overview:\n${text.trim()}` : `“${text.trim()}”`] : []), ...tail].join('\n\n');
  let excerptSentences = sentenceSpans(excerpt).length;
  if (item.type === 'exhibition' && quotationSource) {
    const selection = selectExhibitionExcerpt({ source: quotationSource, preferred: preferredExcerpt, maxCharacters: 2200 - captionFor('').length - 4 });
    excerpt = selection.excerpt;
    excerptSentences = selection.sentences;
    errors.push(...selection.errors); warnings.push(...selection.warnings);
  }
  if (!overview && !excerpt && item.type === 'exhibition' && !errors.some(error => /quotation|translation/i.test(error))) errors.push('An actual exhibition quotation source is required.');
  const caption = captionFor(excerpt);
  if (/\p{Extended_Pictographic}/u.test(caption)) errors.push('Caption contains an emoji; editorial review is required.');
  if (caption.length > 2200) errors.push(`Caption is ${caption.length} UTF-16 units; exceeds 2,200. Review required; credits were not cut.`);
  return { caption, excerptSentences, warnings: [...new Set(warnings)], errors: [...new Set(errors)], publicUrl: url };
}
