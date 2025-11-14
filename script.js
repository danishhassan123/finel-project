 const box = document.getElementById("box");
    const message = document.getElementById("message");
    const send = document.getElementById("send");

    send.onclick = function() {
      sendMessage();
    };

   message.addEventListener("keypress", function(enter){
    if (enter.key === "Enter") {
     sendMessage();
    }
    });


    function sendMessage() {
      let text = message.value;

      if (text.trim() === "") return;
      // means the style i gave in css
      box.innerHTML += "<p>" + text + "</p>"; 

      message.value = "";
       
      // this is for scrolling the text inside container
      box.scrollTop = box.scrollHeight;
    }