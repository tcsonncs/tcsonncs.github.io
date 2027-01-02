/* Dữ liệu ngữ pháp & 4 kỹ năng: Unit 10–12 (Global Success 7) + Chặng mở rộng A2–B1 (HSG nhẹ) */
window.GG_UNITS_10_12_ADV = [
  {
    id: "u10",
    code: "Unit 10",
    title: "Energy Sources",
    viTitle: "Nguồn năng lượng",
    accent: "#3E9B77",
    lessons: [
      {
        id: "u10_l1",
        title: "Present Continuous – Hiện tại tiếp diễn",
        tag: "Unit 10 · Bài 1",
        estMin: 10,
        rule: {
          title: "Thì Hiện tại tiếp diễn (Present Continuous)",
          formula: [
            "S + am / is / are + V-ing",
            "Phủ định: S + am/is/are + not + V-ing",
            "Nghi vấn: Am/Is/Are + S + V-ing?"
          ],
          note: "Dùng cho việc đang xảy ra ngay lúc nói (now, right now, at the moment, Look!, Listen!) hoặc xu hướng đang diễn ra.",
          vnTrap: "Quên 'am/is/are' trước V-ing (sai: She reading now → đúng: She is reading now).",
          examples: [
            { en: "Look! They are installing solar panels on the roof.", vi: "Nhìn kìa! Họ đang lắp tấm pin mặt trời trên mái nhà." },
            { en: "We are learning about wind energy right now.", vi: "Bây giờ chúng mình đang học về năng lượng gió." }
          ]
        },
        grammar: [
          {
            id: "u10l1_g1", type: "mcq",
            prompt: "Listen! Our teacher _____ about renewable energy.",
            options: ["talks", "is talking", "talked", "will talk"],
            answer: 1,
            explain: "Dấu hiệu 'Listen!' → hành động đang diễn ra lúc nói → 'is talking'."
          },
          {
            id: "u10l1_g2", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "Right now, {e0:the students} {e1:is} {e2:discussing} {e3:green energy}.",
            wrongKey: "e1",
            fix: "are",
            explain: "Chủ ngữ 'the students' (số nhiều) đi với 'are', không phải 'is'."
          },
          {
            id: "u10l1_g3", type: "order",
            prompt: "Xếp câu Hiện tại tiếp diễn đúng:",
            words: ["saving", "electricity", "now.", "We", "are"],
            solution: ["We", "are", "saving", "electricity", "now."],
            vi: "Bây giờ chúng mình đang tiết kiệm điện."
          },
          {
            id: "u10l1_g4", type: "fill",
            prompt: "Chọn dạng đúng:",
            sentence: "Mom _____ off the unused lights at the moment.",
            bank: ["turns", "is turning", "turned", "turn"],
            answer: "is turning",
            explain: "'at the moment' → Hiện tại tiếp diễn → 'is turning'."
          }
        ],
        listening: [
          {
            id: "u10l1_li1",
            audio: "My family is using more solar power these days.",
            question: "Câu này diễn tả điều gì?",
            options: ["Xu hướng đang diễn ra hiện nay", "Việc đã kết thúc năm ngoái", "Câu hỏi về tương lai"],
            answer: 0,
            explain: "'is using ... these days' là xu hướng đang diễn ra."
          }
        ],
        speaking: [
          { en: "We are turning off the lights to save energy.", vi: "Chúng mình đang tắt đèn để tiết kiệm điện." },
          { en: "People are using more clean energy now.", vi: "Mọi người đang dùng nhiều năng lượng sạch hơn." }
        ],
        reading: {
          title: "Green Classroom",
          html: "Right now, Grade 7A <mark class='g-hi'>is doing</mark> a project on solar power. Two girls <mark class='g-hi'>are drawing</mark> a bright poster, and the boys <mark class='g-hi'>are writing</mark> energy-saving tips.",
          vi: "Ngay lúc này lớp 7A đang làm dự án năng lượng mặt trời. Hai bạn nữ đang vẽ áp phích, còn các bạn nam đang viết mẹo tiết kiệm điện.",
          question: "What are the two girls doing right now?",
          options: ["Drawing a poster", "Turning off fans", "Planting trees"],
          answer: 0,
          explain: "'Two girls are drawing a bright poster'."
        },
        writing: {
          prompt: "Viết 1–2 câu miêu tả em hoặc người nhà đang làm gì ngay lúc này (dùng am/is/are + V-ing).",
          minWords: 6,
          sample: "I am practicing English grammar right now. My mom is cooking dinner in the kitchen."
        }
      }
    ]
  },
  {
    id: "u11",
    code: "Unit 11",
    title: "Travelling in the Future",
    viTitle: "Đi lại tương lai",
    accent: "#6C72C9",
    lessons: [
      {
        id: "u11_l1",
        title: "Future Simple (will) & Đại từ sở hữu",
        tag: "Unit 11 · Bài 1",
        estMin: 10,
        rule: {
          title: "Tương lai đơn (will) & Possessive Pronouns",
          formula: [
            "Tương lai đơn: S + will / won't + V (nguyên mẫu)",
            "Đại từ sở hữu đứng MỘT MÌNH: mine, yours, his, hers, ours, theirs"
          ],
          note: "Phân biệt: 'my bike' (tính từ sở hữu + danh từ) vs 'mine' (đại từ sở hữu, thay cho cả cụm 'my bike').",
          vnTrap: "Thêm danh từ sau 'mine/yours/hers' (sai: mine car → đúng: my car hoặc mine).",
          examples: [
            { en: "In the future, people will travel in flying cars.", vi: "Trong tương lai, mọi người sẽ đi bằng ô tô bay." },
            { en: "This electric bike is mine; yours is over there.", vi: "Chiếc xe đạp điện này là của mình; của cậu ở đằng kia." }
          ]
        },
        grammar: [
          {
            id: "u11l1_g1", type: "mcq",
            prompt: "I think people _____ use eco-friendly skytrains in 2050.",
            options: ["will", "are", "did", "does"],
            answer: 0,
            explain: "Dự đoán tương lai ('I think ... in 2050') → dùng 'will + V'."
          },
          {
            id: "u11l1_g2", type: "mcq",
            prompt: "Is this helmet yours? — Yes, it is _____.",
            options: ["my", "mine", "me", "I"],
            answer: 1,
            explain: "Đứng một mình cuối câu thay cho 'my helmet' → đại từ sở hữu 'mine'."
          },
          {
            id: "u11l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "That scooter {e0:is} {e1:her}, not {e2:mine} {e3:scooter}.",
            wrongKey: "e3",
            fix: "(bỏ 'scooter' hoặc đổi 'mine' → 'my')",
            explain: "Sau đại từ sở hữu 'mine' KHÔNG đặt thêm danh từ."
          },
          {
            id: "u11l1_g4", type: "order",
            prompt: "Xếp câu dự đoán tương lai đúng:",
            words: ["faster", "will", "be", "Future", "and", "safer.", "trains"],
            solution: ["Future", "trains", "will", "be", "faster", "and", "safer."],
            vi: "Tàu hoả tương lai sẽ nhanh và an toàn hơn."
          }
        ],
        listening: [
          {
            id: "u11l1_li1",
            audio: "Flying cars won't use petrol; they will run on solar energy.",
            question: "Ô tô bay trong tương lai sẽ chạy bằng gì?",
            options: ["Năng lượng mặt trời", "Xăng dầu", "Than đá"],
            answer: 0,
            explain: "'they will run on solar energy'."
          }
        ],
        speaking: [
          { en: "People will travel faster and greener in the future.", vi: "Mọi người sẽ đi lại nhanh và xanh hơn trong tương lai." },
          { en: "My backpack is purple, and hers is light pink.", vi: "Ba lô của mình màu tím, còn của bạn ấy màu hồng nhạt." }
        ],
        reading: {
          title: "Dream Commute 2050",
          html: "In 2050, students <mark class='g-hi'>will ride</mark> quiet solar buses. If I forget my smart card, Lan will lend me <mark class='g-hi'>hers</mark>!",
          vi: "Năm 2050 học sinh sẽ đi xe buýt mặt trời êm ái. Nếu mình quên thẻ thông minh, Lan sẽ cho mình mượn thẻ của bạn ấy!",
          question: "What does 'hers' replace?",
          options: ["her smart card", "her bike", "her bus"],
          answer: 0,
          explain: "'hers' đứng một mình thay cho 'her smart card'."
        },
        writing: {
          prompt: "Viết 1 câu dự đoán phương tiện đi lại trong tương lai dùng 'will' hoặc 'won't'.",
          minWords: 6,
          sample: "In the future, people will use flying buses that won't pollute the air."
        }
      }
    ]
  },
  {
    id: "u12",
    code: "Unit 12",
    title: "English-speaking Countries",
    viTitle: "Các nước nói TA",
    accent: "#C96A7B",
    lessons: [
      {
        id: "u12_l1",
        title: "Mạo từ: a / an / the",
        tag: "Unit 12 · Bài 1",
        estMin: 10,
        rule: {
          title: "Quy tắc dùng mạo từ a / an / the",
          formula: [
            "a + âm phụ âm (a kangaroo, a university)  |  an + âm nguyên âm (an island, an hour)",
            "the: vật duy nhất (the sun, the earth), đã nhắc trước đó, hoặc tên nước số nhiều/hợp chủng (the USA, the UK)"
          ],
          note: "Chú ý: chọn 'a/an' theo ÂM ĐỌC chứ không chỉ nhìn chữ cái! ('an hour' vì h câm; 'a university' vì đọc /juː/).",
          vnTrap: "Quên 'the' trước tên nước 'the USA', 'the UK', 'the Philippines'.",
          examples: [
            { en: "Australia is a large island country.", vi: "Úc là một quốc gia đảo rộng lớn." },
            { en: "She dreams of visiting the UK next summer.", vi: "Bạn ấy mơ được thăm Vương quốc Anh hè tới." }
          ]
        },
        grammar: [
          {
            id: "u12l1_g1", type: "mcq",
            prompt: "Canada is _____ amazing country with maple leaves.",
            options: ["a", "an", "the", "x"],
            answer: 1,
            explain: "'amazing' bắt đầu bằng âm nguyên âm /ə/ → dùng 'an'."
          },
          {
            id: "u12l1_g2", type: "mcq",
            prompt: "My cousin studies at a college in _____ USA.",
            options: ["a", "an", "the", "x"],
            answer: 2,
            explain: "Tên nước hợp chủng luôn có 'the': 'the USA'."
          },
          {
            id: "u12l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "He waited {e0:for} {e1:a} {e2:hour} at {e3:the airport}.",
            wrongKey: "e1",
            fix: "an",
            explain: "'hour' có âm 'h' câm, đọc bắt đầu bằng nguyên âm /aʊ/ → phải dùng 'an hour'."
          },
          {
            id: "u12l1_g4", type: "order",
            prompt: "Xếp câu đúng:",
            words: ["capital", "is", "the", "London", "of", "UK.", "the"],
            solution: ["London", "is", "the", "capital", "of", "the", "UK."],
            vi: "London là thủ đô của Vương quốc Anh."
          }
        ],
        listening: [
          {
            id: "u12l1_li1",
            audio: "I saw a cute koala and an eagle in a nature park.",
            question: "Vì sao 'eagle' dùng 'an' còn 'koala' dùng 'a'?",
            options: ["'eagle' bắt đầu bằng âm nguyên âm, 'koala' âm phụ âm", "Do số nhiều", "Do thì quá khứ"],
            answer: 0,
            explain: "'an eagle' (/iː/) vs 'a koala' (/k/)."
          }
        ],
        speaking: [
          { en: "New Zealand is an island country known for its green hills.", vi: "New Zealand là quốc đảo nổi tiếng với những ngọn đồi xanh." },
          { en: "I want to visit the UK and the USA someday.", vi: "Mình muốn thăm Vương quốc Anh và Mỹ một ngày nào đó." }
        ],
        reading: {
          title: "Postcard from Sydney",
          html: "Sydney is <mark class='g-hi'>a</mark> sunny city in Australia. We saw <mark class='g-hi'>the</mark> Opera House and watched <mark class='g-hi'>an</mark> outdoor concert by the harbour!",
          vi: "Sydney là thành phố ngập nắng ở Úc. Chúng mình đã ngắm Nhà hát Opera và xem buổi hoà nhạc ngoài trời bên bến cảng!",
          question: "Why does 'outdoor concert' use 'an'?",
          options: ["'outdoor' starts with a vowel sound", "It is plural", "It is unique"],
          answer: 0,
          explain: "'outdoor' bắt đầu bằng âm nguyên âm /aʊ/ → 'an'."
        },
        writing: {
          prompt: "Viết 1–2 câu kể về một nước nói tiếng Anh em muốn ghé thăm (dùng a/an/the).",
          minWords: 6,
          sample: "I want to visit the UK because London is a historic and beautiful city."
        }
      }
    ]
  },
  {
    id: "adv",
    code: "A2–B1",
    title: "Mở rộng & HSG nhẹ",
    viTitle: "Bứt phá lớp 7 → 8",
    accent: "#7B61B8",
    lessons: [
      {
        id: "adv_l1",
        title: "Present Perfect – Hiện tại hoàn thành (nhập môn)",
        tag: "A2–B1 · Bài 1",
        estMin: 10,
        rule: {
          title: "Hiện tại hoàn thành (Kinh nghiệm & Kết quả)",
          formula: [
            "S + have / has + V3/ed",
            "Dấu hiệu: ever, never, already, yet, just, since (+ mốc), for (+ khoảng)"
          ],
          note: "Dùng để nói trải nghiệm từ trước đến nay (không nêu rõ thời điểm quá khứ). Đã có 'yesterday/last...' thì quay về Quá khứ đơn!",
          vnTrap: "Dùng Hiện tại hoàn thành với 'yesterday' (sai: I have seen it yesterday → đúng: I saw it yesterday).",
          examples: [
            { en: "I have never visited Australia.", vi: "Mình chưa bao giờ đến Úc." },
            { en: "She has studied English for four years.", vi: "Bạn ấy đã học tiếng Anh được 4 năm rồi." }
          ]
        },
        grammar: [
          {
            id: "advl1_g1", type: "mcq",
            prompt: "Lan has lived in Nghe An _____ ten years.",
            options: ["since", "for", "ago", "in"],
            answer: 1,
            explain: "'ten years' là KHOẢNG thời gian → dùng 'for'."
          },
          {
            id: "advl1_g2", type: "mcq",
            prompt: "Have you ever _____ to a live concert?",
            options: ["be", "was", "been", "being"],
            answer: 2,
            explain: "Sau 'Have you ever' dùng V3 (phân từ II) của 'be' → 'been'."
          },
          {
            id: "advl1_g3", type: "fill",
            prompt: "Chọn 'since' hay 'for':",
            sentence: "He has played the piano _____ 2022.",
            bank: ["since", "for", "ago", "last"],
            answer: "since",
            explain: "'2022' là MỐC thời gian bắt đầu → dùng 'since'."
          }
        ],
        listening: [
          {
            id: "advl1_li1",
            audio: "I have already finished all my grammar lessons this week!",
            question: "Từ nào là dấu hiệu rõ của thì Hiện tại hoàn thành?",
            options: ["already", "yesterday", "tomorrow"],
            answer: 0,
            explain: "'have already finished'."
          }
        ],
        speaking: [
          { en: "I have practiced English every day for two weeks!", vi: "Mình đã luyện tiếng Anh mỗi ngày suốt hai tuần rồi!" }
        ],
        reading: {
          title: "Small Steps, Big Growth",
          html: "Mira <mark class='g-hi'>has cheered</mark> for you since day one! Over the past month, you <mark class='g-hi'>have learned</mark> hundreds of useful grammar patterns.",
          vi: "Mira đã cổ vũ em từ ngày đầu tiên! Suốt tháng qua, em đã học được rất nhiều mẫu ngữ pháp hữu ích.",
          question: "Which preposition goes with 'day one'?",
          options: ["since", "for", "at"],
          answer: 0,
          explain: "'day one' là mốc bắt đầu → 'since day one'."
        },
        writing: {
          prompt: "Viết 1 câu dùng 'I have ... since ...' hoặc 'I have ... for ...'.",
          minWords: 6,
          sample: "I have studied English since grade three."
        }
      },
      {
        id: "adv_l2",
        title: "Conditional Type 1 (Câu điều kiện loại 1)",
        tag: "A2–B1 · Bài 2",
        estMin: 10,
        rule: {
          title: "Câu điều kiện loại 1 (Điều có thể xảy ra)",
          formula: [
            "If + S + V (Hiện tại đơn), S + will / can + V (nguyên mẫu)"
          ],
          note: "Nhớ mẹo: Mệnh đề có 'If' KHÔNG chia 'will', mà luôn chia HIỆN TẠI ĐƠN!",
          vnTrap: "Sai kinh điển: 'If it will rain...' → đúng: 'If it rains, I will stay home.'",
          examples: [
            { en: "If you practice 10 minutes a day, your English will shine!", vi: "Nếu em luyện 10 phút mỗi ngày, tiếng Anh của em sẽ toả sáng!" }
          ]
        },
        grammar: [
          {
            id: "advl2_g1", type: "mcq",
            prompt: "If she _____ hard, she will pass the exam easily.",
            options: ["study", "studies", "will study", "studied"],
            answer: 1,
            explain: "Mệnh đề 'If' chia Hiện tại đơn ('she' → 'studies')."
          },
          {
            id: "advl2_g2", type: "mcq",
            prompt: "If it rains tomorrow, we _____ stay indoors.",
            options: ["will", "are", "did", "were"],
            answer: 0,
            explain: "Mệnh đề chính dùng 'will + V'."
          },
          {
            id: "advl2_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "If you {e0:will sleep} {e1:late}, you {e2:will feel} {e3:tired}.",
            wrongKey: "e0",
            fix: "sleep",
            explain: "Không dùng 'will' trong mệnh đề có 'If' → dùng 'sleep'."
          }
        ],
        listening: [
          {
            id: "advl2_li1",
            audio: "If we recycle more paper, we will save many trees.",
            question: "Kết quả sẽ xảy ra nếu ta tái chế giấy là gì?",
            options: ["Cứu được nhiều cây xanh", "Tốn nhiều nước", "Không nhắc tới"],
            answer: 0,
            explain: "'we will save many trees'."
          }
        ],
        speaking: [
          { en: "If I review my mistakes, I will remember them forever.", vi: "Nếu mình ôn lại lỗi sai, mình sẽ nhớ mãi." }
        ],
        reading: {
          title: "The Magic of Habits",
          html: "<mark class='g-hi'>If you spend</mark> just ten minutes a day on grammar, <mark class='g-hi'>you will feel</mark> confident in every test!",
          vi: "Nếu em dành chỉ 10 phút mỗi ngày cho ngữ pháp, em sẽ tự tin trong mọi bài kiểm tra!",
          question: "Which tense is in the 'If' clause?",
          options: ["Present Simple", "Future Simple", "Past Simple"],
          answer: 0,
          explain: "'If you spend...' là Hiện tại đơn."
        },
        writing: {
          prompt: "Hoàn thành câu điều kiện loại 1 của riêng em: 'If I have free time this weekend, ...'",
          minWords: 7,
          sample: "If I have free time this weekend, I will read an English comic book."
        }
      },
      {
        id: "adv_l3",
        title: "Passive Voice cơ bản (Câu bị động)",
        tag: "A2–B1 · Bài 3",
        estMin: 10,
        rule: {
          title: "Câu bị động cơ bản (Hiện tại & Quá khứ)",
          formula: [
            "Hiện tại đơn: S + am / is / are + V3/ed (+ by O)",
            "Quá khứ đơn: S + was / were + V3/ed (+ by O)"
          ],
          note: "Dùng khi muốn nhấn mạnh ĐỐI TƯỢNG chịu tác động (ví dụ: bức tranh được vẽ, tiếng Anh được nói khắp nơi).",
          vnTrap: "Quên 'be' (am/is/are/was/were) hoặc quên đổi động từ sang V3/ed.",
          examples: [
            { en: "English is spoken in many countries.", vi: "Tiếng Anh được nói ở nhiều quốc gia." },
            { en: "This picture was painted by a Grade 7 student.", vi: "Bức tranh này được vẽ bởi một học sinh lớp 7." }
          ]
        },
        grammar: [
          {
            id: "advl3_g1", type: "mcq",
            prompt: "Many folk songs _____ sung at the festival every year.",
            options: ["is", "are", "was", "be"],
            answer: 1,
            explain: "'Many folk songs' (số nhiều) + 'every year' (hiện tại) → 'are sung'."
          },
          {
            id: "advl3_g2", type: "mcq",
            prompt: "The school library _____ built in 2015.",
            options: ["is", "are", "was", "were"],
            answer: 2,
            explain: "'The school library' (số ít) + 'in 2015' (quá khứ) → 'was built'."
          },
          {
            id: "advl3_g3", type: "fill",
            prompt: "Chọn dạng V3 đúng của 'make':",
            sentence: "These cute cards are _____ from recycled paper.",
            bank: ["make", "making", "made", "makes"],
            answer: "made",
            explain: "Bị động: 'are + V3' → 'are made'."
          }
        ],
        listening: [
          {
            id: "advl3_li1",
            audio: "This novel was written by a famous Vietnamese author.",
            question: "Câu vừa nghe là chủ động hay bị động?",
            options: ["Bị động (was written by)", "Chủ động", "Điều kiện"],
            answer: 0,
            explain: "'was written by...' là bị động Quá khứ đơn."
          }
        ],
        speaking: [
          { en: "English is learned by students all over the world.", vi: "Tiếng Anh được học bởi học sinh khắp thế giới." }
        ],
        reading: {
          title: "Eco Notebook",
          html: "This lovely notebook <mark class='g-hi'>is made</mark> from recycled paper. Every cover <mark class='g-hi'>was designed</mark> by young artists in our town!",
          vi: "Quyển sổ xinh xắn này được làm từ giấy tái chế. Mỗi bìa sổ đều được thiết kế bởi các hoạ sĩ trẻ trong thị trấn!",
          question: "What is the notebook made from?",
          options: ["Recycled paper", "Plastic", "Wood"],
          answer: 0,
          explain: "'is made from recycled paper'."
        },
        writing: {
          prompt: "Viết 1 câu bị động đơn giản dùng 'is/are/was/were + V3/ed'.",
          minWords: 6,
          sample: "This birthday cake was made by my mom."
        }
      }
    ]
  }
];
