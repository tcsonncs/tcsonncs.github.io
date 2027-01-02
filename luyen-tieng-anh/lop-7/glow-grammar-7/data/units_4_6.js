/* Dữ liệu ngữ pháp & 4 kỹ năng: SGK Tiếng Anh 7 Global Success — Unit 4 đến Unit 6 (đủ Học kì I)
 * 3 Unit × 3 bài học/ngày = 9 buổi học đầy đủ (6 bước/buổi).
 * Kết hợp với units_1_3.js thành trọn bộ HK I: 6 Unit · 18 bài học.
 */
window.GG_UNITS_4_6 = [
  {
    id: "u4",
    code: "Unit 4",
    title: "Music and Arts",
    viTitle: "Âm nhạc & Nghệ thuật",
    accent: "#B85C9E",
    lessons: [
      {
        id: "u4_l1",
        title: "So sánh bằng: (not) as … as",
        tag: "Unit 4 · Bài 1",
        estMin: 10,
        rule: {
          title: "Cấu trúc so sánh bằng & không bằng",
          formula: [
            "Khẳng định: S1 + be + as + adj + as + S2",
            "Phủ định: S1 + be + not + as / so + adj + as + S2"
          ],
          note: "Dùng để so sánh hai người, hai tác phẩm hoặc hai hoạt động ngang nhau (hoặc kém hơn). Tính từ đứng giữa 'as ... as' luôn ở dạng NGUYÊN MẪU (không thêm -er, không dùng more).",
          vnTrap: "Thêm -er vào giữa 'as ... as' (sai: as taller as → đúng: as tall as).",
          examples: [
            { en: "This portrait is as beautiful as that landscape.", vi: "Bức chân dung này đẹp ngang bức phong cảnh kia." },
            { en: "Pop music is not as relaxing as folk music.", vi: "Nhạc pop không thư giãn bằng nhạc dân gian." }
          ]
        },
        grammar: [
          {
            id: "u4l1_g1", type: "mcq",
            prompt: "The film is not _____ interesting as the comic book.",
            options: ["as", "more", "most", "than"],
            answer: 0,
            explain: "Cấu trúc so sánh không bằng: 'not as + adj + as'."
          },
          {
            id: "u4l1_g2", type: "mcq",
            prompt: "Her singing voice is as _____ as a professional singer's.",
            options: ["sweet", "sweeter", "sweetest", "more sweet"],
            answer: 0,
            explain: "Giữa 'as ... as' dùng tính từ nguyên mẫu 'sweet'."
          },
          {
            id: "u4l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "Classical music {e0:isn't} {e1:as louder} {e2:as} {e3:rock music}.",
            wrongKey: "e1",
            fix: "as loud",
            explain: "Giữa 'as ... as' không thêm '-er' → 'as loud as'."
          },
          {
            id: "u4l1_g4", type: "order",
            prompt: "Xếp các thẻ từ thành câu so sánh bằng đúng:",
            words: ["is", "big", "as", "that", "one.", "as", "This", "gallery"],
            solution: ["This", "gallery", "is", "as", "big", "as", "that", "one."],
            vi: "Phòng trưng bày này lớn bằng phòng kia."
          },
          {
            id: "u4l1_g5", type: "fill",
            prompt: "Chọn từ đúng điền vào chỗ trống:",
            sentence: "Playing the guitar is as _____ as playing the piano.",
            bank: ["fun", "more fun", "funner", "than"],
            answer: "fun",
            explain: "Giữa 'as ... as' dùng tính từ nguyên mẫu 'fun'."
          }
        ],
        listening: [
          {
            id: "u4l1_li1",
            audio: "My painting isn't as colourful as Lan's painting, but I still love it.",
            question: "Bức tranh nào nhiều màu sắc hơn?",
            options: ["Tranh của Lan", "Tranh của người nói", "Hai bức bằng nhau"],
            answer: 0,
            explain: "'isn't as colourful as Lan's' nghĩa là tranh của người nói kém sặc sỡ hơn tranh của Lan."
          },
          {
            id: "u4l1_li2",
            audio: "The violin sounds as soft as a gentle breeze.",
            question: "Từ nào đứng giữa hai chữ 'as'?",
            options: ["soft", "softer", "gentle"],
            answer: 0,
            explain: "Cấu trúc 'as soft as' dùng tính từ nguyên mẫu 'soft'."
          }
        ],
        speaking: [
          { en: "Today's concert is as exciting as last year's show.", vi: "Buổi hoà nhạc hôm nay hào hứng ngang năm ngoái." },
          { en: "Drawing animals is not as hard as I thought.", vi: "Vẽ con vật không khó như mình nghĩ." }
        ],
        reading: {
          title: "Two Great Artworks",
          html: "At the exhibition, Mai saw two paintings. The river scene was <mark class='g-hi'>as bright as</mark> a sunny morning. The mountain painting was <mark class='g-hi'>not as bright as</mark> the river one, but it looked very peaceful.",
          vi: "Tại triển lãm, Mai xem hai bức tranh. Cảnh dòng sông rực rỡ như buổi sáng nắng đẹp. Bức núi không sáng bằng bức sông, nhưng trông rất yên bình.",
          question: "Which painting looked brighter?",
          options: ["The river scene", "The mountain painting", "Neither"],
          answer: 0,
          explain: "Bài đọc viết: 'The mountain painting was not as bright as the river one'."
        },
        writing: {
          prompt: "Viết 1 câu so sánh hai bài hát, bộ phim hoặc môn học bằng '(not) as ... as'.",
          minWords: 6,
          sample: "Music class is as fun as Art class for me."
        }
      },
      {
        id: "u4_l2",
        title: "Like / Different from / The same as",
        tag: "Unit 4 · Bài 2",
        estMin: 10,
        rule: {
          title: "So sánh giống và khác",
          formula: [
            "the same (N) as + N  → giống hệt nhau",
            "different from + N  → khác với",
            "like + N  → giống như"
          ],
          note: "Lưu ý giới từ đi kèm cố định: 'the same' luôn đi với 'as'; 'different' luôn đi với 'from'.",
          vnTrap: "Nhầm giới từ (sai: different with / different than → chuẩn SGK: different from; sai: the same with → đúng: the same as).",
          examples: [
            { en: "My school bag is the same as yours.", vi: "Cặp sách của mình giống hệt của cậu." },
            { en: "Vietnamese folk music is different from Western rock.", vi: "Nhạc dân gian Việt Nam khác với nhạc rock phương Tây." }
          ]
        },
        grammar: [
          {
            id: "u4l2_g1", type: "mcq",
            prompt: "The đàn bầu is very different _____ a Western guitar.",
            options: ["as", "from", "with", "like"],
            answer: 1,
            explain: "Cụm cố định trong SGK: 'different from' (khác với)."
          },
          {
            id: "u4l2_g2", type: "mcq",
            prompt: "Your music taste is the same _____ mine!",
            options: ["from", "as", "than", "with"],
            answer: 1,
            explain: "Cụm cố định: 'the same as' (giống hệt với)."
          },
          {
            id: "u4l2_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "Her costume {e0:looks} {e1:different} {e2:as} the other {e3:dancers'}.",
            wrongKey: "e2",
            fix: "from",
            explain: "Sau 'different' phải dùng giới từ 'from', không dùng 'as'."
          },
          {
            id: "u4l2_g4", type: "order",
            prompt: "Xếp các thẻ từ thành câu đúng:",
            words: ["is", "colour", "same", "the", "as", "Her", "mine.", "dress"],
            solution: ["Her", "dress", "colour", "is", "the", "same", "as", "mine."],
            vi: "Màu váy của bạn ấy giống hệt màu của mình."
          },
          {
            id: "u4l2_g5", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "My brother paints _____ a real artist!",
            bank: ["like", "from", "as", "same"],
            answer: "like",
            explain: "'like + danh từ' nghĩa là 'giống như' (một hoạ sĩ thực thụ)."
          }
        ],
        listening: [
          {
            id: "u4l2_li1",
            audio: "This song sounds just like a lullaby my grandma used to sing.",
            question: "Cấu trúc so sánh nào được dùng trong câu?",
            options: ["like + danh từ", "different from", "the same as"],
            answer: 0,
            explain: "'just like a lullaby' = giống hệt một bài hát ru."
          },
          {
            id: "u4l2_li2",
            audio: "Water puppetry is completely different from modern stage drama.",
            question: "Giới từ nào đi ngay sau 'different'?",
            options: ["from", "as", "to"],
            answer: 0,
            explain: "Cụm chuẩn: 'different from'."
          }
        ],
        speaking: [
          { en: "My favourite singer is the same as my sister's.", vi: "Ca sĩ mình thích giống hệt chị mình." },
          { en: "City life is quite different from life in the countryside.", vi: "Cuộc sống thành phố khá khác với ở quê." }
        ],
        reading: {
          title: "Folk vs. Pop",
          html: "Last weekend, Lan watched a folk show and a pop concert. The folk show was <mark class='g-hi'>different from</mark> the pop concert in costumes and instruments. However, the happy feeling of the audience was <mark class='g-hi'>the same as</mark> before.",
          vi: "Cuối tuần trước, Lan xem cả buổi diễn dân gian lẫn nhạc pop. Buổi diễn dân gian khác nhạc pop về trang phục và nhạc cụ. Tuy nhiên, cảm xúc vui vẻ của khán giả vẫn giống như trước.",
          question: "What stayed the same at both shows?",
          options: ["The costumes", "The instruments", "The happy feeling of the audience"],
          answer: 2,
          explain: "Bài đọc viết: 'the happy feeling of the audience was the same as before'."
        },
        writing: {
          prompt: "Viết 1–2 câu so sánh sở thích của em và bạn thân dùng 'the same as' hoặc 'different from'.",
          minWords: 6,
          sample: "My hobby is the same as my best friend's, but our favourite colours are different from each other."
        }
      },
      {
        id: "u4_l3",
        title: "Ôn tổng hợp Unit 4: So sánh nghệ thuật",
        tag: "Unit 4 · Bài 3",
        estMin: 10,
        rule: {
          title: "Bảng chốt nhanh Unit 4",
          formula: [
            "(not) as + adj + as  → (không) ... bằng",
            "the same as  → giống với   |   different from  → khác với   |   like  → giống như"
          ],
          note: "Phân biệt rõ: 'like' dùng thẳng với danh từ không cần 'the/from/as'; 'same' luôn đi kèm 'the ... as'; 'different' luôn đi kèm 'from'.",
          vnTrap: "Quên 'the' trước 'same' (phải viết: the same as).",
          examples: [
            { en: "This museum ticket is as cheap as a cup of milk tea.", vi: "Vé bảo tàng này rẻ ngang một cốc trà sữa." },
            { en: "Painting with watercolours is different from oil painting.", vi: "Vẽ màu nước khác với vẽ sơn dầu." }
          ]
        },
        grammar: [
          {
            id: "u4l3_g1", type: "mcq",
            prompt: "The new cinema is not _____ crowded as the old one.",
            options: ["as", "from", "like", "same"],
            answer: 0,
            explain: "'not as + adj + as' → chọn 'as'."
          },
          {
            id: "u4l3_g2", type: "mcq",
            prompt: "His drawing style is quite different _____ his teacher's.",
            options: ["as", "from", "like", "than"],
            answer: 1,
            explain: "'different from' là cụm chuẩn."
          },
          {
            id: "u4l3_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "We bought {e0:same} {e1:notebook} {e2:as} {e3:last term}.",
            wrongKey: "e0",
            fix: "the same",
            explain: "Luôn phải có mạo từ 'the' trước 'same': 'the same notebook as'."
          },
          {
            id: "u4l3_g4", type: "order",
            prompt: "Xếp câu hoàn chỉnh:",
            words: ["different", "is", "Oil", "watercolours.", "from", "painting"],
            solution: ["Oil", "painting", "is", "different", "from", "watercolours."],
            vi: "Tranh sơn dầu khác với tranh màu nước."
          },
          {
            id: "u4l3_g5", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "Nam plays chess just _____ his grandfather.",
            bank: ["as", "from", "like", "same"],
            answer: "like",
            explain: "'like + người' = giống như ông cậu ấy."
          }
        ],
        listening: [
          {
            id: "u4l3_li1",
            audio: "My sister's voice is as clear as a bell.",
            question: "Câu này dùng cấu trúc nào?",
            options: ["So sánh bằng as ... as", "So sánh khác different from", "Quá khứ đơn"],
            answer: 0,
            explain: "'as clear as a bell' là so sánh bằng."
          },
          {
            id: "u4l3_li2",
            audio: "Is your new sketchbook the same as mine? No, it is larger.",
            question: "Hai quyển sổ phác thảo có giống nhau không?",
            options: ["Không, quyển mới to hơn", "Có, giống hệt nhau", "Không nhắc tới"],
            answer: 0,
            explain: "'No, it is larger' → không giống nhau."
          }
        ],
        speaking: [
          { en: "This folk song is as sweet as a poem.", vi: "Bài dân ca này ngọt ngào như một bài thơ." },
          { en: "Oil painting is different from pencil sketching.", vi: "Vẽ sơn dầu khác với phác thảo bằng bút chì." }
        ],
        reading: {
          title: "Art Club Day",
          html: "Every member made a poster. Linh's poster looked <mark class='g-hi'>like</mark> a real magazine cover. Khoa's poster was <mark class='g-hi'>the same size as</mark> hers, but his colours were <mark class='g-hi'>different from</mark> everyone else's.",
          vi: "Mỗi thành viên làm một tấm áp phích. Của Linh trông như bìa tạp chí thật. Của Khoa cùng kích thước nhưng màu sắc lại khác hẳn mọi người.",
          question: "Whose poster looked like a magazine cover?",
          options: ["Linh's", "Khoa's", "Mira's"],
          answer: 0,
          explain: "Bài đọc ghi: 'Linh's poster looked like a real magazine cover'."
        },
        writing: {
          prompt: "Viết 1 câu dùng 'as ... as' và 1 câu dùng 'different from' về sở thích nghệ thuật của em.",
          minWords: 8,
          sample: "Listening to music is as relaxing as drawing. Dancing is different from singing."
        }
      }
    ]
  },
  {
    id: "u5",
    code: "Unit 5",
    title: "Food and Drink",
    viTitle: "Đồ ăn & Thức uống",
    accent: "#E07A5F",
    lessons: [
      {
        id: "u5_l1",
        title: "Some / Any / A lot of / Lots of",
        tag: "Unit 5 · Bài 1",
        estMin: 10,
        rule: {
          title: "Lượng từ cơ bản với danh từ đếm được & không đếm được",
          formula: [
            "some: câu khẳng định (và lời mời lịch sự: Would you like some...?)",
            "any: câu phủ định & câu hỏi",
            "a lot of / lots of: dùng được cả N số nhiều & N không đếm được"
          ],
          note: "Danh từ không đếm được (water, milk, sugar, flour, broth, rice) luôn ở dạng SỐ ÍT, không thêm -s.",
          vnTrap: "Dùng 'some' trong câu phủ định (sai: I don't have some milk → đúng: I don't have any milk).",
          examples: [
            { en: "There is some orange juice in the fridge.", vi: "Có một ít nước cam trong tủ lạnh." },
            { en: "We don't have any sugar left.", vi: "Chúng mình không còn chút đường nào." }
          ]
        },
        grammar: [
          {
            id: "u5l1_g1", type: "mcq",
            prompt: "Is there _____ milk in the bottle?",
            options: ["some", "any", "a", "many"],
            answer: 1,
            explain: "Câu hỏi với danh từ không đếm được 'milk' → dùng 'any'."
          },
          {
            id: "u5l1_g2", type: "mcq",
            prompt: "Would you like _____ apple juice?",
            options: ["any", "some", "a", "many"],
            answer: 1,
            explain: "Lời mời lịch sự 'Would you like...?' luôn dùng 'some'."
          },
          {
            id: "u5l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "We {e0:don't} need {e1:some} {e2:extra} {e3:flour}.",
            wrongKey: "e1",
            fix: "any",
            explain: "Câu phủ định ('don't') phải dùng 'any', không dùng 'some'."
          },
          {
            id: "u5l1_g4", type: "order",
            prompt: "Xếp câu đúng với 'a lot of':",
            words: ["are", "lot", "of", "on", "eggs", "table.", "There", "a", "the"],
            solution: ["There", "are", "a", "lot", "of", "eggs", "on", "the", "table."],
            vi: "Có rất nhiều quả trứng trên bàn."
          },
          {
            id: "u5l1_g5", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "My mom bought _____ fresh vegetables at the market.",
            bank: ["any", "some", "a", "an"],
            answer: "some",
            explain: "Câu khẳng định với danh từ số nhiều 'vegetables' → dùng 'some'."
          }
        ],
        listening: [
          {
            id: "u5l1_li1",
            audio: "We have lots of noodles, but we don't have any beef.",
            question: "Nguyên liệu nào đang bị THIẾU?",
            options: ["Thịt bò (beef)", "Mì (noodles)", "Rau (vegetables)"],
            answer: 0,
            explain: "'we don't have any beef'."
          },
          {
            id: "u5l1_li2",
            audio: "Would you like some warm green tea after lunch?",
            question: "Vì sao câu hỏi này vẫn dùng 'some'?",
            options: ["Vì đây là lời mời lịch sự", "Vì đây là câu phủ định", "Vì 'tea' là số nhiều"],
            answer: 0,
            explain: "Lời mời 'Would you like...?' luôn dùng 'some'."
          }
        ],
        speaking: [
          { en: "There is a lot of fresh fruit on the table.", vi: "Có rất nhiều trái cây tươi trên bàn." },
          { en: "Do we have any fish sauce for the recipe?", vi: "Mình còn nước mắm cho công thức này không?" }
        ],
        reading: {
          title: "Making Pancakes",
          html: "Let's check the kitchen! We have <mark class='g-hi'>some</mark> flour and <mark class='g-hi'>a lot of</mark> eggs. Do we have <mark class='g-hi'>any</mark> butter? Oh no, we don't have <mark class='g-hi'>any</mark> butter left—let's buy some!",
          vi: "Kiểm tra bếp nào! Mình có ít bột và rất nhiều trứng. Còn bơ không nhỉ? Ôi hết mất bơ rồi — đi mua thêm chút nhé!",
          question: "What do they need to buy?",
          options: ["Flour", "Eggs", "Butter"],
          answer: 2,
          explain: "Bài đọc ghi: 'we don't have any butter left'."
        },
        writing: {
          prompt: "Viết 1–2 câu kể có gì và không có gì trong tủ lạnh nhà em (dùng 'some', 'a lot of' hoặc 'any').",
          minWords: 6,
          sample: "There is some milk and a lot of fruit in our fridge, but there isn't any ice cream."
        }
      },
      {
        id: "u5_l2",
        title: "How many vs. How much",
        tag: "Unit 5 · Bài 2",
        estMin: 10,
        rule: {
          title: "Hỏi số lượng: How many & How much",
          formula: [
            "How many + N đếm được số nhiều  (apples, eggs, teaspoons)",
            "How much + N không đếm được  (water, rice, sugar, milk)"
          ],
          note: "Khi hỏi giá tiền cũng dùng 'How much' (How much is this bowl of phở?).",
          vnTrap: "Dùng 'How many' với danh từ không đếm được (sai: How many milk → đúng: How much milk).",
          examples: [
            { en: "How many eggs do we need for the cake?", vi: "Mình cần bao nhiêu quả trứng cho chiếc bánh?" },
            { en: "How much sugar should I put in the tea?", vi: "Mình nên cho bao nhiêu đường vào trà?" }
          ]
        },
        grammar: [
          {
            id: "u5l2_g1", type: "mcq",
            prompt: "_____ litres of water do you drink every day?",
            options: ["How much", "How many", "How long", "How often"],
            answer: 1,
            explain: "'litres' có đuôi '-s' (đếm được số nhiều) → dùng 'How many'."
          },
          {
            id: "u5l2_g2", type: "mcq",
            prompt: "_____ flour do we need to make this pizza?",
            options: ["How many", "How much", "How old", "How far"],
            answer: 1,
            explain: "'flour' (bột mì) là danh từ không đếm được → dùng 'How much'."
          },
          {
            id: "u5l2_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "{e0:How many} {e1:pepper} do you {e2:want} in {e3:your soup}?",
            wrongKey: "e0",
            fix: "How much",
            explain: "'pepper' (hạt tiêu) không đếm được → phải hỏi bằng 'How much'."
          },
          {
            id: "u5l2_g4", type: "order",
            prompt: "Xếp câu hỏi đúng:",
            words: ["are", "there?", "bananas", "How", "many"],
            solution: ["How", "many", "bananas", "are", "there?"],
            vi: "Có bao nhiêu quả chuối ở đó?"
          },
          {
            id: "u5l2_g5", type: "fill",
            prompt: "Chọn cụm hỏi đúng:",
            sentence: "_____ is a bowl of beef noodle soup?",
            bank: ["How many", "How much", "Some", "Any"],
            answer: "How much",
            explain: "Hỏi giá tiền luôn dùng 'How much'."
          }
        ],
        listening: [
          {
            id: "u5l2_li1",
            audio: "How many teaspoons of honey do you add to your lemonade?",
            question: "Vì sao dùng 'How many' ở đây?",
            options: ["Vì 'teaspoons' (thìa nhỏ) đếm được số nhiều", "Vì 'honey' đếm được", "Vì hỏi giá tiền"],
            answer: 0,
            explain: "Đơn vị 'teaspoons' (số nhiều) đi với 'How many'."
          },
          {
            id: "u5l2_li2",
            audio: "How much rice did your family cook for dinner?",
            question: "'rice' là loại danh từ nào?",
            options: ["Không đếm được", "Đếm được số nhiều", "Danh từ riêng"],
            answer: 0,
            explain: "'rice' (gạo/cơm) là danh từ không đếm được → 'How much'."
          }
        ],
        speaking: [
          { en: "How many tomatoes do we need for the salad?", vi: "Mình cần bao nhiêu quả cà chua cho món salad?" },
          { en: "How much milk should I pour into the glass?", vi: "Mình nên rót bao nhiêu sữa vào ly?" }
        ],
        reading: {
          title: "Grandma's Broth Recipe",
          html: "First, ask <mark class='g-hi'>how much water</mark> you need—usually two litres. Then ask <mark class='g-hi'>how many onions</mark> to slice. Add a pinch of salt and enjoy the warm smell!",
          vi: "Đầu tiên, xem cần bao nhiêu nước — thường là hai lít. Sau đó xem thái bao nhiêu củ hành. Thêm một nhúm muối và tận hưởng mùi thơm ấm áp!",
          question: "How much water does Grandma's recipe usually use?",
          options: ["Two litres", "Two teaspoons", "Two bowls"],
          answer: 0,
          explain: "Bài đọc ghi: 'usually two litres'."
        },
        writing: {
          prompt: "Viết 1 câu hỏi bắt đầu bằng 'How many' và 1 câu hỏi bắt đầu bằng 'How much' về món ăn em thích.",
          minWords: 7,
          sample: "How many strawberries do we need? How much yogurt should I add?"
        }
      },
      {
        id: "u5_l3",
        title: "Ôn tổng hợp Unit 5: Căn bếp ngữ pháp",
        tag: "Unit 5 · Bài 3",
        estMin: 10,
        rule: {
          title: "Mẹo chốt nhanh Unit 5",
          formula: [
            "Đếm được số nhiều (eggs, apples): How many / a lot of / some / any",
            "Không đếm được (broth, flour, milk): How much / a lot of / some / any"
          ],
          note: "Nhớ mẹo: Nếu có đơn vị chứa đi kèm (a bottle of water, two cups of tea) thì ta đếm đơn vị chứa đó → dùng How many cups/bottles!",
          vnTrap: "Quên không chia 'is/are' theo danh từ sau 'There' (There is some milk / There are some apples).",
          examples: [
            { en: "How many bottles of juice are there?", vi: "Có bao nhiêu chai nước ép?" },
            { en: "There isn't any cheese on the plate.", vi: "Không có chút phô mai nào trên đĩa." }
          ]
        },
        grammar: [
          {
            id: "u5l3_g1", type: "mcq",
            prompt: "There _____ some warm broth in the pot.",
            options: ["is", "are", "were", "be"],
            answer: 0,
            explain: "'broth' (nước dùng) không đếm được → dùng 'is'."
          },
          {
            id: "u5l3_g2", type: "mcq",
            prompt: "How _____ cups of tea do you drink a day?",
            options: ["much", "many", "some", "any"],
            answer: 1,
            explain: "'cups' là danh từ đếm được số nhiều → dùng 'How many'."
          },
          {
            id: "u5l3_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "There {e0:are} {e1:a lot of} {e2:sugar} in {e3:this cake}.",
            wrongKey: "e0",
            fix: "is",
            explain: "'sugar' không đếm được → phải dùng 'There is'."
          },
          {
            id: "u5l3_g4", type: "order",
            prompt: "Xếp thành câu mời lịch sự:",
            words: ["some", "you", "orange", "like", "Would", "juice?"],
            solution: ["Would", "you", "like", "some", "orange", "juice?"],
            vi: "Bạn có muốn uống một chút nước cam không?"
          },
          {
            id: "u5l3_g5", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "She doesn't eat _____ fast food at all.",
            bank: ["some", "any", "many", "a"],
            answer: "any",
            explain: "Câu phủ định với danh từ không đếm được 'fast food' → 'any'."
          }
        ],
        listening: [
          {
            id: "u5l3_li1",
            audio: "There is some butter and a lot of bread for breakfast.",
            question: "Câu có dùng 'There is' hay 'There are'?",
            options: ["There is", "There are", "There were"],
            answer: 0,
            explain: "'butter' và 'bread' đều không đếm được → 'There is'."
          },
          {
            id: "u5l3_li2",
            audio: "How many oranges are in the basket? Five oranges!",
            question: "Trong giỏ có bao nhiêu quả cam?",
            options: ["5 quả", "2 quả", "10 quả"],
            answer: 0,
            explain: "'Five oranges!'."
          }
        ],
        speaking: [
          { en: "There isn't any salt left in the jar.", vi: "Không còn chút muối nào trong hũ." },
          { en: "How many bowls of phở would you like?", vi: "Bạn muốn dùng mấy bát phở ạ?" }
        ],
        reading: {
          title: "Picnic Basket",
          html: "Before the picnic, Mai packed <mark class='g-hi'>a lot of</mark> sandwiches and <mark class='g-hi'>three bottles of</mark> water. She asked: '<mark class='g-hi'>Is there any</mark> fruit?' Her mom smiled and added <mark class='g-hi'>some</mark> sweet grapes.",
          vi: "Trước buổi dã ngoại, Mai chuẩn bị rất nhiều bánh mì kẹp và ba chai nước. Bạn ấy hỏi còn trái cây không, mẹ cười thêm vào ít nho ngọt.",
          question: "What did Mai's mom add to the basket?",
          options: ["Sweet grapes", "Sandwiches", "Cookies"],
          answer: 0,
          explain: "Bài đọc ghi: 'added some sweet grapes'."
        },
        writing: {
          prompt: "Viết 1–2 câu miêu tả giỏ đồ đi dã ngoại em muốn mang theo (dùng 'some', 'a lot of' hoặc 'bottles of').",
          minWords: 6,
          sample: "I would bring some apples, a lot of sandwiches, and two bottles of orange juice."
        }
      }
    ]
  },
  {
    id: "u6",
    code: "Unit 6",
    title: "A Visit to a School",
    viTitle: "Chuyến thăm trường",
    accent: "#4A8B7C",
    lessons: [
      {
        id: "u6_l1",
        title: "Giới từ chỉ thời gian: at / in / on",
        tag: "Unit 6 · Bài 1",
        estMin: 10,
        rule: {
          title: "Tam giác nhớ nhanh AT – ON – IN (Thời gian)",
          formula: [
            "AT + giờ cụ thể, mốc ngắn: at 7 a.m., at noon, at night, at lunchtime",
            "ON + ngày, thứ, ngày tháng: on Monday, on May 5th, on Tuesday afternoon",
            "IN + khoảng dài: in 2027, in August, in summer, in the morning/afternoon/future"
          ],
          note: "Chú ý bẫy hay ra thi: 'in the afternoon' nhưng nếu có thứ/ngày đi trước thì đổi thành 'ON' (on Sunday afternoon).",
          vnTrap: "Dùng 'in' trước thứ (sai: in Monday → đúng: on Monday) hoặc dùng 'in' trước giờ (sai: in 8 o'clock → đúng: at 8 o'clock).",
          examples: [
            { en: "Our school trip starts at 7:30 a.m. on Friday.", vi: "Chuyến đi trường bắt đầu lúc 7:30 sáng thứ Sáu." },
            { en: "The school was built in 2010.", vi: "Ngôi trường được xây năm 2010." }
          ]
        },
        grammar: [
          {
            id: "u6l1_g1", type: "mcq",
            prompt: "The English club meets _____ Thursday afternoon.",
            options: ["at", "in", "on", "to"],
            answer: 2,
            explain: "Có thứ cụ thể 'Thursday' đứng trước 'afternoon' → dùng 'on'."
          },
          {
            id: "u6l1_g2", type: "mcq",
            prompt: "Students usually have lunch in the canteen _____ 11:30 a.m.",
            options: ["in", "on", "at", "from"],
            answer: 2,
            explain: "Giờ cụ thể ('11:30 a.m.') luôn đi với 'at'."
          },
          {
            id: "u6l1_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "The new library {e0:opened} {e1:on} {e2:September} {e3:last year}.",
            wrongKey: "e1",
            fix: "in",
            explain: "Tháng đứng một mình ('September') dùng 'in', không dùng 'on'."
          },
          {
            id: "u6l1_g4", type: "order",
            prompt: "Xếp thành câu có giới từ thời gian đúng:",
            words: ["in", "start", "Classes", "morning.", "the", "early"],
            solution: ["Classes", "start", "early", "in", "the", "morning."],
            vi: "Các tiết học bắt đầu sớm vào buổi sáng."
          },
          {
            id: "u6l1_g5", type: "fill",
            prompt: "Chọn giới từ đúng:",
            sentence: "We will visit a gifted school _____ the future.",
            bank: ["at", "in", "on", "to"],
            answer: "in",
            explain: "Cụm cố định: 'in the future'."
          }
        ],
        listening: [
          {
            id: "u6l1_li1",
            audio: "The science exhibition opens at nine o'clock on Saturday morning.",
            question: "Triển lãm khoa học mở cửa lúc mấy giờ?",
            options: ["9 giờ sáng thứ Bảy", "9 giờ tối thứ Bảy", "10 giờ sáng Chủ nhật"],
            answer: 0,
            explain: "'at nine o'clock on Saturday morning'."
          },
          {
            id: "u6l1_li2",
            audio: "They always hold the school festival in November.",
            question: "Giới từ nào đi với tháng 'November'?",
            options: ["in", "on", "at"],
            answer: 0,
            explain: "Tháng đứng một mình dùng 'in'."
          }
        ],
        speaking: [
          { en: "My classes begin at seven fifteen in the morning.", vi: "Giờ học của mình bắt đầu lúc 7:15 sáng." },
          { en: "We have a test on Wednesday afternoon.", vi: "Chúng mình có bài kiểm tra chiều thứ Tư." }
        ],
        reading: {
          title: "School Open Day",
          html: "Open Day is <mark class='g-hi'>on Saturday</mark>. Visitors arrive <mark class='g-hi'>at 8 a.m.</mark> to tour the modern labs. <mark class='g-hi'>In the afternoon</mark>, students perform songs in the big hall. Everyone hopes to return <mark class='g-hi'>in May</mark>!",
          vi: "Ngày hội mở cửa diễn ra vào thứ Bảy. Khách đến lúc 8 giờ sáng tham quan phòng thí nghiệm. Buổi chiều học sinh hát ở hội trường lớn. Mọi người mong quay lại vào tháng Năm!",
          question: "When do visitors tour the modern labs?",
          options: ["At 8 a.m. on Saturday", "In the afternoon", "In May"],
          answer: 0,
          explain: "Bài đọc viết: 'on Saturday. Visitors arrive at 8 a.m.'."
        },
        writing: {
          prompt: "Viết 1–2 câu nói về lịch học hoặc buổi CLB yêu thích của em có dùng ít nhất 2 trong 3 giới từ: at, on, in.",
          minWords: 6,
          sample: "My English class starts at 8 a.m. on Mondays and Fridays. I review grammar in the evening."
        }
      },
      {
        id: "u6_l2",
        title: "Giới từ chỉ nơi chốn: at / in / on",
        tag: "Unit 6 · Bài 2",
        estMin: 10,
        rule: {
          title: "AT – IN – ON (Nơi chốn)",
          formula: [
            "AT + địa điểm/địa chỉ cụ thể: at 15 Le Loi St, at school, at the entrance",
            "IN + không gian kín, thành phố/quốc gia: in the classroom, in the lab, in Hanoi",
            "ON + bề mặt, tầng nhà, đường phố: on the wall, on the second floor, on Quang Trung St"
          ],
          note: "Nhớ mẹo: Có SỐ NHÀ → dùng 'at'. Chỉ có TÊN ĐƯỜNG → dùng 'on'. Thành phố/nước → dùng 'in'.",
          vnTrap: "Nhầm 'in the second floor' (sai! → phải là 'on the second floor').",
          examples: [
            { en: "The computer room is on the third floor.", vi: "Phòng máy tính ở tầng ba." },
            { en: "Our school is located at 20 Nguyen Trai Street.", vi: "Trường mình nằm tại số 20 đường Nguyễn Trãi." }
          ]
        },
        grammar: [
          {
            id: "u6l2_g1", type: "mcq",
            prompt: "The school library is _____ the second floor.",
            options: ["at", "in", "on", "to"],
            answer: 2,
            explain: "Tầng nhà luôn dùng giới từ 'on' → 'on the second floor'."
          },
          {
            id: "u6l2_g2", type: "mcq",
            prompt: "Students are doing a chemistry experiment _____ the laboratory.",
            options: ["in", "on", "at", "from"],
            answer: 0,
            explain: "Bên trong một không gian kín ('the laboratory') → dùng 'in'."
          },
          {
            id: "u6l2_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "The school {e0:is located} {e1:in} {e2:15 Le Loi} {e3:Street}.",
            wrongKey: "e1",
            fix: "at",
            explain: "Có số nhà cụ thể ('15 Le Loi Street') → phải dùng 'at'."
          },
          {
            id: "u6l2_g4", type: "order",
            prompt: "Xếp câu đúng:",
            words: ["are", "posters", "There", "classroom", "on", "wall.", "the"],
            solution: ["There", "are", "posters", "on", "the", "classroom", "wall."],
            vi: "Có nhiều tấm áp phích trên tường lớp học."
          },
          {
            id: "u6l2_g5", type: "fill",
            prompt: "Chọn giới từ đúng:",
            sentence: "Let's meet _____ the school gate at 4 p.m.",
            bank: ["in", "at", "on", "to"],
            answer: "at",
            explain: "Điểm hẹn cụ thể ('the school gate') → dùng 'at'."
          }
        ],
        listening: [
          {
            id: "u6l2_li1",
            audio: "You can find the headteacher's office on the first floor.",
            question: "Văn phòng thầy hiệu trưởng nằm ở đâu?",
            options: ["Ở tầng một (on the first floor)", "Ở tầng ba", "Ở sân trường"],
            answer: 0,
            explain: "'on the first floor'."
          },
          {
            id: "u6l2_li2",
            audio: "They welcomed us warmly at the entrance of the school.",
            question: "Cụm từ chỉ điểm cụ thể nào đi với 'at'?",
            options: ["the entrance", "warmly", "the school"],
            answer: 0,
            explain: "'at the entrance' = ở cổng vào."
          }
        ],
        speaking: [
          { en: "The canteen is on the ground floor next to the playground.", vi: "Căn tin nằm ở tầng trệt cạnh sân chơi." },
          { en: "There are thousands of books in our quiet library.", vi: "Có hàng nghìn quyển sách trong thư viện yên tĩnh của trường mình." }
        ],
        reading: {
          title: "Touring a Dream School",
          html: "When we arrived <mark class='g-hi'>at the entrance</mark>, two guides greeted us. They showed us the science lab <mark class='g-hi'>on the second floor</mark> and the sunny reading corner <mark class='g-hi'>in the library</mark>.",
          vi: "Khi tới cổng trường, hai hướng dẫn viên chào đón chúng mình. Các bạn dẫn đi xem phòng thí nghiệm ở tầng hai và góc đọc sách đầy nắng trong thư viện.",
          question: "Where is the science lab?",
          options: ["On the second floor", "At the entrance", "On the playground"],
          answer: 0,
          explain: "Bài đọc viết: 'the science lab on the second floor'."
        },
        writing: {
          prompt: "Viết 1–2 câu giới thiệu vị trí một phòng học/thư viện trong trường em (dùng in, on hoặc at).",
          minWords: 6,
          sample: "Our school library is on the second floor. There are many cozy desks in the room."
        }
      },
      {
        id: "u6_l3",
        title: "Chặng về đích Học kì I (Unit 4–6 Checkpoint)",
        tag: "Unit 6 · Bài 3",
        estMin: 10,
        rule: {
          title: "Chốt trọn bộ Ngữ pháp HK I (Unit 4–6)",
          formula: [
            "Unit 4: (not) as…as · the same as · different from · like",
            "Unit 5: some · any · a lot of · How many (đếm được) / How much (không đếm được)",
            "Unit 6: at (giờ/số nhà) · on (thứ/ngày/tầng) · in (tháng/năm/trong phòng)"
          ],
          note: "Chúc mừng em đã đi hết trọn bộ ngữ pháp HK I Global Success lớp 7! Hãy giữ vững chuỗi ngày để Mira cùng em sang Học kì II nhé!",
          vnTrap: "Đọc kỹ câu xem đề đang hỏi về SO SÁNH, SỐ LƯỢNG hay GIỚI TỪ rồi mới áp công thức.",
          examples: [
            { en: "Our new canteen is as clean as a café on the first floor.", vi: "Căn tin mới sạch ngang một quán cà phê ở tầng một." },
            { en: "How many paintings are there in the school gallery?", vi: "Có bao nhiêu bức tranh trong phòng trưng bày của trường?" }
          ]
        },
        grammar: [
          {
            id: "u6l3_g1", type: "mcq",
            prompt: "The school festival starts _____ 8 a.m. _____ Sunday.",
            options: ["at / on", "on / at", "in / on", "at / in"],
            answer: 0,
            explain: "Giờ cụ thể dùng 'at'; thứ/ngày dùng 'on' → 'at 8 a.m. on Sunday'."
          },
          {
            id: "u6l3_g2", type: "mcq",
            prompt: "How _____ milk is left in the carton?",
            options: ["many", "much", "some", "any"],
            answer: 1,
            explain: "'milk' không đếm được → 'How much'."
          },
          {
            id: "u6l3_g3", type: "error",
            prompt: "Chạm vào phần gạch chân BỊ SAI trong câu sau:",
            sentence: "The art room is {e0:different} {e1:with} the music room {e2:on} {e3:the third floor}.",
            wrongKey: "e1",
            fix: "from",
            explain: "Cụm chuẩn: 'different from' (không phải 'different with')."
          },
          {
            id: "u6l3_g4", type: "order",
            prompt: "Xếp câu kết hợp so sánh bằng & nơi chốn:",
            words: ["library", "modern", "The", "as", "is", "as", "a", "bookstore."],
            solution: ["The", "library", "is", "as", "modern", "as", "a", "bookstore."],
            vi: "Thư viện hiện đại ngang một hiệu sách."
          },
          {
            id: "u6l3_g5", type: "fill",
            prompt: "Chọn từ đúng:",
            sentence: "There isn't _____ homework tonight, so we can relax!",
            bank: ["some", "any", "many", "as"],
            answer: "any",
            explain: "Câu phủ định với danh từ không đếm được 'homework' → 'any'."
          }
        ],
        listening: [
          {
            id: "u6l3_li1",
            audio: "We don't have any art classes on Friday afternoon.",
            question: "Câu vừa nghe kết hợp hai điểm ngữ pháp nào?",
            options: ["any (phủ định) và on (thứ)", "some và in", "How many và at"],
            answer: 0,
            explain: "'don't have any' và 'on Friday afternoon'."
          },
          {
            id: "u6l3_li2",
            audio: "The school garden is as green as a small park.",
            question: "Vườn trường được so sánh với gì?",
            options: ["Một công viên nhỏ", "Một thư viện", "Một phòng học"],
            answer: 0,
            explain: "'as green as a small park'."
          }
        ],
        speaking: [
          { en: "I finished all six units of semester one with Mira!", vi: "Mình đã hoàn thành cả 6 unit Học kì I cùng Mira rồi!" },
          { en: "Our school trip starts at seven on Saturday morning.", vi: "Chuyến đi trường bắt đầu lúc 7 giờ sáng thứ Bảy." }
        ],
        reading: {
          title: "Semester 1 Champion!",
          html: "Amazing work! You mastered <mark class='g-hi'>comparisons</mark>, <mark class='g-hi'>quantifiers</mark>, and <mark class='g-hi'>prepositions at/on/in</mark>. Keep your streak glowing <mark class='g-hi'>in the coming weeks</mark> as we get ready for Semester 2!",
          vi: "Xuất sắc lắm! Em đã làm chủ so sánh, lượng từ và giới từ at/on/in. Tiếp tục giữ chuỗi ngày rực sáng trong những tuần tới nhé!",
          question: "Which preposition is used with 'the coming weeks'?",
          options: ["in", "on", "at"],
          answer: 0,
          explain: "Khoảng thời gian dài ('the coming weeks') dùng 'in'."
        },
        writing: {
          prompt: "Viết 2 câu tiếng Anh tự hào về việc em vừa hoàn thành ôn tập Học kì I (dùng ít nhất 1 cấu trúc từ Unit 4–6).",
          minWords: 8,
          sample: "I practiced English at home every evening. My grammar is not as hard as it was last month!"
        }
      }
    ]
  }
];

/* Lộ trình tương lai (GĐ 3 sẽ nạp thêm Học kì II & A2–B1) */
window.GG_ROADMAP_PREVIEW = [
  { code: "Unit 7", title: "Traffic", grammar: "It indicating distance · Should / Shouldn't (nâng cao)" },
  { code: "Unit 8", title: "Films", grammar: "Although / Though / However (liên từ nhượng bộ)" },
  { code: "Unit 9", title: "Festivals around the World", grammar: "Yes/No questions ôn mở rộng" },
  { code: "Unit 10–12", title: "Energy, Future Travelling & English Countries", grammar: "Present Continuous, Future Simple, Possessive pronouns, Articles (a/an/the)" },
  { code: "A2–B1", title: "Mở rộng & HSG nhẹ", grammar: "Present Perfect, Conditional Type 1, Passive Voice cơ bản, Reported Speech" }
];
