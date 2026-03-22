const input = document.getElementById("chat-input");
const body = document.getElementById("chat-body");
const chatBox = document.getElementById("chatbox");
const chatToggle = document.getElementById("chat-toggle");

chatToggle.onclick = () => {
  if (chatBox.style.display === "block") {
    chatBox.style.display = "none";
  } else {
    chatBox.style.display = "block";
    input.focus();
  }
};

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter" && input.value.trim() !== "") {
    const userMessage = input.value.trim();

    // User message
    body.innerHTML += `
            <div style="margin-bottom: 12px;">
                <div style="background: #0084ff; color: white; padding: 8px 12px; border-radius: 6px; margin-bottom: 4px; max-width: 80%; margin-left: auto; word-wrap: break-word;">
                    ${userMessage}
                </div>
                <div style="font-size: 11px; color: #999; text-align: right; margin-right: 4px;">Bạn</div>
            </div>
        `;

    input.value = "";
    body.scrollTop = body.scrollHeight;

    // Bot response with delay
    setTimeout(() => {
      body.innerHTML += `
                <div style="margin-bottom: 12px;">
                    <div style="background: #f0f0f0; color: #333; padding: 8px 12px; border-radius: 6px; margin-bottom: 4px; max-width: 80%; word-wrap: break-word;">
                        <i class="fas fa-comments"></i> TravelGo sẽ liên hệ tư vấn cho bạn ngay!
                    </div>
                    <div style="font-size: 11px; color: #999; margin-left: 4px;">Bot - Vừa xong</div>
                </div>
            `;
      body.scrollTop = body.scrollHeight;
    }, 800);
  }
});
