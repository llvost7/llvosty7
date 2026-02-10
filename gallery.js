// keeps animation smooth on slow devices
document.querySelectorAll(".card").forEach(c=>{
  c.style.willChange = "transform, opacity";
});