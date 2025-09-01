function sendMessage(sender) {
  let input, senderBox, receiverBox, msgClassSender, msgClassReceiver;

  if (sender === "sender") {
    input = document.getElementById("senderInput");
    senderBox = document.getElementById("senderBox");
    receiverBox = document.getElementById("receiverBox");
    msgClassSender = "sender-msg";
    msgClassReceiver = "receiver-msg";
  } else {
    input = document.getElementById("receiverInput");
    senderBox = document.getElementById("receiverBox");
    receiverBox = document.getElementById("senderBox");
    msgClassSender = "sender-msg";
    msgClassReceiver = "receiver-msg";
  }

  const text = input.value.trim();
  if (text === "") return;

  // Message in sender’s own chat
  const senderMsg = document.createElement("div");
  senderMsg.classList.add("message", msgClassSender);
  senderMsg.innerText = text;
  senderBox.appendChild(senderMsg);

  // Message in the other chat window
  const receiverMsg = document.createElement("div");
  receiverMsg.classList.add("message", msgClassReceiver);
  receiverMsg.innerText = text;
  receiverBox.appendChild(receiverMsg);

  input.value = "";

  // Auto scroll both windows
  senderBox.scrollTop = senderBox.scrollHeight;
  receiverBox.scrollTop = receiverBox.scrollHeight;
}
