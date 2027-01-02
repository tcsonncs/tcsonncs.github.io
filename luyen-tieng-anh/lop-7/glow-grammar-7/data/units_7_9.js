/* Dữ liệu ngữ pháp & 4 kỹ năng: SGK Tiếng Anh 7 Global Success — Unit 7 đến Unit 9 (HK II) */
window.GG_UNITS_7_9 = [
  {
    id: "u7",
    code: "Unit 7",
    title: "Traffic",
    viTitle: "Giao thông",
    accent: "#3D85A8",
    lessons: [
      {
        id: "u7_l1",
        title: "It indicating distance (Khoảng cách)",
        tag: "Unit 7 · Bài 1",
        estMin: 10,
        rule: {
          title: "Dùng chủ ngữ giả 'It' chỉ khoảng cách",
          formula: [
            "It is (about) + khoảng cách + from A to B.",
            "Hỏi: How far is it from A to B?"
          ],
          note: "Câu trả lời luôn bắt đầu bằng 'It is' (hoặc viết tắt 'It's') kể cả khi trong tiếng Việt ta nói 'Từ nhà đến trường là 2 km'.",
          vnTrap: "Quên chủ ngữ giả 'It' (sai: From my house to school is 2 km → đúng: It is 2 km from my house to school).",
          examples: [
            { en: "It is about 2 kilometres from my house to school.", vi: "Từ nhà mình đến trường khoảng 2 cây số." },
            { en: "How far is it from here to the bus stop?", vi: "Từ đây đến trạm xe buýt bao xa?" }
          ]
        },
        grammar: [
          {
            id: "u7l1_g1", type: "mcq",
            prompt: "_____ is about 500 metres from my house to the library.",
            options: ["There", "It", "This", "That"],
            answer: 1,
            explain: "Chỉ khoảng cách luôn dùng chủ ngữ giả 'It'."
          },
          {
            id: "u7l1_g2", type: "mcq",
            prompt: "How _____ is it from your home to the park?",
            options: ["long", "far", "much", "often"],
            answer: 1,
            explain: "Hỏi khoảng cách dùng 'How far is it...?'."
          },
          {
            id: "u7l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "{e0:There is} about {e1:3 km} {e2:from} the station {e3:to the hotel}.",
            wrongKey: "e0",
            fix: "It is",
            explain: "Nói khoảng cách phải dùng 'It is', không dùng 'There is'."
          },
          {
            id: "u7l1_g4", type: "order",
            prompt: "Xếp câu hỏi khoảng cách đúng:",
            words: ["is", "far", "it", "school?", "to", "your", "How"],
            solution: ["How", "far", "is", "it", "to", "your", "school?"],
            vi: "Đến trường của bạn bao xa?"
          }
        ],
        listening: [
          {
            id: "u7l1_li1",
            audio: "It's only about ten minutes on foot from my house to the bookstore.",
            question: "Câu vừa nghe bắt đầu bằng chủ ngữ giả nào?",
            options: ["It's (It is)", "There's", "That's"],
            answer: 0,
            explain: "'It's only about ten minutes...' chỉ khoảng cách/thời gian di chuyển."
          }
        ],
        speaking: [
          { en: "It is about one kilometre from my house to school.", vi: "Từ nhà mình đến trường khoảng một cây số." },
          { en: "How far is it from here to the nearest café?", vi: "Từ đây tới quán cà phê gần nhất bao xa?" }
        ],
        reading: {
          title: "My Way to School",
          html: "<mark class='g-hi'>It is</mark> about two kilometres <mark class='g-hi'>from</mark> my house <mark class='g-hi'>to</mark> my school. Every morning, I ride my bike safely along the quiet lane.",
          vi: "Từ nhà đến trường khoảng 2 cây số. Sáng nào mình cũng đạp xe an toàn dọc con đường nhỏ yên tĩnh.",
          question: "How far is it from the writer's house to school?",
          options: ["About two kilometres", "About ten kilometres", "About 200 metres"],
          answer: 0,
          explain: "Bài đọc ghi rõ: 'about two kilometres'."
        },
        writing: {
          prompt: "Viết 1 câu dùng 'It is about ... from ... to ...' kể khoảng cách từ nhà em tới trường hoặc một nơi quen thuộc.",
          minWords: 6,
          sample: "It is about two kilometres from my house to my school."
        }
      },
      {
        id: "u7_l2",
        title: "Should / Shouldn't & Luật giao thông",
        tag: "Unit 7 · Bài 2",
        estMin: 10,
        rule: {
          title: "Lời khuyên an toàn giao thông với Should / Shouldn't",
          formula: [
            "You should + V (obey traffic rules, wear a helmet)",
            "You shouldn't + V (cross on a red light, ride too fast)"
          ],
          note: "Ôn mở rộng: Kết hợp 'should/shouldn't' với các cụm từ giao thông hay ra thi trong Unit 7.",
          vnTrap: "Dùng 'mustn't' quá nặng khi đề chỉ hỏi lời khuyên lịch sự — chọn 'should/shouldn't' + V nguyên mẫu.",
          examples: [
            { en: "You should always wear a helmet on a motorbike.", vi: "Bạn luôn nên đội mũ bảo hiểm khi đi xe máy." },
            { en: "You shouldn't use your phone while cycling.", vi: "Bạn không nên dùng điện thoại khi đang đạp xe." }
          ]
        },
        grammar: [
          {
            id: "u7l2_g1", type: "mcq",
            prompt: "The traffic light is red. We _____ cross the road now.",
            options: ["should", "shouldn't", "do", "are"],
            answer: 1,
            explain: "Đèn đỏ → không nên băng qua đường → 'shouldn't'."
          },
          {
            id: "u7l2_g2", type: "mcq",
            prompt: "Everyone _____ look left and right before crossing the street.",
            options: ["should", "should to", "shoulds", "shouldn't"],
            answer: 0,
            explain: "Lời khuyên an toàn: 'should + V nguyên mẫu'."
          },
          {
            id: "u7l2_g3", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "You _____ fasten your seatbelt in the car.",
            bank: ["should", "shouldn't", "do", "did"],
            answer: "should",
            explain: "Thắt dây an toàn là việc NÊN làm → 'should'."
          },
          {
            id: "u7l2_g4", type: "order",
            prompt: "Xếp câu đúng:",
            words: ["helmet.", "wear", "should", "You", "a", "always"],
            solution: ["You", "should", "always", "wear", "a", "helmet."],
            vi: "Bạn luôn nên đội mũ bảo hiểm."
          }
        ],
        listening: [
          {
            id: "u7l2_li1",
            audio: "You shouldn't ride your bike side by side on a busy road.",
            question: "Câu này khuyên điều gì?",
            options: ["Không nên đạp xe hàng ngang trên đường đông", "Nên đạp xe thật nhanh", "Không nên đi học"],
            answer: 0,
            explain: "'shouldn't ride ... side by side'."
          }
        ],
        speaking: [
          { en: "You should walk on the pavement for safety.", vi: "Bạn nên đi bộ trên vỉa hè cho an toàn." },
          { en: "We shouldn't cross the street when the light is red.", vi: "Chúng ta không nên qua đường khi đèn đỏ." }
        ],
        reading: {
          title: "Safe Cycling Tips",
          html: "Before riding to school, you <mark class='g-hi'>should check</mark> your brakes. On the road, you <mark class='g-hi'>shouldn't listen</mark> to loud music with headphones.",
          vi: "Trước khi đạp xe đi học, bạn nên kiểm tra phanh. Trên đường, bạn không nên nghe nhạc lớn bằng tai nghe.",
          question: "What should you check before riding?",
          options: ["Your brakes", "Your phone", "Your lunch"],
          answer: 0,
          explain: "'you should check your brakes'."
        },
        writing: {
          prompt: "Viết 1 lời khuyên an toàn giao thông cho bạn em (dùng 'should' hoặc 'shouldn't').",
          minWords: 6,
          sample: "You should always wear a helmet and obey traffic rules."
        }
      }
    ]
  },
  {
    id: "u8",
    code: "Unit 8",
    title: "Films",
    viTitle: "Phim ảnh",
    accent: "#9C5B9E",
    lessons: [
      {
        id: "u8_l1",
        title: "Although / Though (Mặc dù)",
        tag: "Unit 8 · Bài 1",
        estMin: 10,
        rule: {
          title: "Liên từ nhượng bộ: Although / Though",
          formula: [
            "Although / Though + S + V, S + V",
            "S + V + although / though + S + V"
          ],
          note: "Sau 'although/though' là một mệnh đề (đủ Chủ ngữ + Động từ). Tuyệt đối KHÔNG dùng kèm 'but' trong cùng 1 câu!",
          vnTrap: "Dịch từng chữ 'Mặc dù... nhưng...' (sai: Although it rained, but we went → đúng: bỏ 'but'!).",
          examples: [
            { en: "Although the film was long, it was very moving.", vi: "Mặc dù bộ phim dài, nhưng nó rất cảm động." },
            { en: "She watched the comedy though she was tired.", vi: "Bạn ấy vẫn xem phim hài dù đang mệt." }
          ]
        },
        grammar: [
          {
            id: "u8l1_g1", type: "mcq",
            prompt: "_____ the plot was simple, I enjoyed the animation a lot.",
            options: ["Although", "But", "However", "So"],
            answer: 0,
            explain: "Đầu câu có mệnh đề tương phản + dấu phẩy ở giữa → dùng 'Although'."
          },
          {
            id: "u8l1_g2", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ THỪA trong câu sau:",
            sentence: "Although {e0:it was} {e1:scary}, {e2:but} I watched {e3:the whole film}.",
            wrongKey: "e2",
            fix: "(bỏ 'but')",
            explain: "Đã có 'Although' ở đầu câu thì KHÔNG được dùng 'but' ở giữa!"
          },
          {
            id: "u8l1_g3", type: "order",
            prompt: "Xếp câu đúng với 'Although':",
            words: ["watched", "Although", "late,", "it", "was", "she", "it."],
            solution: ["Although", "it", "was", "late,", "she", "watched", "it."],
            vi: "Mặc dù đã muộn, bạn ấy vẫn xem phim."
          },
          {
            id: "u8l1_g4", type: "fill",
            prompt: "Chọn từ nối đúng:",
            sentence: "The acting was amazing _____ the ticket was cheap.",
            bank: ["though", "but", "so", "however"],
            answer: "though",
            explain: "Giữa câu không có dấu chấm/phẩy, nối mệnh đề nhượng bộ → 'though'."
          }
        ],
        listening: [
          {
            id: "u8l1_li1",
            audio: "Although the documentary was short, we learned many new facts.",
            question: "Họ có học được nhiều điều mới không?",
            options: ["Có (nhiều thông tin mới)", "Không", "Chưa xem"],
            answer: 0,
            explain: "'we learned many new facts'."
          }
        ],
        speaking: [
          { en: "Although the movie is old, I still watch it every year.", vi: "Dù bộ phim đã cũ, năm nào mình cũng xem lại." },
          { en: "He laughed a lot though the story was simple.", vi: "Bạn ấy cười rất nhiều dù câu chuyện đơn giản." }
        ],
        reading: {
          title: "Movie Night",
          html: "<mark class='g-hi'>Although</mark> the cinema was crowded, we found cozy seats. <mark class='g-hi'>Though</mark> the ending surprised everyone, we all left with big smiles.",
          vi: "Mặc dù rạp đông nhưng chúng mình vẫn tìm được chỗ ngồi êm ái. Dù cái kết làm ai cũng bất ngờ, mọi người đều ra về với nụ cười tươi.",
          question: "How did everyone feel when leaving?",
          options: ["Happy (big smiles)", "Angry", "Bored"],
          answer: 0,
          explain: "'we all left with big smiles'."
        },
        writing: {
          prompt: "Viết 1 câu dùng 'Although' nhận xét về một bộ phim em từng xem.",
          minWords: 6,
          sample: "Although the film was quite long, the music and acting were wonderful."
        }
      },
      {
        id: "u8_l2",
        title: "However (Tuy nhiên) & Phân biệt với Although",
        tag: "Unit 8 · Bài 2",
        estMin: 10,
        rule: {
          title: "Cách dùng dấu câu với 'However'",
          formula: [
            "Câu 1. However, S + V.",
            "S + V; however, S + V."
          ],
          note: "'However' thường đứng ĐẦU câu thứ hai (sau dấu chấm hoặc chấm phẩy) và PHẢI có dấu phẩy theo sau.",
          vnTrap: "Đặt 'however' thay trực tiếp cho 'although' mà thiếu dấu chấm/dấu phẩy.",
          examples: [
            { en: "The film was very funny. However, it was a bit too long.", vi: "Bộ phim rất hài hước. Tuy nhiên, nó hơi dài." }
          ]
        },
        grammar: [
          {
            id: "u8l2_g1", type: "mcq",
            prompt: "The tickets were expensive. _____, we really enjoyed the show.",
            options: ["Although", "However", "Because", "But"],
            answer: 1,
            explain: "Sau dấu chấm và ngay trước dấu phẩy → dùng 'However'."
          },
          {
            id: "u8l2_g2", type: "mcq",
            prompt: "He was tired; _____, he stayed up to finish his film review.",
            options: ["although", "however", "so", "and"],
            answer: 1,
            explain: "Giữa dấu chấm phẩy (;) và dấu phẩy (,) → dùng 'however'."
          },
          {
            id: "u8l2_g3", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "I don't like horror films. _____, I like cute cartoons.",
            bank: ["Although", "However", "So", "Because"],
            answer: "However",
            explain: "Tương phản giữa hai câu độc lập → 'However'."
          },
          {
            id: "u8l2_g4", type: "order",
            prompt: "Xếp câu đúng:",
            words: ["great.", "music", "was", "However,", "the"],
            solution: ["However,", "the", "music", "was", "great."],
            vi: "Tuy nhiên, âm nhạc lại rất tuyệt."
          }
        ],
        listening: [
          {
            id: "u8l2_li1",
            audio: "The story was a little sad. However, the ending was hopeful.",
            question: "Cái kết của bộ phim như thế nào?",
            options: ["Đầy hi vọng (hopeful)", "Rất đáng sợ", "Không rõ"],
            answer: 0,
            explain: "'the ending was hopeful'."
          }
        ],
        speaking: [
          { en: "It rained heavily. However, we still went to the cinema.", vi: "Trời mưa to. Tuy nhiên, chúng mình vẫn đi xem phim." },
          { en: "The film is short; however, its message is very meaningful.", vi: "Bộ phim ngắn; tuy nhiên, thông điệp lại rất ý nghĩa." }
        ],
        reading: {
          title: "Short Review",
          html: "The sci-fi movie has amazing visual effects. <mark class='g-hi'>However,</mark> the dialogue is a bit hard to follow. I still recommend it for weekend movie night!",
          vi: "Bộ phim viễn tưởng có kỹ xảo tuyệt đẹp. Tuy nhiên lời thoại hơi khó theo dõi. Mình vẫn gợi ý phim này cho tối cuối tuần!",
          question: "What is a bit hard to follow?",
          options: ["The dialogue", "The music", "The poster"],
          answer: 0,
          explain: "'the dialogue is a bit hard to follow'."
        },
        writing: {
          prompt: "Viết 2 câu ngắn nối nhau bằng 'However,' về một bộ phim hoặc cuốn sách.",
          minWords: 7,
          sample: "The book has many pages. However, the story is super exciting."
        }
      }
    ]
  },
  {
    id: "u9",
    code: "Unit 9",
    title: "Festivals around the World",
    viTitle: "Lễ hội thế giới",
    accent: "#D47A46",
    lessons: [
      {
        id: "u9_l1",
        title: "Yes / No Questions – Tổng hợp trợ động từ",
        tag: "Unit 9 · Bài 1",
        estMin: 10,
        rule: {
          title: "Đặt câu hỏi Yes/No đúng trợ động từ",
          formula: [
            "To be: Am/Is/Are/Was/Were + S + ...?",
            "Động từ thường: Do/Does (hiện tại) · Did (quá khứ) + S + V?",
            "Khuyết thiếu: Can/Will/Should + S + V?"
          ],
          note: "Trả lời ngắn luôn lặp lại ĐÚNG trợ động từ ở đầu câu hỏi (Did you go? → Yes, I did / No, I didn't).",
          vnTrap: "Hỏi 'Do' nhưng trả lời 'Yes, I am' — phải khớp trợ động từ!",
          examples: [
            { en: "Did you watch the fireworks last night? — Yes, I did.", vi: "Tối qua cậu có xem pháo hoa không? — Có." },
            { en: "Are they preparing lanterns? — No, they aren't.", vi: "Họ đang làm đèn lồng à? — Không đâu." }
          ]
        },
        grammar: [
          {
            id: "u9l1_g1", type: "mcq",
            prompt: "_____ your family celebrate the Mid-Autumn Festival every year?",
            options: ["Is", "Do", "Does", "Did"],
            answer: 2,
            explain: "'your family' (số ít) + 'every year' (Hiện tại đơn) → dùng 'Does'."
          },
          {
            id: "u9l1_g2", type: "mcq",
            prompt: "Did they enjoy the lantern parade? — Yes, _____.",
            options: ["they do", "they did", "they were", "they are"],
            answer: 1,
            explain: "Câu hỏi bắt đầu bằng 'Did' → trả lời ngắn dùng 'they did'."
          },
          {
            id: "u9l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "{e0:Is} {e1:she} {e2:wear} a traditional costume {e3:today}?",
            wrongKey: "e2",
            fix: "wearing",
            explain: "Câu hỏi Hiện tại tiếp diễn có 'Is' đứng đầu → động từ phải thêm '-ing': 'wearing'."
          },
          {
            id: "u9l1_g4", type: "order",
            prompt: "Xếp câu hỏi Yes/No đúng:",
            words: ["you", "like", "festivals?", "traditional", "Do"],
            solution: ["Do", "you", "like", "traditional", "festivals?"],
            vi: "Bạn có thích các lễ hội truyền thống không?"
          }
        ],
        listening: [
          {
            id: "u9l1_li1",
            audio: "Was the flower festival crowded last weekend? Yes, it was very busy.",
            question: "Câu trả lời khẳng định dùng động từ to be nào?",
            options: ["was", "did", "is"],
            answer: 0,
            explain: "Hỏi 'Was' → trả lời 'it was'."
          }
        ],
        speaking: [
          { en: "Did you enjoy the festival yesterday? — Yes, I did!", vi: "Hôm qua cậu có thích lễ hội không? — Có chứ!" },
          { en: "Do you eat mooncakes during Mid-Autumn Festival?", vi: "Cậu có ăn bánh trung thu dịp Tết Trung thu không?" }
        ],
        reading: {
          title: "Lantern Night",
          html: "<mark class='g-hi'>Do you love</mark> glowing lanterns? At the Mid-Autumn Festival, children carry colourful lanterns and share mooncakes under the bright moon.",
          vi: "Bạn có thích những chiếc đèn lồng lung linh không? Vào Tết Trung thu, trẻ em rước đèn đủ màu và chia nhau bánh trung thu dưới ánh trăng sáng.",
          question: "What do children share under the bright moon?",
          options: ["Mooncakes", "Ice cream", "Books"],
          answer: 0,
          explain: "'share mooncakes under the bright moon'."
        },
        writing: {
          prompt: "Viết 1 câu hỏi Yes/No về một lễ hội và tự trả lời ngắn đúng trợ động từ.",
          minWords: 6,
          sample: "Did you watch the lion dance? Yes, I did."
        }
      },
      {
        id: "u9_l2",
        title: "Ôn tổng hợp Unit 7–9",
        tag: "Unit 9 · Bài 2",
        estMin: 10,
        rule: {
          title: "Tóm tắt nhanh Unit 7–9",
          formula: [
            "Unit 7: It is + khoảng cách + from A to B · How far is it...?",
            "Unit 8: Although/Though + S + V, S + V  |  However, S + V.",
            "Unit 9: Yes/No questions — khớp trợ động từ (Do/Does/Did/Is/Are/Was/Were)"
          ],
          note: "Kiểm tra nhanh 3 lỗi kinh điển trước khi qua Unit 10–12: quên 'It', thừa 'but' sau 'Although', lệch trợ động từ câu trả lời ngắn.",
          vnTrap: "Học đến đâu giữ vững thói quen kiểm dấu hiệu đầu–cuối câu đến đó!",
          examples: [
            { en: "Although the festival is far away, it is worth visiting.", vi: "Dù lễ hội ở xa, nơi đó vẫn rất đáng đi." }
          ]
        },
        grammar: [
          {
            id: "u9l2_g1", type: "mcq",
            prompt: "_____ far is it from Hanoi to Hue?",
            options: ["What", "How", "When", "Where"],
            answer: 1,
            explain: "Hỏi khoảng cách → 'How far is it...?'."
          },
          {
            id: "u9l2_g2", type: "mcq",
            prompt: "The weather was cold. _____, the street parade was lively.",
            options: ["Although", "However", "Because", "So"],
            answer: 1,
            explain: "Sau dấu chấm và có dấu phẩy phía sau → 'However'."
          },
          {
            id: "u9l2_g3", type: "mcq",
            prompt: "Can she join the dance team? — Yes, she _____.",
            options: ["can", "does", "is", "will"],
            answer: 0,
            explain: "Hỏi bằng 'Can' → trả lời ngắn bằng 'can'."
          },
          {
            id: "u9l2_g4", type: "fill",
            prompt: "Chọn từ nối đúng:",
            sentence: "_____ the movie started late, everyone stayed until the end.",
            bank: ["Although", "However", "But", "So"],
            answer: "Although",
            explain: "Đầu câu nối 2 mệnh đề nhượng bộ có dấu phẩy giữa → 'Although'."
          }
        ],
        listening: [
          {
            id: "u9l2_li1",
            audio: "Did it take long to get there? No, it is only three kilometres away.",
            question: "Nơi đó cách xa bao nhiêu?",
            options: ["3 km", "10 km", "30 km"],
            answer: 0,
            explain: "'three kilometres away'."
          }
        ],
        speaking: [
          { en: "Although the road was busy, we arrived safely.", vi: "Mặc dù đường đông, chúng mình vẫn đến nơi an toàn." },
          { en: "Is it far from the festival square? — No, it isn't.", vi: "Từ đây tới quảng trường lễ hội có xa không? — Không đâu." }
        ],
        reading: {
          title: "Ready for Units 10–12!",
          html: "You finished Units 7–9! You now know <mark class='g-hi'>It for distance</mark>, <mark class='g-hi'>Although vs. However</mark>, and <mark class='g-hi'>Yes/No questions</mark>. Next up: the future and English-speaking countries!",
          vi: "Em đã xong Unit 7–9 rồi! Giờ em đã vững 'It chỉ khoảng cách', 'Although vs. However' và câu hỏi Yes/No. Tiếp theo là tương lai và các nước nói tiếng Anh!",
          question: "Which contrast word needs a comma right after it?",
          options: ["However", "Although", "Though"],
          answer: 0,
          explain: "'However,' luôn có dấu phẩy ngay sau."
        },
        writing: {
          prompt: "Viết 1 câu dùng 'Although' hoặc 'However' kể về một kỷ niệm đi chơi/lễ hội.",
          minWords: 6,
          sample: "Although it was crowded, the lantern festival was magical."
        }
      }
    ]
  }
];
