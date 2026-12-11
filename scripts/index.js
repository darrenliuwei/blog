hexo.extend.filter.register("theme_inject", function (injects) {
  injects.footer.file(
    "default",
    "source/_inject/footer.ejs",
    { key: "value" },
    { cache: true },
    -1,
  );
});
