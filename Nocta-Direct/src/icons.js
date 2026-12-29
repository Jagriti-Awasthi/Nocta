const paths = {
  bookmark: "M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16L5 21Z",
  search: "M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21",
  sort: "M7 20V4L3 8M7 4L11 8M17 4V20L13 16M17 20L21 16",
  filter: "M3 7H10M14 7H21M10 4V10M3 17H14M18 17H21M14 14V20",
  left: "M15 5L8 12L15 19",
  right: "M9 5L16 12L9 19",
  info: "M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 11V16M12 7.5V8",
  close: "M5 5L19 19M5 19L19 5",
  spark: "M10 3Q10 12 2 13Q10 13 10 22Q11 13 19 13Q11 12 10 3M19 2V8M16 5H22",
};
function icon(k, fill = false) {
  return (
    '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" fill="' +
    (fill ? "currentColor" : "none") +
    '"><path d="' +
    paths[k] +
    '"/></svg>'
  );
}
