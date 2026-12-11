// A manual batch names every reviewed item explicitly; it never scans the catalog.
export function manualContentSlugs(type, value) {
  if (!['exhibition', 'artwork', 'feature'].includes(type) || typeof value !== 'string') throw new Error('Supply an existing content type and slug.');
  const slugs = value.split(/[,\r\n]+/).map(slug => slug.trim()).filter(Boolean);
  if (!slugs.length || slugs.length > 30 || slugs.some(slug => !/^[a-z0-9][a-z0-9-]*$/.test(slug))) throw new Error('Supply one to thirty valid, explicit content slugs.');
  if (new Set(slugs).size !== slugs.length) throw new Error('Duplicate content slugs in manual delivery.');
  if (slugs.length > 1 && type !== 'exhibition') throw new Error('Manual batches are supported for exhibitions only.');
  return slugs;
}
