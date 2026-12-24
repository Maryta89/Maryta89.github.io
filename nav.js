(function () {
  var html =
    '<nav>' +
      '<div class="container nav-inner">' +
        '<a class="brand" href="index.html" aria-label="Maryam Talebzadeh, home">' +
          '<img class="brand-logo" src="logo.png" alt="Maryam Talebzadeh logo">' +
          '<span class="brand-name">Maryam Talebzadeh</span>' +
        '</a>' +
        '<div class="nav-links">' +
          '<a href="index.html#about">About</a>' +
          '<a href="index.html#skills">Skills</a>' +
          '<a href="projects.html">Projects</a>' +
          '<a href="index.html#education">Education</a>' +
          '<a href="index.html#certificates">Certificates</a>' +
          '<a href="index.html#experience">Experience</a>' +
          '<a href="index.html#contact">Contact</a>' +
        '</div>' +
      '</div>' +
    '</nav>' +
    '<div class="nav-band"></div>';

  var target = document.getElementById('site-header');
  if (target) target.outerHTML = html;
})();
