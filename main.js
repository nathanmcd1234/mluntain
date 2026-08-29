
document.addEventListener("DOMContentLoaded",()=>{
  const menu=document.querySelector(".menu"), links=document.querySelector(".links");
  if(menu&&links) menu.addEventListener("click",()=>links.classList.toggle("open"));
  document.querySelectorAll(".links a").forEach(a=>a.addEventListener("click",()=>links&&links.classList.remove("open")));
  const items=document.querySelectorAll(".reveal");
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}})
  },{threshold:.08});
  items.forEach(x=>io.observe(x));
  document.querySelectorAll("#year").forEach(x=>x.textContent=new Date().getFullYear());
  const form=document.querySelector("#contact-form");
  if(form) form.addEventListener("submit",e=>{
    e.preventDefault();
    const data=new FormData(form);
    const subject=encodeURIComponent("Blue Mountain Technologies Website Inquiry");
    const body=encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company")||""}\n\n${data.get("message")}`
    );
    window.location.href=`mailto:nate@bluemtntech.com?subject=${subject}&body=${body}`;
  });
});
