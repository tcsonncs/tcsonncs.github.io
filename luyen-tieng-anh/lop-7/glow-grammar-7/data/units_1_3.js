/* Dữ liệu ngữ pháp & 4 kỹ năng: SGK Tiếng Anh 7 Global Success — Unit 1 đến Unit 3 (GĐ 0–1)
 * 3 Unit × 3 bài học/ngày = 9 buổi học đầy đủ (6 bước/buổi).
 * Tất cả câu hỏi & đáp án sẽ được kiểm tra tự động bằng nguon/kiem_du_lieu.py.
 */
window.GG_UNITS = [
  {
    id: "u1",
    code: "Unit 1",
    title: "Hobbies",
    viTitle: "Sở thích",
    accent: "#D96B8A",
    lessons: [
      {
        id: "u1_l1",
        title: "Present Simple – Khẳng định & Phủ định",
        tag: "Unit 1 · Bài 1",
        estMin: 10,
        rule: {
          title: "Thì Hiện tại đơn (Present Simple)",
          formula: [
            "I / You / We / They + V (nguyên mẫu)  |  don't + V",
            "He / She / It + V(s/es)  |  doesn't + V (nguyên mẫu)"
          ],
          note: "Dùng để nói về thói quen, sở thích hằng ngày hoặc sự thật hiển nhiên. Dấu hiệu: always, usually, often, sometimes, every day, on Sundays.",
          vnTrap: "Hay quên thêm -s/-es cho He/She/It, hoặc vẫn giữ -s sau doesn't (sai: She doesn't likes → đúng: She doesn't like).",
          examples: [
            { en: "My sister collects stickers every weekend.", vi: "Chị mình sưu tầm hình dán mỗi cuối tuần." },
            { en: "He doesn't play computer games on school days.", vi: "Bạn ấy không chơi điện tử vào các ngày đi học." }
          ]
        },
        grammar: [
          {
            id: "u1l1_g1", type: "mcq",
            prompt: "Lan usually _____ horse riding on Sundays.",
            options: ["go", "goes", "going", "to go"],
            answer: 1,
            explain: "Chủ ngữ 'Lan' là ngôi thứ 3 số ít + 'usually' (thói quen) → động từ 'go' thêm '-es' thành 'goes'."
          },
          {
            id: "u1l1_g2", type: "mcq",
            prompt: "My brothers _____ like making models because it takes too much time.",
            options: ["doesn't", "don't", "aren't", "isn't"],
            answer: 1,
            explain: "'My brothers' là danh từ số nhiều → phủ định với động từ thường 'like' dùng 'don't'."
          },
          {
            id: "u1l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "She doesn't {e0:reads} comic books {e1:before} {e2:bed} every {e3:night}.",
            wrongKey: "e0",
            fix: "doesn't read",
            explain: "Sau trợ động từ 'doesn't', động từ chính phải trở về nguyên mẫu: 'read' (bỏ 's')."
          },
          {
            id: "u1l1_g4", type: "order",
            prompt: "Xếp các thẻ từ thành câu đúng:",
            words: ["always", "drinks", "milk", "morning.", "in", "the", "My", "sister"],
            solution: ["My", "sister", "always", "drinks", "milk", "in", "the", "morning."],
            vi: "Chị mình luôn uống sữa vào buổi sáng."
          },
          {
            id: "u1l1_g5", type: "fill",
            prompt: "Chọn từ đúng điền vào chỗ trống:",
            sentence: "The sun _____ in the east and sets in the west.",
            bank: ["rise", "rises", "rising", "rose"],
            answer: "rises",
            explain: "Sự thật hiển nhiên dùng Hiện tại đơn; 'The sun' số ít → 'rises'."
          },
          {
            id: "u1l1_g6", type: "mcq",
            prompt: "What time _____ your school bus arrive?",
            options: ["do", "does", "is", "are"],
            answer: 1,
            explain: "'your school bus' là chủ ngữ số ít → câu hỏi Hiện tại đơn với động từ thường 'arrive' dùng 'does'."
          }
        ],
        listening: [
          {
            id: "u1l1_li1",
            audio: "She studies English every evening, so she doesn't watch TV late.",
            question: "Câu bạn vừa nghe nói về điều gì?",
            options: ["Một thói quen hằng ngày (Hiện tại đơn)", "Một việc đã xảy ra hôm qua (Quá khứ đơn)", "Một kế hoạch ngày mai (Tương lai đơn)"],
            answer: 0,
            explain: "'studies ... every evening' và 'doesn't watch' là dấu hiệu rõ của thì Hiện tại đơn."
          },
          {
            id: "u1l1_li2",
            audio: "My dad rarely cooks, but he makes great pancakes on Sundays.",
            question: "Động từ nào được chia ở ngôi thứ 3 số ít trong câu?",
            options: ["rarely / great", "cooks / makes", "cook / make"],
            answer: 1,
            explain: "'My dad' (số ít) và 'he' đi kèm hai động từ thêm -s: 'cooks' và 'makes'."
          }
        ],
        speaking: [
          { en: "I usually read a book before going to bed.", vi: "Mình thường đọc sách trước khi đi ngủ." },
          { en: "She doesn't eat fast food on weekdays.", vi: "Bạn ấy không ăn đồ ăn nhanh vào các ngày trong tuần." }
        ],
        reading: {
          title: "Minh's Sunday Morning",
          html: "Every Sunday, Minh <mark class='g-hi'>wakes up</mark> at 7 a.m. He <mark class='g-hi'>doesn't go</mark> to school, so he <mark class='g-hi'>helps</mark> his mom in the garden. Then he <mark class='g-hi'>draws</mark> cute cartoons in his sketchbook. His parents <mark class='g-hi'>love</mark> his drawings very much.",
          vi: "Chủ nhật nào Minh cũng dậy lúc 7 giờ sáng. Bạn ấy không đi học nên phụ mẹ làm vườn. Sau đó bạn ấy vẽ truyện tranh dễ thương vào sổ phác thảo. Bố mẹ rất thích tranh của bạn ấy.",
          question: "Because it is Sunday, what does Minh NOT do?",
          options: ["He doesn't go to school.", "He doesn't wake up.", "He doesn't draw cartoons."],
          answer: 0,
          explain: "Bài đọc viết rõ: 'He doesn't go to school'."
        },
        writing: {
          prompt: "Viết 1–2 câu bằng tiếng Anh kể về một thói quen hằng ngày của em hoặc người thân (dùng Hiện tại đơn).",
          minWords: 6,
          sample: "I always listen to music in the evening. My mom usually waters the flowers after work."
        }
      },
      {
        id: "u1_l2",
        title: "Verbs of liking + V-ing",
        tag: "Unit 1 · Bài 2",
        estMin: 10,
        rule: {
          title: "Động từ chỉ sở thích + V-ing",
          formula: [
            "love / like / enjoy / fancy / adore + V-ing",
            "hate / dislike / detest / don't mind + V-ing"
          ],
          note: "Sau các động từ diễn tả yêu – ghét này, ta luôn thêm đuôi -ing vào động từ theo sau (danh động từ). Chú ý: swim → swimming, make → making, write → writing.",
          vnTrap: "Rất hay quên bỏ chữ 'e' câm (sai: makeing → đúng: making) hoặc dùng nguyên mẫu sau 'enjoy' (sai: enjoy play → đúng: enjoy playing).",
          examples: [
            { en: "I enjoy making paper flowers with my friends.", vi: "Mình thích làm hoa giấy cùng các bạn." },
            { en: "Nam hates getting up early in winter.", vi: "Nam ghét dậy sớm vào mùa đông." }
          ]
        },
        grammar: [
          {
            id: "u1l2_g1", type: "mcq",
            prompt: "Do you fancy _____ to the art museum this Saturday?",
            options: ["go", "going", "to go", "went"],
            answer: 1,
            explain: "Sau 'fancy' (thích) luôn dùng động từ đuôi -ing → 'going'."
          },
          {
            id: "u1l2_g2", type: "mcq",
            prompt: "My little brother enjoys _____ photos of butterflies.",
            options: ["take", "takeing", "taking", "takes"],
            answer: 2,
            explain: "Sau 'enjoy' + V-ing. Động từ 'take' tận cùng bằng 'e' câm nên bỏ 'e' trước khi thêm '-ing' → 'taking'."
          },
          {
            id: "u1l2_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "Anna {e0:loves} {e1:swim} in {e2:the sea} during {e3:summer}.",
            wrongKey: "e1",
            fix: "swimming",
            explain: "Sau 'loves' cần V-ing; 'swim' gấp đôi phụ âm 'm' thành 'swimming'."
          },
          {
            id: "u1l2_g4", type: "order",
            prompt: "Xếp các thẻ từ thành câu đúng:",
            words: ["reading", "books", "My", "loves", "comic", "free", "in", "her", "time.", "sister"],
            solution: ["My", "sister", "loves", "reading", "comic", "books", "in", "her", "free", "time."],
            vi: "Chị/em gái mình thích đọc truyện tranh lúc rảnh."
          },
          {
            id: "u1l2_g5", type: "fill",
            prompt: "Chọn dạng đúng của động từ điền vào chỗ trống:",
            sentence: "I don't mind _____ the dishes after dinner.",
            bank: ["wash", "washing", "washes", "washed"],
            answer: "washing",
            explain: "Sau 'don't mind' (không ngại) luôn dùng V-ing → 'washing'."
          },
          {
            id: "u1l2_g6", type: "mcq",
            prompt: "They dislike _____ in noisy places.",
            options: ["study", "studying", "studies", "to study"],
            answer: 1,
            explain: "Sau 'dislike' dùng V-ing → 'studying'."
          }
        ],
        listening: [
          {
            id: "u1l2_li1",
            audio: "I adore painting portraits, but I hate cleaning my brushes.",
            question: "Người nói THÍCH làm việc nào?",
            options: ["Vẽ tranh chân dung (painting portraits)", "Rửa cọ vẽ (cleaning brushes)", "Chụp ảnh (taking photos)"],
            answer: 0,
            explain: "'adore' nghĩa là rất thích → 'painting portraits'."
          },
          {
            id: "u1l2_li2",
            audio: "She doesn't enjoy playing football, she prefers jogging in the park.",
            question: "Cấu trúc ngữ pháp nào xuất hiện sau 'enjoy'?",
            options: ["play (nguyên mẫu)", "playing (V-ing)", "played (V-ed)"],
            answer: 1,
            explain: "Sau 'enjoy' luôn là V-ing: 'playing'."
          }
        ],
        speaking: [
          { en: "I enjoy listening to soft music when I study.", vi: "Mình thích nghe nhạc nhẹ khi học bài." },
          { en: "Do you like collecting cute notebooks?", vi: "Cậu có thích sưu tầm sổ tay dễ thương không?" }
        ],
        reading: {
          title: "Our Hobby Club",
          html: "In our school club, everyone has a special hobby. Linh loves <mark class='g-hi'>knitting</mark> warm scarves. Khoa enjoys <mark class='g-hi'>building</mark> cardboard models. I fancy <mark class='g-hi'>writing</mark> short stories, and we all hate <mark class='g-hi'>wasting</mark> our free time on boring apps.",
          vi: "Trong câu lạc bộ trường, ai cũng có một sở thích riêng. Linh thích đan khăn ấm. Khoa thích làm mô hình bìa cứng. Mình thích viết truyện ngắn, và cả nhóm đều ghét lãng phí thời gian rảnh vào những app nhàm chán.",
          question: "What does Linh love doing?",
          options: ["Building models", "Knitting warm scarves", "Writing stories"],
          answer: 1,
          explain: "Câu 2 ghi rõ: 'Linh loves knitting warm scarves'."
        },
        writing: {
          prompt: "Viết 1–2 câu nói về 1 việc em rất thích (love/enjoy + V-ing) và 1 việc em không thích (hate/dislike + V-ing).",
          minWords: 6,
          sample: "I love drawing pastel flowers in my diary. I hate waking up late on Monday morning."
        }
      },
      {
        id: "u1_l3",
        title: "Simple Sentences – Câu đơn",
        tag: "Unit 1 · Bài 3",
        estMin: 10,
        rule: {
          title: "Câu đơn (Simple Sentences)",
          formula: [
            "S + V  (ví dụ: We read.)",
            "S + V + O  (ví dụ: She reads books.)",
            "S + V + O + A  (trạng ngữ chỉ nơi chốn/thời gian)"
          ],
          note: "Một câu đơn chỉ có 1 chủ ngữ chính (có thể ghép bằng 'and') và 1 vị ngữ diễn đạt một ý trọn vẹn. Trạng ngữ thời gian thường đặt ở cuối câu (hoặc đầu câu có dấu phẩy).",
          vnTrap: "Đặt trạng ngữ nơi chốn và thời gian ngược thứ tự. Mẹo nhớ: NƠI CHỐN trước → THỜI GIAN sau (Place before Time).",
          examples: [
            { en: "My classmates play badminton in the yard every afternoon.", vi: "Các bạn cùng lớp chơi cầu lông ở sân mỗi buổi chiều." },
            { en: "Minh and Hoa collect old coins.", vi: "Minh và Hoa sưu tầm tiền xu cũ." }
          ]
        },
        grammar: [
          {
            id: "u1l3_g1", type: "mcq",
            prompt: "Câu nào dưới đây là một CÂU ĐƠN (Simple sentence) đúng ngữ pháp?",
            options: [
              "Because she likes reading.",
              "My sister bakes cookies every Sunday.",
              "She likes art, and he likes music, because it's fun."
            ],
            answer: 1,
            explain: "'My sister bakes cookies every Sunday.' có đầy đủ 1 chủ ngữ (My sister) + 1 động từ (bakes) + tân ngữ + trạng ngữ, diễn đạt 1 ý trọn vẹn."
          },
          {
            id: "u1l3_g2", type: "mcq",
            prompt: "Chọn câu có thứ tự NƠI CHỐN – THỜI GIAN đúng nhất:",
            options: [
              "We practice dancing every Friday in the studio.",
              "We practice dancing in the studio every Friday.",
              "We in the studio practice dancing every Friday."
            ],
            answer: 1,
            explain: "Quy tắc Place before Time: 'in the studio' (nơi chốn) đứng trước 'every Friday' (thời gian)."
          },
          {
            id: "u1l3_g3", type: "order",
            prompt: "Xếp thành một câu đơn hoàn chỉnh:",
            words: ["the", "park", "every", "morning.", "runs", "in", "My", "dad"],
            solution: ["My", "dad", "runs", "in", "the", "park", "every", "morning."],
            vi: "Bố mình chạy bộ ở công viên mỗi buổi sáng."
          },
          {
            id: "u1l3_g4", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "Lan {e0:and Mai} {e1:goes} to {e2:the library} {e3:on Saturdays}.",
            wrongKey: "e1",
            fix: "go",
            explain: "Chủ ngữ kép 'Lan and Mai' là số nhiều (2 người) → động từ phải là 'go', không thêm '-es'."
          },
          {
            id: "u1l3_g5", type: "fill",
            prompt: "Chọn giới từ đúng chỉ thời gian/nơi chốn:",
            sentence: "She makes handmade cards _____ her desk in the evening.",
            bank: ["at", "in", "on", "to"],
            answer: "at",
            explain: "Ngồi làm việc tại bàn học dùng cụm cố định 'at her desk'."
          }
        ],
        listening: [
          {
            id: "u1l3_li1",
            audio: "My friends and I ride our bikes along the river every weekend.",
            question: "Chủ ngữ của câu vừa nghe là gì?",
            options: ["My friends", "My friends and I (số nhiều)", "The river"],
            answer: 1,
            explain: "Chủ ngữ gồm cả 'My friends and I' → động từ 'ride' không thêm -s."
          },
          {
            id: "u1l3_li2",
            audio: "Nam reads science magazines in the school library after class.",
            question: "Cụm từ nào chỉ NƠI CHỐN?",
            options: ["science magazines", "in the school library", "after class"],
            answer: 1,
            explain: "'in the school library' (ở thư viện trường) đứng trước 'after class' (thời gian)."
          }
        ],
        speaking: [
          { en: "We play chess in the classroom after school.", vi: "Chúng mình chơi cờ vua trong lớp sau giờ học." },
          { en: "My mom and I cook dinner together on Sundays.", vi: "Mẹ và mình nấu bữa tối cùng nhau vào các ngày Chủ nhật." }
        ],
        reading: {
          title: "A Simple Happy Afternoon",
          html: "<mark class='g-hi'>Every Saturday</mark>, Trang finishes her homework early. Then <mark class='g-hi'>she plays the piano</mark> <mark class='g-hi'>in her bedroom</mark>. Her younger brother <mark class='g-hi'>draws animals</mark> beside her. They share snacks and smile happily.",
          vi: "Mỗi thứ Bảy, Trang làm xong bài sớm. Sau đó bạn ấy chơi đàn piano trong phòng ngủ. Em trai vẽ các con vật bên cạnh. Hai chị em chia nhau đồ ăn vặt và cười vui vẻ.",
          question: "Where does Trang play the piano?",
          options: ["In the garden", "In her bedroom", "At school"],
          answer: 1,
          explain: "Bài đọc ghi rõ: 'in her bedroom'."
        },
        writing: {
          prompt: "Viết 1 câu đơn mô tả một hoạt động của em theo mẫu: Ai + làm gì + ở đâu + khi nào.",
          minWords: 6,
          sample: "I practice English in my room every evening."
        }
      }
    ]
  },
  {
    id: "u2",
    code: "Unit 2",
    title: "Healthy Living",
    viTitle: "Sống khoẻ",
    accent: "#7B61B8",
    lessons: [
      {
        id: "u2_l1",
        title: "Healthy Habits & Frequency Adverbs",
        tag: "Unit 2 · Bài 1",
        estMin: 10,
        rule: {
          title: "Vị trí Trạng từ chỉ tần suất",
          formula: [
            "S + always/usually/often/sometimes/rarely/never + V thường",
            "S + am/is/are + always/usually/... + tính từ/danh từ"
          ],
          note: "Trạng từ tần suất đứng TRƯỚC động từ thường (I always drink water) nhưng đứng SAU động từ 'to be' (She is always cheerful).",
          vnTrap: "Đặt trạng từ trước 'is/am/are' (sai: He always is tired → đúng: He is always tired).",
          examples: [
            { en: "You should always put on suncream outdoors.", vi: "Bạn luôn nên thoa kem chống nắng khi ra ngoài trời." },
            { en: "My teacher is never late for class.", vi: "Cô giáo mình không bao giờ đến lớp muộn." }
          ]
        },
        grammar: [
          {
            id: "u2l1_g1", type: "mcq",
            prompt: "Chọn câu đặt trạng từ tần suất ĐÚNG:",
            options: [
              "She drinks always enough water.",
              "She always drinks enough water.",
              "Always she drinks enough water."
            ],
            answer: 1,
            explain: "Trạng từ tần suất 'always' đứng ngay TRƯỚC động từ thường 'drinks'."
          },
          {
            id: "u2l1_g2", type: "mcq",
            prompt: "Mai _____ cheerful after morning exercise.",
            options: ["always is", "is always", "are always", "always are"],
            answer: 1,
            explain: "Với động từ 'to be' (is), trạng từ 'always' đứng SAU 'is' → 'is always'."
          },
          {
            id: "u2l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "We {e0:never are} {e1:bored} when we {e2:cycle} {e3:around the lake}.",
            wrongKey: "e0",
            fix: "are never",
            explain: "'never' phải đứng SAU động từ 'to be' → 'We are never bored'."
          },
          {
            id: "u2l1_g4", type: "order",
            prompt: "Xếp các thẻ từ thành câu đúng:",
            words: ["rarely", "fast", "food.", "eats", "sister", "My"],
            solution: ["My", "sister", "rarely", "eats", "fast", "food."],
            vi: "Chị mình hiếm khi ăn đồ ăn nhanh."
          },
          {
            id: "u2l1_g5", type: "fill",
            prompt: "Chọn trạng từ hợp nghĩa nhất (0% tần suất):",
            sentence: "He _____ forgets to brush his teeth before sleeping.",
            bank: ["always", "usually", "never", "often"],
            answer: "never",
            explain: "0% tần suất (không bao giờ) là 'never'."
          }
        ],
        listening: [
          {
            id: "u2l1_li1",
            audio: "I usually wear a hat and lip balm when it is sunny.",
            question: "Trạng từ tần suất bạn nghe được đứng ở vị trí nào?",
            options: ["Trước động từ thường 'wear'", "Sau 'is sunny'", "Cuối câu"],
            answer: 0,
            explain: "'I usually wear' — 'usually' đứng trước động từ thường 'wear'."
          },
          {
            id: "u2l1_li2",
            audio: "She is always full of energy in the morning.",
            question: "Vì sao 'always' đứng sau 'is'?",
            options: ["Vì 'is' là động từ to be", "Vì 'morning' ở cuối câu", "Vì là câu hỏi"],
            answer: 0,
            explain: "Quy tắc: trạng từ tần suất đứng SAU động từ 'to be' (am/is/are)."
          }
        ],
        speaking: [
          { en: "I always wash my face with cool water.", vi: "Mình luôn rửa mặt bằng nước mát." },
          { en: "He is never stressed because he sleeps well.", vi: "Bạn ấy không bao giờ căng thẳng vì ngủ ngon." }
        ],
        reading: {
          title: "Stay Glowing Every Day",
          html: "Healthy students keep simple habits. They <mark class='g-hi'>always eat</mark> breakfast and <mark class='g-hi'>often drink</mark> fresh water. They <mark class='g-hi'>rarely stay up</mark> late, so they <mark class='g-hi'>are always</mark> bright and focused in class.",
          vi: "Học sinh khoẻ mạnh giữ những thói quen đơn giản. Các bạn luôn ăn sáng và thường uống nước sạch. Các bạn hiếm khi thức khuya nên luôn tươi tỉnh và tập trung trên lớp.",
          question: "Why are they bright and focused in class?",
          options: ["Because they rarely stay up late.", "Because they drink soft drinks.", "Because they skip breakfast."],
          answer: 0,
          explain: "Bài đọc viết: 'They rarely stay up late, so they are always bright and focused'."
        },
        writing: {
          prompt: "Viết 1–2 câu nói về thói quen giữ sức khoẻ của em có dùng 'always', 'usually' hoặc 'never'.",
          minWords: 6,
          sample: "I usually drink lots of water at school. I am never late for morning exercise."
        }
      },
      {
        id: "u2_l2",
        title: "Should / Shouldn't – Lời khuyên",
        tag: "Unit 2 · Bài 2",
        estMin: 10,
        rule: {
          title: "Động từ khuyết thiếu Should / Shouldn't",
          formula: [
            "S + should + V (nguyên mẫu)  → khuyên NÊN làm",
            "S + shouldn't + V (nguyên mẫu)  → khuyên KHÔNG NÊN làm"
          ],
          note: "Dùng để đưa lời khuyên nhẹ nhàng, lịch sự. Mọi chủ ngữ (I/you/he/she/they) đều dùng 'should' giống nhau, KHÔNG thêm -s và KHÔNG có 'to'.",
          vnTrap: "Rất hay chèn 'to' sau should (sai: You should to sleep → đúng: You should sleep).",
          examples: [
            { en: "You should wear suncream to avoid sunburn.", vi: "Bạn nên thoa kem chống nắng để tránh cháy nắng." },
            { en: "You shouldn't spend too much time on screens.", vi: "Bạn không nên dành quá nhiều thời gian nhìn màn hình." }
          ]
        },
        grammar: [
          {
            id: "u2l2_g1", type: "mcq",
            prompt: "You look tired. You _____ go to bed early tonight.",
            options: ["should", "shoulds", "should to", "shouldn't"],
            answer: 0,
            explain: "Khuyên nên nghỉ ngơi: 'should' + V nguyên mẫu ('go'), không thêm '-s' hay 'to'."
          },
          {
            id: "u2l2_g2", type: "mcq",
            prompt: "She has chapped lips. She _____ use lip balm.",
            options: ["shouldn't", "should", "is should", "does should"],
            answer: 1,
            explain: "Bị nứt môi → lời khuyên hợp lý là NÊN dùng son dưỡng ('should use')."
          },
          {
            id: "u2l2_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "Children {e0:shouldn't} {e1:to eat} too many {e2:sweets} {e3:at night}.",
            wrongKey: "e1",
            fix: "eat",
            explain: "Sau động từ khuyết thiếu 'shouldn't' không dùng 'to' → chỉ giữ 'eat'."
          },
          {
            id: "u2l2_g4", type: "order",
            prompt: "Xếp thành câu lời khuyên đúng:",
            words: ["more", "eat", "vegetables.", "fresh", "should", "You"],
            solution: ["You", "should", "eat", "more", "fresh", "vegetables."],
            vi: "Bạn nên ăn thêm nhiều rau củ tươi."
          },
          {
            id: "u2l2_g5", type: "fill",
            prompt: "Chọn từ thích hợp điền vào chỗ trống:",
            sentence: "It's very cold today. You _____ go out without a jacket.",
            bank: ["should", "shouldn't", "do", "don't"],
            answer: "shouldn't",
            explain: "Trời lạnh → khuyên KHÔNG NÊN ra ngoài thiếu áo khoác ('shouldn't')."
          }
        ],
        listening: [
          {
            id: "u2l2_li1",
            audio: "If you have acne, you shouldn't touch your face with dirty hands.",
            question: "Câu này khuyên điều gì?",
            options: ["Không nên chạm tay bẩn lên mặt", "Nên rửa mặt bằng nước nóng", "Không nên đi học"],
            answer: 0,
            explain: "'shouldn't touch your face with dirty hands'."
          },
          {
            id: "u2l2_li2",
            audio: "We should exercise for thirty minutes every day to stay fit.",
            question: "Động từ đứng ngay sau 'should' là gì?",
            options: ["exercise (nguyên mẫu)", "to exercise", "exercising"],
            answer: 0,
            explain: "'should' + động từ nguyên mẫu không 'to': 'exercise'."
          }
        ],
        speaking: [
          { en: "You should drink warm water when you have a sore throat.", vi: "Bạn nên uống nước ấm khi bị đau họng." },
          { en: "We shouldn't read books in dim light.", vi: "Chúng ta không nên đọc sách nơi thiếu ánh sáng." }
        ],
        reading: {
          title: "Mira's Health Tip",
          html: "Exam week is coming! You <mark class='g-hi'>should plan</mark> short study breaks every hour. You <mark class='g-hi'>should drink</mark> water and stretch your shoulders. Remember: you <mark class='g-hi'>shouldn't stay up</mark> all night before a test!",
          vi: "Tuần thi sắp tới rồi! Bạn nên lên lịch nghỉ ngắn sau mỗi giờ học. Bạn nên uống nước và vươn vai. Nhớ nhé: không nên thức trắng cả đêm trước ngày kiểm tra!",
          question: "What should you NOT do before a test?",
          options: ["Drink water", "Plan short breaks", "Stay up all night"],
          answer: 2,
          explain: "Bài đọc khuyên: 'you shouldn't stay up all night before a test'."
        },
        writing: {
          prompt: "Viết 1 lời khuyên dùng 'should' và 1 lời khuyên dùng 'shouldn't' cho một người bạn đang mệt mỏi.",
          minWords: 7,
          sample: "You should take a short rest and drink warm milk. You shouldn't play games late tonight."
        }
      },
      {
        id: "u2_l3",
        title: "So vs. Because (Liên từ chỉ nguyên nhân – kết quả)",
        tag: "Unit 2 · Bài 3",
        estMin: 10,
        rule: {
          title: "Phân biệt Because & So",
          formula: [
            "Because + NGUYÊN NHÂN  (vì / bởi vì)",
            "..., so + KẾT QUẢ  (vì vậy / cho nên)"
          ],
          note: "Nhớ mẹo: 'Because' mở đầu vế lý do; 'so' có dấu phẩy đứng trước và mở đầu vế kết quả. Trong tiếng Anh, KHÔNG dùng đồng thời cả 'because' và 'so' trong cùng 1 câu!",
          vnTrap: "Dịch từng chữ từ tiếng Việt 'Vì... nên...' (sai: Because I was tired, so I slept → đúng: chọn 1 trong 2!).",
          examples: [
            { en: "She puts on suncream because it is very sunny.", vi: "Bạn ấy thoa kem chống nắng vì trời rất nắng." },
            { en: "It is very sunny, so she puts on suncream.", vi: "Trời rất nắng, nên bạn ấy thoa kem chống nắng." }
          ]
        },
        grammar: [
          {
            id: "u2l3_g1", type: "mcq",
            prompt: "I ate too much ice cream, _____ I have a sore throat.",
            options: ["because", "so", "but", "or"],
            answer: 1,
            explain: "Vế sau là KẾT QUẢ ('bị đau họng') và có dấu phẩy phía trước → dùng 'so'."
          },
          {
            id: "u2l3_g2", type: "mcq",
            prompt: "Trang feels healthy _____ she walks to school every day.",
            options: ["so", "because", "although", "and"],
            answer: 1,
            explain: "Vế sau nêu NGUYÊN NHÂN ('vì bạn ấy đi bộ đi học mỗi ngày') → dùng 'because'."
          },
          {
            id: "u2l3_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ THỪA / SAI trong câu sau:",
            sentence: "Because {e0:it rained} {e1:heavily}, {e2:so} we stayed {e3:at home}.",
            wrongKey: "e2",
            fix: "(bỏ 'so')",
            explain: "Đã có 'Because' ở đầu câu thì KHÔNG được dùng thêm 'so' ở giữa câu!"
          },
          {
            id: "u2l3_g4", type: "order",
            prompt: "Xếp thành câu có 'because' đúng:",
            words: ["happy", "because", "is", "she", "slept", "well.", "Mai"],
            solution: ["Mai", "is", "happy", "because", "she", "slept", "well."],
            vi: "Mai rất vui vì bạn ấy đã ngủ ngon."
          },
          {
            id: "u2l3_g5", type: "fill",
            prompt: "Chọn liên từ đúng:",
            sentence: "He stayed inside all afternoon _____ he had a sunburn.",
            bank: ["so", "because", "but", "and"],
            answer: "because",
            explain: "'he had a sunburn' là lý do → dùng 'because'."
          }
        ],
        listening: [
          {
            id: "u2l3_li1",
            audio: "My eyes feel dry, so I'm going to rest for ten minutes.",
            question: "Từ nối nào báo hiệu vế sau là KẾT QUẢ?",
            options: ["so", "because", "dry"],
            answer: 0,
            explain: "'so' nối nguyên nhân 'eyes feel dry' với kết quả 'rest for ten minutes'."
          },
          {
            id: "u2l3_li2",
            audio: "We bring water bottles because sports day is really hot.",
            question: "Vì sao các bạn ấy mang bình nước?",
            options: ["Vì ngày hội thể thao rất nóng", "Vì trời mưa", "Vì quên ở nhà"],
            answer: 0,
            explain: "Vế sau 'because' giải thích lý do: 'sports day is really hot'."
          }
        ],
        speaking: [
          { en: "I sleep early because I want to feel fresh tomorrow.", vi: "Mình ngủ sớm vì muốn sáng mai thật tỉnh táo." },
          { en: "It's sunny outside, so don't forget your hat.", vi: "Bên ngoài trời nắng, nên đừng quên mũ nhé." }
        ],
        reading: {
          title: "A Smart Choice",
          html: "Last summer, Minh forgot his cap, <mark class='g-hi'>so</mark> he got a mild sunburn. This year, he is careful <mark class='g-hi'>because</mark> he remembers that day. He carries a small bottle of water and suncream everywhere.",
          vi: "Hè năm ngoái Minh quên mũ nên bị cháy nắng nhẹ. Năm nay bạn ấy cẩn thận hơn vì nhớ lần đó, luôn mang theo chai nước nhỏ và kem chống nắng.",
          question: "Why is Minh careful this year?",
          options: ["Because he remembers last summer's sunburn.", "Because he loves rain.", "Because he lost his cap."],
          answer: 0,
          explain: "Bài đọc nêu rõ nguyên nhân sau 'because': 'he remembers that day'."
        },
        writing: {
          prompt: "Viết 1 câu dùng 'because' hoặc 'so' về một việc em làm hôm nay.",
          minWords: 6,
          sample: "I drank warm tea because the weather was cool this morning."
        }
      }
    ]
  },
  {
    id: "u3",
    code: "Unit 3",
    title: "Community Service",
    viTitle: "Cộng đồng",
    accent: "#C9972C",
    lessons: [
      {
        id: "u3_l1",
        title: "Past Simple – Quá khứ đơn (Động từ có quy tắc)",
        tag: "Unit 3 · Bài 1",
        estMin: 10,
        rule: {
          title: "Quá khứ đơn (V-ed) & Cách thêm -ed",
          formula: [
            "Khẳng định: S + V-ed  (collect → collected, plant → planted)",
            "Phủ định: S + didn't + V (nguyên mẫu)",
            "Nghi vấn: Did + S + V (nguyên mẫu)?"
          ],
          note: "Dùng cho hành động đã xảy ra và kết thúc trong quá khứ. Dấu hiệu: yesterday, last week/month, two days ago, in 2025.",
          vnTrap: "Vẫn giữ đuôi -ed sau 'didn't' hoặc 'Did' (sai: Did you planted? → đúng: Did you plant?).",
          examples: [
            { en: "We planted ten young trees last Sunday.", vi: "Chúng mình đã trồng 10 cây non Chủ nhật trước." },
            { en: "They didn't litter in the park.", vi: "Họ đã không xả rác ở công viên." }
          ]
        },
        grammar: [
          {
            id: "u3l1_g1", type: "mcq",
            prompt: "Last weekend, our class _____ the street near our school.",
            options: ["clean", "cleaned", "cleans", "cleaning"],
            answer: 1,
            explain: "'Last weekend' → quá khứ đơn → 'clean' thêm '-ed' thành 'cleaned'."
          },
          {
            id: "u3l1_g2", type: "mcq",
            prompt: "Did Nam _____ old books to the library yesterday?",
            options: ["donated", "donates", "donate", "donating"],
            answer: 2,
            explain: "Trong câu hỏi đã có trợ động từ 'Did', động từ chính trở về nguyên mẫu → 'donate'."
          },
          {
            id: "u3l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "She {e0:didn't} {e1:helped} the {e2:elderly} woman {e3:last Monday}.",
            wrongKey: "e1",
            fix: "help",
            explain: "Sau 'didn't' phải dùng động từ nguyên mẫu 'help', bỏ '-ed'."
          },
          {
            id: "u3l1_g4", type: "order",
            prompt: "Xếp thành câu quá khứ đơn đúng:",
            words: ["collected", "plastic", "We", "bottles", "yesterday."],
            solution: ["We", "collected", "plastic", "bottles", "yesterday."],
            vi: "Hôm qua chúng mình đã thu gom chai nhựa."
          },
          {
            id: "u3l1_g5", type: "fill",
            prompt: "Chọn dạng đúng của động từ 'study':",
            sentence: "Lan _____ hard for her English test two days ago.",
            bank: ["study", "studyed", "studied", "studies"],
            answer: "studied",
            explain: "Động từ tận cùng bằng phụ âm + 'y' → đổi 'y' thành 'i' rồi thêm '-ed' → 'studied'."
          }
        ],
        listening: [
          {
            id: "u3l1_li1",
            audio: "Yesterday we painted the old wooden benches in the community park.",
            question: "Hành động 'painted' diễn ra khi nào?",
            options: ["Hôm qua (quá khứ)", "Hằng ngày (hiện tại)", "Ngày mai (tương lai)"],
            answer: 0,
            explain: "'Yesterday' và đuôi '-ed' cho biết việc đã hoàn tất hôm qua."
          },
          {
            id: "u3l1_li2",
            audio: "He didn't watch TV because he volunteered at the nursing home.",
            question: "Cậu ấy đã làm gì?",
            options: ["Đi tình nguyện ở viện dưỡng lão", "Xem TV cả buổi", "Chơi game ở nhà"],
            answer: 0,
            explain: "'he volunteered at the nursing home'."
          }
        ],
        speaking: [
          { en: "We cleaned up the playground last Saturday morning.", vi: "Chúng mình đã dọn dẹp sân chơi sáng thứ Bảy trước." },
          { en: "Did you recycle those plastic bottles yesterday?", vi: "Hôm qua cậu có tái chế mấy chai nhựa đó không?" }
        ],
        reading: {
          title: "Green Sunday",
          html: "Last Sunday, Mira's class <mark class='g-hi'>visited</mark> a small park. They <mark class='g-hi'>picked up</mark> litter and <mark class='g-hi'>planted</mark> colourful flowers. Nobody <mark class='g-hi'>complained</mark> about the heat; everyone smiled and felt proud.",
          vi: "Chủ nhật trước, lớp Mira đến một công viên nhỏ. Các bạn nhặt rác và trồng hoa rực rỡ. Không ai than nóng cả; ai cũng cười và tự hào.",
          question: "When did the class visit the park?",
          options: ["Next Sunday", "Last Sunday", "Every Monday"],
          answer: 1,
          explain: "Câu đầu ghi rõ: 'Last Sunday'."
        },
        writing: {
          prompt: "Viết 1–2 câu kể về một việc tốt em đã làm tuần trước (dùng động từ thêm -ed).",
          minWords: 6,
          sample: "Last week, I helped my mom clean the living room. I also watered our garden."
        }
      },
      {
        id: "u3_l2",
        title: "Past Simple – Động từ bất quy tắc (V2)",
        tag: "Unit 3 · Bài 2",
        estMin: 10,
        rule: {
          title: "Động từ bất quy tắc hay gặp (Unit 3)",
          formula: [
            "give → gave  |  buy → bought  |  bring → brought",
            "go → went  |  make → made  |  do → did  |  take → took"
          ],
          note: "Động từ bất quy tắc KHÔNG thêm -ed ở thể khẳng định (phải nhớ dạng V2). Nhưng khi sang phủ định (didn't + V) hoặc câu hỏi (Did + S + V?) vẫn quay về V nguyên mẫu!",
          vnTrap: "Thêm -ed nhầm vào động từ bất quy tắc (sai: goed, buyed, gived → đúng: went, bought, gave).",
          examples: [
            { en: "We gave warm clothes to children in the village.", vi: "Chúng mình đã tặng quần áo ấm cho trẻ em trong làng." },
            { en: "Did you buy gifts? — Yes, I bought three books.", vi: "Cậu có mua quà không? — Có, mình đã mua ba quyển sách." }
          ]
        },
        grammar: [
          {
            id: "u3l2_g1", type: "mcq",
            prompt: "Yesterday afternoon, our group _____ to the elderly centre.",
            options: ["go", "goed", "went", "gone"],
            answer: 2,
            explain: "Quá khứ đơn của 'go' là động từ bất quy tắc 'went'."
          },
          {
            id: "u3l2_g2", type: "mcq",
            prompt: "They _____ homemade cakes for the charity fair last week.",
            options: ["maked", "made", "make", "making"],
            answer: 1,
            explain: "Quá khứ đơn của 'make' là 'made'."
          },
          {
            id: "u3l2_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "Lan {e0:buyed} some {e1:notebooks} and {e2:pencils} for {e3:the kids}.",
            wrongKey: "e0",
            fix: "bought",
            explain: "'buy' là động từ bất quy tắc, quá khứ là 'bought' (không phải 'buyed')."
          },
          {
            id: "u3l2_g4", type: "order",
            prompt: "Xếp thành câu quá khứ đơn đúng:",
            words: ["gave", "fruit", "She", "her", "neighbours.", "to"],
            solution: ["She", "gave", "fruit", "to", "her", "neighbours."],
            vi: "Bạn ấy đã biếu hoa quả cho hàng xóm."
          },
          {
            id: "u3l2_g5", type: "fill",
            prompt: "Chọn dạng quá khứ đúng của 'take':",
            sentence: "We _____ lots of happy photos during the volunteer trip.",
            bank: ["take", "taked", "took", "taken"],
            answer: "took",
            explain: "Quá khứ đơn của 'take' là 'took'."
          }
        ],
        listening: [
          {
            id: "u3l2_li1",
            audio: "She brought warm blankets and gave them to the seniors.",
            question: "Hai động từ quá khứ bất quy tắc trong câu là gì?",
            options: ["brought / gave", "bring / give", "warm / seniors"],
            answer: 0,
            explain: "'brought' (từ bring) và 'gave' (từ give)."
          },
          {
            id: "u3l2_li2",
            audio: "Did they go by bus? No, they went by bicycle.",
            question: "Vì sao câu trước dùng 'go' nhưng câu sau dùng 'went'?",
            options: ["Câu hỏi có 'Did' nên về nguyên mẫu; câu khẳng định chia V2", "Cả hai đều là hiện tại", "Do từ 'bus' đứng sau"],
            answer: 0,
            explain: "Có 'Did' → V nguyên mẫu ('go'); khẳng định → V2 ('went')."
          }
        ],
        speaking: [
          { en: "We bought some apples and gave them to our teacher.", vi: "Chúng mình đã mua vài quả táo và tặng cô giáo." },
          { en: "I went to the book fair and made new friends.", vi: "Mình đã đi hội sách và kết thêm bạn mới." }
        ],
        reading: {
          title: "Gifts from the Heart",
          html: "Last month, my friends and I <mark class='g-hi'>made</mark> paper cards and <mark class='g-hi'>bought</mark> storybooks. On Sunday, we <mark class='g-hi'>went</mark> to a community centre and <mark class='g-hi'>gave</mark> them to younger kids. Seeing their smiles <mark class='g-hi'>made</mark> our day!",
          vi: "Tháng trước, mình và các bạn làm thiệp giấy và mua truyện tranh. Chủ nhật chúng mình tới trung tâm cộng đồng và tặng cho các em nhỏ. Nhìn nụ cười của các em khiến ngày hôm đó thật trọn vẹn!",
          question: "What did they buy for the younger kids?",
          options: ["Storybooks", "Toys", "Bicycles"],
          answer: 0,
          explain: "Bài đọc ghi: 'bought storybooks'."
        },
        writing: {
          prompt: "Viết 1–2 câu kể về việc em đã đi đâu hoặc mua/tặng gì gần đây (dùng 2 trong số: went, bought, gave, made, took).",
          minWords: 6,
          sample: "Yesterday I went to the bookstore and bought a cute pen for my friend."
        }
      },
      {
        id: "u3_l3",
        title: "Ôn tổng hợp Unit 1–3 (Mini Checkpoint)",
        tag: "Unit 3 · Bài 3",
        estMin: 10,
        rule: {
          title: "Chìa khoá chọn đúng thì: Hiện tại đơn vs Quá khứ đơn",
          formula: [
            "Hiện tại đơn: every day, usually, often → V(s/es) / don't / doesn't",
            "Quá khứ đơn: yesterday, last ..., ... ago → V2/ed / didn't"
          ],
          note: "Bước 1: Nhìn từ chỉ thời gian (dấu hiệu). Bước 2: Xem là khẳng định, phủ định hay câu hỏi. Bước 3: Kiểm tra động từ có bất quy tắc không!",
          vnTrap: "Không đọc hết câu nên bỏ lỡ dấu hiệu 'yesterday' ở cuối câu.",
          examples: [
            { en: "She usually reads at home, but yesterday she went to the library.", vi: "Bạn ấy thường đọc sách ở nhà, nhưng hôm qua đã đi thư viện." },
            { en: "He enjoys swimming, so he should swim more often.", vi: "Cậu ấy thích bơi, nên cậu ấy nên bơi thường xuyên hơn." }
          ]
        },
        grammar: [
          {
            id: "u3l3_g1", type: "mcq",
            prompt: "Lan usually _____ to school, but yesterday she _____ her bike.",
            options: ["walks / rode", "walked / rides", "walks / rides", "walk / rode"],
            answer: 0,
            explain: "Vế 1 có 'usually' → Hiện tại đơn ('walks'). Vế 2 có 'yesterday' → Quá khứ đơn ('rode', từ 'ride')."
          },
          {
            id: "u3l3_g2", type: "mcq",
            prompt: "My sister enjoys _____ old clothes for charity.",
            options: ["collect", "collecting", "collected", "to collect"],
            answer: 1,
            explain: "Sau 'enjoys' luôn dùng V-ing → 'collecting'."
          },
          {
            id: "u3l3_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "You {e0:should} {e1:drink} more water {e2:because} you {e3:were always} tired.",
            wrongKey: "e3",
            fix: "are always",
            explain: "Lời khuyên hiện tại chung → dùng 'are always' (và nhớ trạng từ tần suất đứng sau 'to be')."
          },
          {
            id: "u3l3_g4", type: "order",
            prompt: "Xếp câu kết hợp thói quen & lý do:",
            words: ["healthy", "she", "exercises", "daily.", "is", "because", "Lan"],
            solution: ["Lan", "is", "healthy", "because", "she", "exercises", "daily."],
            vi: "Lan rất khoẻ mạnh vì bạn ấy tập thể dục hằng ngày."
          },
          {
            id: "u3l3_g5", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "They worked hard all morning, _____ the park looks clean now.",
            bank: ["because", "so", "should", "did"],
            answer: "so",
            explain: "Vế sau nêu KẾT QUẢ ('công viên trông sạch rồi') → dùng 'so'."
          }
        ],
        listening: [
          {
            id: "u3l3_li1",
            audio: "I usually stay home on Fridays, but last Friday I volunteered with my class.",
            question: "Hành động nào xảy ra vào thứ Sáu tuần trước?",
            options: ["Đi tình nguyện cùng lớp (volunteered)", "Ở nhà xem phim", "Đi mua sắm"],
            answer: 0,
            explain: "'last Friday I volunteered with my class'."
          },
          {
            id: "u3l3_li2",
            audio: "We should recycle bottles because plastic harms the environment.",
            question: "Câu nói có sự kết hợp của hai điểm ngữ pháp nào?",
            options: ["should + V và because", "Past Simple và V-ing", "never và so"],
            answer: 0,
            explain: "'should recycle' (lời khuyên) và 'because' (lý do)."
          }
        ],
        speaking: [
          { en: "I usually study at home, but yesterday I studied at the library.", vi: "Mình thường học ở nhà, nhưng hôm qua mình đã học ở thư viện." },
          { en: "You should join our club because it is fun and useful.", vi: "Cậu nên tham gia câu lạc bộ của tụi mình vì rất vui và bổ ích." }
        ],
        reading: {
          title: "Ready for Unit 4!",
          html: "Great job! In Units 1–3, you practiced <mark class='g-hi'>Present Simple</mark>, <mark class='g-hi'>V-ing after liking verbs</mark>, <mark class='g-hi'>should/shouldn't</mark>, <mark class='g-hi'>because/so</mark>, and <mark class='g-hi'>Past Simple</mark>. Yesterday you <mark class='g-hi'>started</mark> a habit; today you <mark class='g-hi'>keep</mark> it glowing!",
          vi: "Giỏi lắm! Qua Unit 1–3, em đã luyện Hiện tại đơn, V-ing sau động từ yêu/ghét, should/shouldn't, because/so và Quá khứ đơn. Hôm qua bắt đầu thói quen; hôm nay tiếp tục giữ lửa nhé!",
          question: "Which tense is used in 'Yesterday you started a habit'?",
          options: ["Present Simple", "Past Simple", "Future Simple"],
          answer: 1,
          explain: "'Yesterday' và 'started' là thì Quá khứ đơn."
        },
        writing: {
          prompt: "Viết 2 câu: 1 câu về sở thích hằng ngày (Present Simple / enjoy + V-ing) và 1 câu về việc em đã làm hôm qua (Past Simple).",
          minWords: 8,
          sample: "I enjoy reading English stories every night. Yesterday I read two pages before sleeping."
        }
      }
    ]
  }
];

/* Lộ trình tương lai (GĐ 3 sẽ nạp đầy đủ bài tập) */
window.GG_ROADMAP_PREVIEW = [
  { code: "Unit 4", title: "Music and Arts", grammar: "Comparisons: (not) as…as, the same as, different from" },
  { code: "Unit 5", title: "Food and Drink", grammar: "Quantifiers: some, any, a lot of, lots of, How many/much" },
  { code: "Unit 6", title: "A Visit to a School", grammar: "Prepositions of time & place: at, in, on" },
  { code: "Unit 7–12", title: "Học kì II (Global Success 7)", grammar: "It (distance), Should, Although/However, Present Cont., Future Simple, Possessive" },
  { code: "A2–B1", title: "Mở rộng & HSG nhẹ", grammar: "Present Perfect, Conditional Type 1, Passive Voice cơ bản, Reported Speech" }
];
