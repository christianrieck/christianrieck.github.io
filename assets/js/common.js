$(document).ready(function () {
  // add toggle functionality to abstract and bibtex buttons
  $("a.abstract").click(function () {
    $(this).parent().parent().find(".abstract.hidden").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden.open").toggleClass("open");
  });
  $("a.bibtex").click(function () {
    $(this).parent().parent().find(".abstract.hidden.open").toggleClass("open");
    $(this).parent().parent().find(".bibtex.hidden").toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // Publication abstracts and permalinks
  function showAbstract(paper) {
    document.querySelectorAll(".paper-abstract").forEach((abstract) => {
      abstract.hidden = !paper?.contains(abstract);

      const title = abstract.closest(".col-sm").querySelector(".title a");
      title.setAttribute("aria-expanded", String(!abstract.hidden));

      const action = abstract.hidden ? "Show" : "Hide";

      title.setAttribute(
        "title",
        title.pathname === window.location.pathname
          ? `${action} abstract · Right-click to copy permalink`
          : `${action} abstract`
      );
    });
  }

  function openLinkedAbstract() {
    const paper = document.querySelector("ol.bibliography .col-sm:target");
    showAbstract(paper);
  }

  openLinkedAbstract();
  window.addEventListener("hashchange", openLinkedAbstract);

  $(".publications .title a").on("click", function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (this.pathname === window.location.pathname && this.hash !== window.location.hash) return;

    const paper = this.closest(".col-sm");
    const abstract = paper.querySelector(".paper-abstract");

    if (abstract) {
      event.preventDefault();
      showAbstract(abstract.hidden ? paper : null);
    }
  });

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
      offset: 100,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
