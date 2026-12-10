let count = 0;

function fall() {



  count++;

  document.getElementById("years").innerHTML = count * 7;
  document.getElementById("counter").innerHTML = count;

  document.getElementById("counter").innerHTML = count;


  let gum = document.createElement("img");

  gum.src = "https://i.postimg.cc/wTtbd07V/gum.png";
  gum.style.width = "80px";
  gum.style.position = "fixed";
  gum.style.zIndex = "1000";


  let sydney = document.getElementById("Sydney");
  let position = sydney.getBoundingClientRect();


  let mouthX = position.left + position.width * 0.3;
  let mouthY = position.top + position.height * 0.59;


  gum.style.left = (mouthX - 40) + "px";
  gum.style.top = "-100px";

  document.body.appendChild(gum);


  let animation = gum.animate(
    [
      { top: "-100px" },
      { top: (mouthY - 40) + "px" }
    ],
    {
      duration: 2000,
      easing: "ease-in",
      fill: "forwards"
    }
  );

  // Remove gum after animation
  animation.onfinish = function() {
    gum.remove();
  };
}
