const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");
const tokenUser = "MTAxODE0NTE5NDc5MDYyMTI3NQ.GByygP.57wLqd41YYEkVN67jqm744scy7IHcKwwSEXXg8";
const channelId = "1190237205726236692";
const filePath = "./test.png";
const runs = 5000;
const time = 60 * 60 * 1000; 
let count = 0;
async function vSend() {
  const form = new FormData();

  const payload = {
    content: "Stock Steal A Brainrot!\nBurguro And Fryuro\n- 525M/s (Diamond) - 56$ \n 187.5M/s (Gold) - 42$\n- 187.5M/s (Gold)- 42$\n- 187.5M/s (Gold) - 42$\nNucle Dinossauro- 48.7M/s (Gold) - 12$\n- 45M/s - 10$\n- 45M/s - 10$\nEviledon- 630M/s (Rainbow) - 43$",
    tts: false,
    attachments: [{ id: "0", filename: "test.png" }]
  };
  form.append("payload_json", JSON.stringify(payload));
  form.append("files[0]", fs.createReadStream(filePath), {
    filename: "test.png",
    contentType: "image/png"
  });
  try {
    const res = await axios.post(
      `https://discord.com/api/v10/channels/${channelId}/messages`,
      form,
      {
        headers: {
          ...form.getHeaders(),
          Authorization: tokenUser
        }
      }
    );
    count++;
    console.log(`➼ [${count}/${runs}] Gửi thành công! ID: ${res.data.id}`);
  } catch (err) {
    console.error(`➼ [${count + 1}/${runs}] Lỗi:`, err.response?.data || err.message);
  }

  if (count >= runs) {
    console.log("➼ Đã gửi đủ  lần — script tự dừng.");
    clearInterval(timer);
  }
}
vSend();
const timer = setInterval(vSend, time);