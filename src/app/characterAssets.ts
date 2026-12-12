const sortPngFirst = (entries: [string, string][]) =>
  entries
    .sort(([a], [b]) => {
      const aPng = a.toLowerCase().endsWith(".png") ? 0 : 1;
      const bPng = b.toLowerCase().endsWith(".png") ? 0 : 1;
      return aPng - bPng || a.localeCompare(b, undefined, { numeric: true });
    })
    .map(([, src]) => src);

export const modiImages = sortPngFirst(
  Object.entries(
    import.meta.glob("./../assets/characters/modi/*.{png,jpg,jpeg,webp}", {
      eager: true,
      import: "default",
    }) as Record<string, string>
  )
);

export const rahulImages = sortPngFirst(
  Object.entries(
    import.meta.glob("./../assets/characters/rahul/*.{png,jpg,jpeg,webp}", {
      eager: true,
      import: "default",
    }) as Record<string, string>
  )
);

export const kejriwalImages = sortPngFirst(
  Object.entries(
    import.meta.glob("./../assets/characters/kejrival/*.{png,jpg,jpeg,webp}", {
      eager: true,
      import: "default",
    }) as Record<string, string>
  )
);

export const mamtaImages = sortPngFirst(
  Object.entries(
    import.meta.glob("./../assets/characters/Didi/*.{png,jpg,jpeg,webp}", {
      eager: true,
      import: "default",
    }) as Record<string, string>
  )
);

export const CHARACTER_IMAGE_MAP: Record<string, string[]> = {
  modi: modiImages,
  rahul: rahulImages,
  kejrival: kejriwalImages,
  mamta: mamtaImages,
};
