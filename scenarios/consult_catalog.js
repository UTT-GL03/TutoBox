const visit = async (page) => {
  // Le catalogue est servi par la page de recherche (requête vide).
  await page.goto('search', {
      waitUntil: 'networkidle',
  });
  await page.waitForTimeout(10000);
  await page.scrollToEnd();
  await page.waitForNetworkIdle();
  await page.waitForTimeout(7000);
};

module.exports = visit;
