const measure = ((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`duration API Takes to Response  :  ${duration} ms`);
  });

  next();
});

module.exports = {measure};