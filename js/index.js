const subject = localStorage.getItem("subject");
const title = document.getElementById("subject-title");

//Hiển Tiêu Đề Môn
if (subject === "toan") {
  title.innerText = "📘 AI Giải Toán";
} else if (subject === "ly") {
  title.innerText = "🧪 AI Vật Lý";
} else if (subject === "hoa") {
  title.innerText = "⚗️ AI Hóa Học";
} else if (subject === "sinh") {
  title.innerText = "🧬 AI Sinh Học";
} else if (subject === "su") {
  title.innerText = "📜 AI Lịch Sử";
} else if (subject === "dia") {
  title.innerText = "🌍 AI Địa Lý";
} else if (subject === "anh") {
  title.innerText = "📚 AI Tiếng Anh";
}

//Lấy API Đã Lưu
document.addEventListener("DOMContentLoaded", function () {
  const savedApiKey = localStorage.getItem("geminiApiKey");
  if (savedApiKey) {
    document.getElementById("apiKey").value = savedApiKey;
  }
});

//Lưu API Key
function saveApiKey() {
  const apiKey = document.getElementById("apiKey").value;
  if (!apiKey.trim()) {
    alert("Vui lòng nhập API Key!");
    return;
  }
  localStorage.setItem("geminiApiKey", apiKey);
  alert("Đã lưu API Key thành công!");
}

//Gọi API Gemini
async function askAI() {
  const apiKey = localStorage.getItem("geminiApiKey");
  const question = document.getElementById("question").value;
  const answerDiv = document.getElementById("answer");

  if (!apiKey) {
    answerDiv.innerHTML =
      "<div class='alert alert-warning'><i class='fa-solid fa-exclamation-triangle'></i> Vui lòng nhập và lưu API Key trước!</div>";
    return;
  }
  if (!question.trim()) {
    answerDiv.innerHTML =
      "<div class='alert alert-danger'><i class='fa-solid fa-times-circle'></i> Vui lòng nhập câu hỏi!</div>";
    return;
  }

  answerDiv.innerHTML =
    "<div class='text-center'><i class='fa-solid fa-spinner fa-spin fa-2x'></i><br>Đang xử lý, vui lòng chờ...</div>";

  try {
    let systemPrompt = "";
    if (subject === "toan") {
      systemPrompt =
        "Bạn là một giáo viên Toán tuyệt vời. Hãy giải bài tập một cách ngắn gọn đối với câu hỏi dễ và rõ ràng, chi tiết, từng bước với câu hỏi khó. Dùng tiếng Việt.";
    } else if (subject === "ly") {
      systemPrompt =
        "Bạn là một giáo viên Lý tuyệt vời. Hãy giải bài tập một cách ngắn gọn đối với câu hỏi dễ và rõ ràng, chi tiết, từng bước với câu hỏi khó. Dùng tiếng Việt.";
    } else if (subject === "hoa") {
      systemPrompt =
        "Bạn là một giáo viên Hoá tuyệt vời. Hãy giải bài tập một cách ngắn gọn đối với câu hỏi dễ và rõ ràng, chi tiết, từng bước với câu hỏi khó. Dùng tiếng Việt.";
    } else if (subject === "sinh") {
      systemPrompt =
        "Bạn là một giáo viên Sinh tuyệt vời. Hãy giải bài tập một cách ngắn gọn đối với câu hỏi dễ và rõ ràng, chi tiết, từng bước với câu hỏi khó. Dùng tiếng Việt.";
    } else if (subject === "su") {
      systemPrompt =
        "Bạn là một giáo viên Sử tuyệt vời. Hãy giải bài tập một cách ngắn gọn đối với câu hỏi dễ và rõ ràng, chi tiết, từng bước với câu hỏi khó. Dùng tiếng Việt.";
    } else if (subject === "dia") {
      systemPrompt =
        "Bạn là một giáo viên Địa tuyệt vời. Hãy giải bài tập một cách ngắn gọn đối với câu hỏi dễ và rõ ràng, chi tiết, từng bước với câu hỏi khó. Dùng tiếng Việt.";
    } else if (subject === "anh") {
      systemPrompt =
        "Bạn là một giáo viên Anh tuyệt vời. Hãy giải bài tập một cách ngắn gọn đối với câu hỏi dễ và rõ ràng, chi tiết, từng bước với câu hỏi khó. Dùng tiếng Việt.";
    } else {
      systemPrompt =
        "Bạn là một trợ lý học tập hữu ích. Dùng tiếng Việt để trả lời.";
    }

    const fullPrompt = `${systemPrompt}\n\nCâu hỏi của học sinh: ${question}`;

    //Đổi Sang Mô Hình v1/models/gemini-2.5-flash
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: fullPrompt,
                },
              ],
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      let errorText = "";
      try {
        const errorData = await response.json();
        if (errorData.error && errorData.error.message) {
          errorText = errorData.error.message;
        } else {
          errorText = `HTTP Error: ${response.status}`;
        }
      } catch (e) {
        errorText = `HTTP Error: ${response.status}`;
      }

      if (response.status === 429) {
        throw new Error(
          "Quá nhiều yêu cầu! Vui lòng đợi vài giây rồi thử lại.",
        );
      } else if (response.status === 400) {
        throw new Error("API Key không hợp lệ hoặc yêu cầu sai định dạng!");
      } else {
        throw new Error(`Lỗi: ${errorText}`);
      }
    }

    const data = await response.json();

    if (
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0]
    ) {
      let answerText = data.candidates[0].content.parts[0].text;

      //Chuyển Định Dạng Text Đơn Giản Sang HTML (xuống dòng, in đậm)
      answerText = answerText.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      answerText = answerText.replace(/\n/g, "<br>");

      answerDiv.innerHTML = `
        <h5 class="text-primary"><i class="fa-solid fa-robot"></i> Trả lời:</h5>
        <div class="mt-2">${answerText}</div>
      `;
    } else {
      answerDiv.innerHTML =
        "<div class='alert alert-danger'><i class='fa-solid fa-times-circle'></i> Không nhận được phản hồi từ AI!</div>";
    }
  } catch (error) {
    console.error(error);
    answerDiv.innerHTML = `<div class='alert alert-danger'><i class='fa-solid fa-times-circle'></i> Lỗi: ${error.message}</div>`;
  }
}
