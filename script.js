(() => {
  const releaseUrl = window.ROVIN_CONFIG?.releaseUrl?.trim();
  const links = document.querySelectorAll("[data-release-link]");
  const status = document.querySelector("[data-release-status]");

  if (!releaseUrl) {
    return;
  }

  links.forEach((link) => {
    link.href = releaseUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
  });

  if (status) {
    status.textContent = "The extension opens from the latest GitHub release.";
  }
})();
