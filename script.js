(function () {
    "use strict";

    // Footer year
    document.getElementById("year").textContent = new Date().getFullYear();

    // Mobile nav toggle
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    // Back-to-top button
    var toTop = document.getElementById("toTop");
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("visible", window.scrollY > 480);
    });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  })();

   /* ==========================
   Gallery Image Viewer
   ========================== */

   const modal = document.getElementById("imageModal");
   const modalImg = document.getElementById("modalImage");
   const downloadBtn = document.getElementById("downloadBtn");
   const cancelBtn = document.getElementById("cancelBtn");
   const closeBtn = document.querySelector(".close-btn");

   document.querySelectorAll(".gallery-card img").forEach(function(img){

    img.addEventListener("click",function(){

        modal.classList.add("show");

        modalImg.src = this.src;
        modalImg.alt = this.alt;

        downloadBtn.href = this.src;
        downloadBtn.download = this.alt + ".jpg";

    });

});

    function closeModal(){
       modal.classList.remove("show");
    }

    closeBtn.addEventListener("click",closeModal);

    cancelBtn.addEventListener("click",closeModal);

    modal.addEventListener("click",function(e){

    if(e.target===modal){
        closeModal();
    }

   });

   document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){
        closeModal();
    }
 
   });
