(function(){
  "use strict";
  function init(){
    document.documentElement.classList.add("js-enabled");

    // Mobile navigation
    var menu=document.querySelector(".menu");
    var links=document.querySelector(".links");
    if(menu && links){
      menu.addEventListener("click",function(){
        var open=links.classList.toggle("open");
        menu.setAttribute("aria-expanded", open ? "true" : "false");
      });
      links.querySelectorAll("a").forEach(function(a){
        a.addEventListener("click",function(){links.classList.remove("open");});
      });
    }

    // Scroll reveal. Falls back gracefully if IntersectionObserver is unavailable.
    var items=document.querySelectorAll(".reveal");
    if("IntersectionObserver" in window){
      var io=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            entry.target.classList.add("show");
            io.unobserve(entry.target);
          }
        });
      },{threshold:.08});
      items.forEach(function(item){io.observe(item);});
    }else{
      items.forEach(function(item){item.classList.add("show");});
    }

    // Homepage hero controls
    var hero=document.querySelector(".home-hero");
    var left=document.querySelector(".hero-arrow.left");
    var right=document.querySelector(".hero-arrow.right");
    if(hero && (left || right)){
      var cyber=hero.querySelector(".hero-cyber");
      var slide=0;
      function render(){
        if(cyber){
          cyber.style.opacity=slide ? ".58" : ".32";
          cyber.style.transition="opacity .5s ease";
        }
        hero.setAttribute("data-slide",String(slide));
      }
      if(left) left.addEventListener("click",function(){slide=(slide+1)%2;render();});
      if(right) right.addEventListener("click",function(){slide=(slide+1)%2;render();});
      render();
    }

    // Contact form
    var form=document.querySelector("#contact-form");
    if(form){
      form.addEventListener("submit",function(e){
        e.preventDefault();
        var data=new FormData(form);
        var subject=encodeURIComponent("Blue Mountain Technologies Website Inquiry");
        var body=encodeURIComponent(
          "Name: "+(data.get("name")||"")+"\n"+
          "Email: "+(data.get("email")||"")+"\n"+
          "Company: "+(data.get("company")||"")+"\n\n"+
          (data.get("message")||"")
        );
        window.location.href="mailto:nate@bluemtntech.com?subject="+subject+"&body="+body;
      });
    }

    // Current year
    document.querySelectorAll("#year").forEach(function(el){el.textContent=new Date().getFullYear();});
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
