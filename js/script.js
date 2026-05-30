function layElement(id) {
  return document.getElementById(id);
}

function showSection(sectionId) {
  const tatCaSection = document.querySelectorAll(".page-section");
  for (let i = 0; i < tatCaSection.length; i++) {
    tatCaSection[i].classList.remove("active");
  }
  const target = layElement(sectionId) || document.querySelector(`#${sectionId}`);
  if(target) target.classList.add("active");

  const tatCaMenu = document.querySelectorAll(".sidebar-menu li");
  for (let i = 0; i < tatCaMenu.length; i++) {
    tatCaMenu[i].classList.remove("active");
  }
  const linkMenu = document.querySelector(`.sidebar-menu a[onclick*="${sectionId}"]`);
  if (linkMenu) {
    linkMenu.closest("li").classList.add("active");
  }
}


