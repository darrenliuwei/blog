hexo.extend.filter.register("theme_inject", function (injects) {
  injects.footer.file(
    "default",
    "source/_inject/google_ads.ejs",
    { key: "value" },
    { cache: true },
    -1,
  );
  injects.bodyEnd.file(
    "default",
    "source/_inject/google_ads.ejs",
    { key: "value" },
    { cache: true },
    -1,
  );
  injects.postLeft.file(
    "default",
    "source/_inject/google_ads_side.ejs",
    { key: "value" },
    { cache: true },
    -1,
  );
  injects.postRight.file(
    "default",
    "source/_inject/google_ads_side.ejs",
    { key: "value" },
    { cache: true },
    -1,
  );
});
