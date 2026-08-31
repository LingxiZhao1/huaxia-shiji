const dishes = [
  { id: 1, name: "宫保鸡丁", en: "Kung Pao Chicken", region: "川味 · 成都", category: "川菜", price: 42, spicy: 2, veg: false, popular: true, image: "dish-001.jpg", tags: ["酱香", "下饭"], desc: "鸡腿肉滑嫩，花生酥脆，糊辣荔枝味层层回甘。", ingredients: ["鸡腿肉", "花生", "干辣椒", "大葱", "花椒"] },
  { id: 2, name: "麻婆豆腐", en: "Mapo Tofu", region: "川味 · 成都", category: "川菜", price: 32, spicy: 3, veg: false, popular: true, image: "dish-002.jpg", tags: ["麻辣", "经典"], desc: "麻、辣、烫、香、酥、嫩，一勺红油拌尽白米饭。", ingredients: ["嫩豆腐", "牛肉末", "豆瓣酱", "花椒", "青蒜"] },
  { id: 3, name: "水煮牛肉", en: "Sichuan Poached Beef", region: "川味 · 自贡", category: "川菜", price: 58, spicy: 3, veg: false, popular: true, image: "dish-003.jpg", tags: ["重辣", "鲜嫩"], desc: "牛肉薄嫩入味，热油激香辣椒花椒，酣畅过瘾。", ingredients: ["牛里脊", "豆芽", "莴笋", "干辣椒", "花椒"] },
  { id: 4, name: "回锅肉", en: "Twice-cooked Pork", region: "川味 · 民间", category: "川菜", price: 45, spicy: 2, veg: false, popular: false, image: "dish-004.jpg", tags: ["家常", "浓香"], desc: "灯盏窝肉片肥而不腻，豆瓣与蒜苗焦香四溢。", ingredients: ["五花肉", "蒜苗", "豆瓣酱", "豆豉", "甜面酱"] },

  { id: 5, name: "白切鸡", en: "Cantonese Poached Chicken", region: "粤味 · 广州", category: "粤菜", price: 56, spicy: 0, veg: false, popular: true, image: "dish-005.jpg", tags: ["清鲜", "嫩滑"], desc: "皮爽肉滑，原汁原味，佐姜葱油更显鲜甜。", ingredients: ["清远鸡", "沙姜", "香葱", "花生油"] },
  { id: 6, name: "菠萝咕咾肉", en: "Sweet & Sour Pork", region: "粤味 · 广州", category: "粤菜", price: 48, spicy: 0, veg: false, popular: true, image: "dish-006.jpg", tags: ["酸甜", "酥香"], desc: "金黄里脊外酥里嫩，菠萝果香清爽不腻。", ingredients: ["猪里脊", "菠萝", "彩椒", "番茄汁"] },
  { id: 7, name: "豉油皇大虾", en: "Soy Sauce King Prawns", region: "粤味 · 顺德", category: "粤菜", price: 68, spicy: 0, veg: false, popular: false, image: "dish-007.jpg", tags: ["鲜甜", "豉香"], desc: "整只大虾猛火煎香，豉油收汁，壳脆肉弹。", ingredients: ["大虾", "豉油", "姜", "葱", "米酒"] },
  { id: 8, name: "广式烧味双拼", en: "Cantonese Roast Platter", region: "粤味 · 广州", category: "粤菜", price: 62, spicy: 0, veg: false, popular: false, image: "dish-008.jpg", tags: ["蜜香", "烧味"], desc: "蜜汁叉烧配脆皮烧鸭，一碟尝遍广府镬气。", ingredients: ["叉烧", "烧鸭", "梅子酱", "时蔬"] },

  { id: 9, name: "糖醋鲤鱼", en: "Sweet & Sour Carp", region: "鲁味 · 济南", category: "鲁菜", price: 78, spicy: 0, veg: false, popular: true, image: "dish-009.jpg", tags: ["酸甜", "宴客"], desc: "黄河鲤鱼炸至鳞起，糖醋汁明亮，外酥里鲜。", ingredients: ["鲤鱼", "香醋", "白糖", "番茄", "葱姜"] },
  { id: 10, name: "葱烧海参", en: "Braised Sea Cucumber", region: "鲁味 · 胶东", category: "鲁菜", price: 128, spicy: 0, veg: false, popular: false, image: "dish-010.jpg", tags: ["葱香", "醇厚"], desc: "海参软糯弹润，大葱浓香入汁，经典鲁菜火候。", ingredients: ["海参", "章丘大葱", "高汤", "花雕"] },
  { id: 11, name: "九转大肠", en: "Nine-turn Pork Intestine", region: "鲁味 · 济南", category: "鲁菜", price: 59, spicy: 1, veg: false, popular: false, image: "dish-011.jpg", tags: ["五香", "软糯"], desc: "酸、甜、香、辣、咸五味相融，层次丰厚。", ingredients: ["猪大肠", "砂仁", "肉桂", "香醋", "冰糖"] },

  { id: 12, name: "东坡肉", en: "Dongpo Braised Pork", region: "浙味 · 杭州", category: "苏浙", price: 58, spicy: 0, veg: false, popular: true, image: "dish-012.jpg", tags: ["酱香", "软糯"], desc: "慢火焖足三小时，红亮颤嫩，入口脂香即化。", ingredients: ["五花肉", "绍兴酒", "冰糖", "酱油", "香葱"] },
  { id: 13, name: "龙井虾仁", en: "Longjing Tea Shrimps", region: "浙味 · 杭州", category: "苏浙", price: 76, spicy: 0, veg: false, popular: true, image: "dish-013.jpg", tags: ["茶香", "清鲜"], desc: "河虾仁晶莹弹嫩，明前龙井带来淡雅茶香。", ingredients: ["河虾仁", "龙井茶", "蛋清", "黄酒"] },
  { id: 14, name: "松鼠桂鱼", en: "Squirrel-shaped Mandarin Fish", region: "苏味 · 苏州", category: "苏浙", price: 98, spicy: 0, veg: false, popular: false, image: "dish-014.jpg", tags: ["酸甜", "酥脆"], desc: "花刀桂鱼炸如松鼠，浇汁吱响，酸甜鲜活。", ingredients: ["桂鱼", "松子", "豌豆", "香醋", "番茄汁"] },
  { id: 15, name: "清炖狮子头", en: "Stewed Lion's Head", region: "苏味 · 扬州", category: "苏浙", price: 52, spicy: 0, veg: false, popular: false, image: "dish-015.jpg", tags: ["清鲜", "软嫩"], desc: "手切五花肉细火慢炖，肉香丰腴，汤清味醇。", ingredients: ["五花肉", "荸荠", "青菜", "高汤"] },

  { id: 16, name: "剁椒鱼头", en: "Chopped Chili Fish Head", region: "湘味 · 长沙", category: "湘菜", price: 88, spicy: 3, veg: false, popular: true, image: "dish-016.jpg", tags: ["鲜辣", "开胃"], desc: "双色剁椒铺满鲜嫩鱼头，蒸汽带出热烈椒香。", ingredients: ["鳙鱼头", "红剁椒", "黄剁椒", "姜蒜"] },
  { id: 17, name: "农家小炒肉", en: "Hunan Stir-fried Pork", region: "湘味 · 衡阳", category: "湘菜", price: 46, spicy: 3, veg: false, popular: true, image: "dish-017.jpg", tags: ["锅气", "香辣"], desc: "青红椒猛火爆香，五花肉焦边，锅气十足。", ingredients: ["五花肉", "螺丝椒", "小米辣", "豆豉", "蒜"] },
  { id: 18, name: "毛氏红烧肉", en: "Hunan Red-braised Pork", region: "湘味 · 韶山", category: "湘菜", price: 56, spicy: 1, veg: false, popular: false, image: "dish-018.jpg", tags: ["红亮", "醇香"], desc: "冰糖炒色不加酱油，肉香浓厚而不失清爽。", ingredients: ["五花肉", "冰糖", "八角", "桂皮", "干椒"] },

  { id: 19, name: "佛跳墙", en: "Buddha Jumps Over the Wall", region: "闽味 · 福州", category: "闽菜", price: 158, spicy: 0, veg: false, popular: true, image: "dish-019.jpg", tags: ["山海", "浓醇"], desc: "多味山珍海味坛煨交融，汤浓而不腻，香气悠长。", ingredients: ["鲍鱼", "海参", "花胶", "蹄筋", "花雕"] },
  { id: 20, name: "荔枝肉", en: "Fuzhou Lychee Pork", region: "闽味 · 福州", category: "闽菜", price: 48, spicy: 0, veg: false, popular: false, image: "dish-020.jpg", tags: ["酸甜", "酥嫩"], desc: "肉块花刀卷如荔枝，酸甜汁里带一点福州红糟香。", ingredients: ["猪里脊", "马蹄", "香醋", "红糟", "土豆"] },
  { id: 21, name: "徽州臭鳜鱼", en: "Huizhou Fermented Mandarin Fish", region: "徽味 · 黄山", category: "徽菜", price: 96, spicy: 1, veg: false, popular: true, image: "dish-021.jpg", tags: ["咸鲜", "发酵香"], desc: "闻来独特，吃来鲜香；蒜瓣肉细嫩，酱汁浓厚。", ingredients: ["鳜鱼", "肉末", "笋丁", "青蒜", "辣椒"] },
  { id: 22, name: "徽州毛豆腐", en: "Huizhou Hairy Tofu", region: "徽味 · 休宁", category: "徽菜", price: 36, spicy: 1, veg: true, popular: false, image: "dish-022.jpg", tags: ["咸香", "发酵"], desc: "表皮煎得金黄，内里绵密，发酵赋予细腻鲜味。", ingredients: ["毛豆腐", "青蒜", "辣椒", "菜籽油"] },

  { id: 23, name: "北京烤鸭", en: "Peking Roast Duck", region: "京味 · 北京", category: "京味", price: 118, spicy: 0, veg: false, popular: true, image: "dish-023.jpg", tags: ["酥脆", "招牌"], desc: "电磁炉慢煎出脆皮，片片皮酥肉嫩，卷饼一口圆满。", ingredients: ["北京填鸭", "荷叶饼", "甜面酱", "黄瓜", "京葱"] },
  { id: 24, name: "京酱肉丝", en: "Beijing Shredded Pork", region: "京味 · 北京", category: "京味", price: 44, spicy: 0, veg: false, popular: false, image: "dish-024.jpg", tags: ["酱香", "咸甜"], desc: "肉丝滑嫩，甜面酱香浓，搭豆皮京葱清爽入口。", ingredients: ["猪里脊", "甜面酱", "豆皮", "京葱", "黄瓜"] },
  { id: 25, name: "老北京炸酱面", en: "Beijing Soybean Paste Noodles", region: "京味 · 北京", category: "京味", price: 28, spicy: 0, veg: false, popular: true, image: "dish-025.jpg", tags: ["酱香", "主食"], desc: "手擀面筋道，八样菜码爽脆，肉丁炸酱浓郁。", ingredients: ["手擀面", "五花肉", "黄酱", "黄瓜", "豆芽"] },

  { id: 26, name: "蟹粉小笼", en: "Crab Roe Xiaolongbao", region: "沪味 · 南翔", category: "点心主食", price: 39, spicy: 0, veg: false, popular: true, image: "dish-026.jpg", tags: ["汤汁", "现蒸"], desc: "薄皮十八褶，蟹粉鲜甜，轻提慢移先开窗。", ingredients: ["猪肉", "蟹粉", "皮冻", "面粉", "姜"] },
  { id: 27, name: "鲜虾云吞面", en: "Shrimp Wonton Noodles", region: "广式 · 西关", category: "点心主食", price: 36, spicy: 0, veg: false, popular: false, image: "dish-027.jpg", tags: ["鲜甜", "汤面"], desc: "竹升面爽韧，整虾云吞饱满，汤底清鲜回甘。", ingredients: ["竹升面", "鲜虾", "猪肉", "大地鱼汤", "韭黄"] },
  { id: 28, name: "担担面", en: "Dan Dan Noodles", region: "川味 · 成都", category: "点心主食", price: 29, spicy: 2, veg: false, popular: true, image: "dish-028.jpg", tags: ["麻辣", "拌面"], desc: "细面裹满芝麻红油，肉臊与芽菜咸香开胃。", ingredients: ["细面", "肉臊", "芽菜", "芝麻酱", "红油"] },
  { id: 29, name: "扬州炒饭", en: "Yangzhou Fried Rice", region: "苏味 · 扬州", category: "点心主食", price: 32, spicy: 0, veg: false, popular: false, image: "dish-029.jpg", tags: ["粒粒香", "主食"], desc: "米饭粒粒分明，鸡蛋金黄，配料丰富而不夺米香。", ingredients: ["米饭", "鸡蛋", "虾仁", "火腿", "青豆"] },
  { id: 30, name: "韭菜鲜肉锅贴", en: "Pan-fried Pork Dumplings", region: "沪味 · 弄堂", category: "点心主食", price: 26, spicy: 0, veg: false, popular: false, image: "dish-030.jpg", tags: ["底脆", "多汁"], desc: "一口咔嚓，脆底连着柔韧面皮，肉汁滚烫鲜香。", ingredients: ["猪肉", "韭菜", "面粉", "芝麻", "香葱"] },
  { id: 31, name: "鱼香茄子", en: "Yu-shiang Eggplant", region: "川味 · 民间", category: "素食", price: 32, spicy: 2, veg: true, popular: true, image: "dish-031.jpg", tags: ["鱼香", "素食"], desc: "不见鱼却满是鱼香，茄子软糯，酸甜辣恰到好处。", ingredients: ["茄子", "泡椒", "豆瓣酱", "姜蒜", "香醋"] },
  { id: 32, name: "什锦素烩", en: "Seasonal Vegetable Medley", region: "时令 · 素味", category: "素食", price: 30, spicy: 0, veg: true, popular: false, image: "dish-032.jpg", tags: ["时令", "素食"], desc: "当季六色蔬食清炒，脆嫩有致，尝得到自然甜味。", ingredients: ["时令蔬菜", "菌菇", "木耳", "豆腐", "腰果"] },

  { id: 33, name: "辣子鸡", en: "Chongqing Chili Chicken", region: "川味 · 重庆", category: "川菜", price: 52, spicy: 3, veg: false, popular: true, image: "dish-033.jpg", tags: ["咸香", "酥辣"], desc: "鸡丁干香酥脆，辣椒堆里寻肉，花椒香气直冲鼻尖。", ingredients: ["鸡腿肉", "干辣椒", "花椒", "白芝麻", "葱姜蒜"] },
  { id: 34, name: "酸菜鱼", en: "Fish with Pickled Mustard", region: "川味 · 重庆", category: "川菜", price: 68, spicy: 2, veg: false, popular: true, image: "dish-034.jpg", tags: ["咸鲜", "酸辣"], desc: "鱼片滑嫩，老坛酸菜爽脆，酸汤咸鲜又开胃。", ingredients: ["黑鱼片", "老坛酸菜", "泡椒", "花椒", "姜蒜"] },
  { id: 35, name: "蒜泥白肉", en: "Pork Belly with Garlic Sauce", region: "川味 · 成都", category: "川菜", price: 42, spicy: 2, veg: false, popular: false, image: "dish-035.jpg", tags: ["蒜香", "咸辣"], desc: "薄如纸的白肉裹满蒜泥红油，肥而不腻，咸辣回甜。", ingredients: ["五花肉", "蒜", "红油", "复制酱油", "黄瓜"] },
  { id: 36, name: "干煸四季豆", en: "Dry-fried Green Beans", region: "川味 · 家常", category: "川菜", price: 32, spicy: 2, veg: true, popular: false, image: "dish-036.jpg", tags: ["干香", "咸辣"], desc: "四季豆煸出虎皮，芽菜、蒜末与辣椒带来十足干香。", ingredients: ["四季豆", "芽菜", "干辣椒", "蒜", "花椒"] },

  { id: 37, name: "小炒黄牛肉", en: "Hunan Stir-fried Beef", region: "湘味 · 长沙", category: "湘菜", price: 58, spicy: 3, veg: false, popular: true, image: "dish-037.jpg", tags: ["咸香", "锅气"], desc: "黄牛肉滑嫩，香菜与泡椒爆香，大火快炒最是下饭。", ingredients: ["黄牛肉", "香菜", "泡椒", "小米辣", "蒜"] },
  { id: 38, name: "永州血鸭", en: "Yongzhou Blood Duck", region: "湘味 · 永州", category: "湘菜", price: 68, spicy: 3, veg: false, popular: true, image: "dish-038.jpg", tags: ["咸鲜", "香辣"], desc: "鸭肉鲜辣，鸭血裹汁醇厚，是永州人惦记的家乡味。", ingredients: ["麻鸭", "熟鸭血", "青红椒", "茶油", "姜蒜"] },
  { id: 39, name: "外婆菜炒肉末", en: "Grandma's Pickles with Pork", region: "湘味 · 湘西", category: "湘菜", price: 36, spicy: 2, veg: false, popular: true, image: "dish-039.jpg", tags: ["咸香", "下饭"], desc: "梅干菜、萝卜干与肉末同炒，咸香带辣，一勺能下半碗饭。", ingredients: ["外婆菜", "猪肉末", "小米辣", "蒜", "豆豉"] },
  { id: 40, name: "腊味合蒸", en: "Steamed Hunan Cured Meats", region: "湘味 · 衡阳", category: "湘菜", price: 62, spicy: 1, veg: false, popular: true, image: "dish-040.jpg", tags: ["腊香", "咸鲜"], desc: "腊肉、腊鸡、腊肠三味合蒸，油润醇厚，冬日饭桌少不了。", ingredients: ["腊肉", "腊鸡", "腊肠", "豆豉", "干辣椒"] },
  { id: 41, name: "湘西酸肉", en: "Xiangxi Sour Pork", region: "湘味 · 湘西", category: "湘菜", price: 54, spicy: 2, veg: false, popular: false, image: "dish-041.jpg", tags: ["咸酸", "发酵香"], desc: "酸肉煎得焦香，辣椒蒜苗提味，酸、咸、辣很有湘西性格。", ingredients: ["腌酸肉", "青椒", "蒜苗", "姜蒜", "米酒"] },

  { id: 42, name: "莲花血鸭", en: "Lianhua Blood Duck", region: "赣味 · 萍乡", category: "赣菜", price: 72, spicy: 3, veg: false, popular: true, image: "dish-042.jpg", tags: ["咸鲜", "浓辣"], desc: "鸭块细嫩，鸭血成芡，茶油与鲜椒炒出赣西浓烈香气。", ingredients: ["麻鸭", "熟鸭血", "鲜红椒", "茶油", "米酒"] },
  { id: 43, name: "余干辣椒炒肉", en: "Yugan Pepper Pork", region: "赣味 · 上饶", category: "赣菜", price: 45, spicy: 3, veg: false, popular: true, image: "dish-043.jpg", tags: ["咸香", "鲜辣"], desc: "余干椒皮薄肉脆，配五花肉猛火炒香，辣得鲜活不燥。", ingredients: ["五花肉", "余干椒", "豆豉", "蒜", "生抽"] },
  { id: 44, name: "南昌三杯鸡", en: "Nanchang Three-cup Chicken", region: "赣味 · 南昌", category: "赣菜", price: 52, spicy: 1, veg: false, popular: true, image: "dish-044.jpg", tags: ["咸甜", "酱香"], desc: "米酒、酱油、茶油三杯入锅，鸡肉收得油亮浓香。", ingredients: ["鸡腿肉", "米酒", "生抽", "茶油", "姜蒜"] },
  { id: 45, name: "鄱阳湖小炒鱼", en: "Poyang Lake Stir-fried Fish", region: "赣味 · 九江", category: "赣菜", price: 56, spicy: 2, veg: false, popular: false, image: "dish-045.jpg", tags: ["咸鲜", "香辣"], desc: "鱼块先煎后炒，皮香肉嫩，鲜椒与酒酿衬出湖鲜。", ingredients: ["草鱼", "青红椒", "酒酿", "姜蒜", "米酒"] },
  { id: 46, name: "藜蒿炒腊肉", en: "Cured Pork with Artemisia", region: "赣味 · 南昌", category: "赣菜", price: 48, spicy: 1, veg: false, popular: true, image: "dish-046.jpg", tags: ["腊香", "咸鲜"], desc: "鄱阳湖藜蒿清香脆嫩，腊肉咸香油润，越嚼越香。", ingredients: ["藜蒿", "腊肉", "干辣椒", "蒜", "米酒"] },

  { id: 47, name: "笋干烧肉", en: "Pork with Dried Bamboo Shoots", region: "徽味 · 皖南", category: "徽菜", price: 55, spicy: 1, veg: false, popular: true, image: "dish-047.jpg", tags: ["咸鲜", "酱香"], desc: "皖南笋干吸饱肉汁，五花肉肥而不腻，慢烧出山野鲜香。", ingredients: ["五花肉", "笋干", "生抽", "黄酒", "干辣椒"] },
  { id: 48, name: "徽州一品锅", en: "Huizhou Layered Pot", region: "徽味 · 绩溪", category: "徽菜", price: 78, spicy: 1, veg: false, popular: true, image: "dish-048.jpg", tags: ["咸鲜", "暖锅"], desc: "蛋饺、肉丸、笋干与豆腐层层码放，一锅煨出徽州团圆味。", ingredients: ["蛋饺", "肉丸", "笋干", "豆腐", "时蔬"] },

  { id: 49, name: "长沙口味虾", en: "Changsha Spicy Crayfish", region: "湘味 · 长沙", category: "湘菜", price: 78, spicy: 3, veg: false, popular: true, image: "dish-049.jpg", tags: ["咸辣", "夜宵"], desc: "小龙虾吸满紫苏香辣汤汁，重口够味，越嗦越上瘾。", ingredients: ["小龙虾", "紫苏", "辣椒", "豆瓣酱", "啤酒"] },
  { id: 50, name: "攸县香干", en: "Youxian Dried Tofu Stir-fry", region: "湘味 · 株洲", category: "湘菜", price: 32, spicy: 2, veg: true, popular: true, image: "dish-050.jpg", tags: ["咸香", "豆香"], desc: "香干柔韧多汁，青椒蒜苗猛火炒香，家常却很见功夫。", ingredients: ["攸县香干", "青椒", "蒜苗", "豆豉", "生抽"] },
  { id: 51, name: "宁乡口味鸡", en: "Ningxiang Spicy Chicken", region: "湘味 · 宁乡", category: "湘菜", price: 58, spicy: 3, veg: false, popular: true, image: "dish-051.jpg", tags: ["咸鲜", "鲜辣"], desc: "鸡肉紧实入味，鲜椒和蒜子炒出直爽的湘式鲜辣。", ingredients: ["土鸡", "青红椒", "蒜子", "姜", "茶油"] },
  { id: 52, name: "香辣刁子鱼", en: "Spicy Hunan River Fish", region: "湘味 · 洞庭湖", category: "湘菜", price: 48, spicy: 3, veg: false, popular: false, image: "dish-052.jpg", tags: ["干香", "咸辣"], desc: "小鱼煎至焦酥，辣椒豆豉一炒，骨酥肉香最宜下酒。", ingredients: ["小河鱼", "青红椒", "豆豉", "蒜", "茶油"] },
  { id: 53, name: "浏阳蒸菜三拼", en: "Liuyang Steamed Trio", region: "湘味 · 浏阳", category: "湘菜", price: 56, spicy: 2, veg: false, popular: true, image: "dish-053.jpg", tags: ["咸鲜", "蒸味"], desc: "剁椒鸡、豆豉排骨、腊味同锅蒸，一次吃到三种湖南家常。", ingredients: ["鸡腿肉", "排骨", "腊肠", "剁椒", "豆豉"] },
  { id: 54, name: "猪血丸子炒腊肉", en: "Blood Tofu Balls with Bacon", region: "湘味 · 邵阳", category: "湘菜", price: 52, spicy: 2, veg: false, popular: true, image: "dish-054.jpg", tags: ["烟熏", "咸香"], desc: "猪血丸子柔韧，腊肉油香，蒜苗辣椒把烟火味彻底炒开。", ingredients: ["猪血丸子", "腊肉", "青椒", "蒜苗", "豆豉"] },
  { id: 55, name: "湘西土匪鸭", en: "Xiangxi Bandit Duck", region: "湘味 · 湘西", category: "湘菜", price: 68, spicy: 3, veg: false, popular: true, image: "dish-055.jpg", tags: ["咸辣", "干香"], desc: "鸭块先焖后炒，辣椒、香料层层入味，野性十足。", ingredients: ["鸭腿", "青红椒", "豆瓣酱", "八角", "啤酒"] },
  { id: 56, name: "擂辣椒皮蛋", en: "Mashed Pepper with Century Egg", region: "湘味 · 家常", category: "湘菜", price: 28, spicy: 2, veg: true, popular: true, image: "dish-056.jpg", tags: ["咸鲜", "椒香"], desc: "虎皮青椒与皮蛋擂至交融，蒜香咸鲜，凉热皆宜。", ingredients: ["青椒", "皮蛋", "蒜", "生抽", "香醋"] },
  { id: 57, name: "芷江鸭", en: "Zhijiang Braised Duck", region: "湘味 · 怀化", category: "湘菜", price: 72, spicy: 2, veg: false, popular: true, image: "dish-057.jpg", tags: ["咸鲜", "酱香"], desc: "鸭肉焖得筋道入味，姜辣、桂皮与甜酱香温厚绵长。", ingredients: ["麻鸭", "姜", "青椒", "甜面酱", "米酒"] },
  { id: 58, name: "常德钵子牛腩", en: "Changde Braised Beef Pot", region: "湘味 · 常德", category: "湘菜", price: 68, spicy: 2, veg: false, popular: false, image: "dish-058.jpg", tags: ["咸鲜", "暖锅"], desc: "牛腩萝卜在钵子里咕嘟慢炖，汤浓肉软，越煮越香。", ingredients: ["牛腩", "白萝卜", "辣椒", "桂皮", "豆瓣酱"] },
  { id: 59, name: "平江酱干炒腊肉", en: "Pingjiang Tofu with Bacon", region: "湘味 · 岳阳", category: "湘菜", price: 46, spicy: 2, veg: false, popular: false, image: "dish-059.jpg", tags: ["咸香", "腊味"], desc: "酱干吸油入味，腊肉焦香，配青蒜鲜椒很有饭桌烟火气。", ingredients: ["平江酱干", "腊肉", "青蒜", "鲜椒", "豆豉"] },
  { id: 60, name: "酸豆角炒肉末", en: "Pickled Beans with Minced Pork", region: "湘味 · 家常", category: "湘菜", price: 32, spicy: 2, veg: false, popular: true, image: "dish-060.jpg", tags: ["咸酸", "下饭"], desc: "酸豆角脆爽，肉末干香，鲜椒一提味就是湖南人的下饭神器。", ingredients: ["酸豆角", "猪肉末", "小米辣", "蒜", "生抽"] },

  { id: 61, name: "井冈烟笋炒肉", en: "Jinggang Smoked Bamboo Pork", region: "赣味 · 吉安", category: "赣菜", price: 48, spicy: 2, veg: false, popular: true, image: "dish-061.jpg", tags: ["烟香", "咸鲜"], desc: "烟笋脆韧，五花肉油润，鲜辣咸香有浓浓山林气息。", ingredients: ["烟笋", "五花肉", "青红椒", "蒜", "米酒"] },
  { id: 62, name: "萍乡小炒肉", en: "Pingxiang Stir-fried Pork", region: "赣味 · 萍乡", category: "赣菜", price: 45, spicy: 3, veg: false, popular: true, image: "dish-062.jpg", tags: ["咸香", "猛辣"], desc: "肉切得薄，辣椒放得足，锅气与酱香是萍乡小炒的灵魂。", ingredients: ["五花肉", "线椒", "小米辣", "豆豉", "蒜"] },
  { id: 63, name: "赣南小炒鱼", en: "Gannan Stir-fried Fish", region: "赣味 · 赣州", category: "赣菜", price: 58, spicy: 2, veg: false, popular: true, image: "dish-063.jpg", tags: ["咸鲜", "酒香"], desc: "草鱼块嫩而不碎，米酒、醋与鲜椒炒成客家咸鲜。", ingredients: ["草鱼", "青红椒", "米酒", "香醋", "姜蒜"] },
  { id: 64, name: "四星望月", en: "Four Stars Gazing at Moon", region: "赣味 · 兴国", category: "赣菜", price: 62, spicy: 2, veg: false, popular: false, image: "dish-064.jpg", tags: ["咸鲜", "粉蒸"], desc: "粉蒸鱼居中，四碟小菜相围，鱼肉软嫩又带米粉香。", ingredients: ["草鱼", "蒸肉米粉", "辣椒酱", "米酒", "姜葱"] },
  { id: 65, name: "泰和乌鸡汤", en: "Taihe Silkie Chicken Soup", region: "赣味 · 吉安", category: "赣菜", price: 66, spicy: 0, veg: false, popular: true, image: "dish-065.jpg", tags: ["咸鲜", "清补"], desc: "乌鸡与菌菇细火炖汤，汤清味鲜，温润不寡淡。", ingredients: ["乌鸡", "香菇", "红枣", "枸杞", "姜"] },
  { id: 66, name: "景德镇冷粉", en: "Jingdezhen Rice Noodles", region: "赣味 · 景德镇", category: "赣菜", price: 26, spicy: 2, veg: false, popular: true, image: "dish-066.jpg", tags: ["咸辣", "爽滑"], desc: "粗米粉筋道，橘皮肉末与萝卜丁咸辣开胃，拌着吃最香。", ingredients: ["粗米粉", "肉末", "萝卜干", "橘皮", "辣椒酱"] },
  { id: 67, name: "弋阳醋鸡", en: "Yiyang Vinegar Chicken", region: "赣味 · 上饶", category: "赣菜", price: 52, spicy: 2, veg: false, popular: false, image: "dish-067.jpg", tags: ["咸酸", "姜香"], desc: "鸡肉嫩滑，米醋酸香爽利，姜蒜鲜椒让味道更有劲。", ingredients: ["鸡腿肉", "米醋", "青椒", "姜蒜", "米酒"] },
  { id: 68, name: "石城薯粉水饺", en: "Shicheng Sweet Potato Dumplings", region: "赣味 · 赣州", category: "赣菜", price: 32, spicy: 1, veg: false, popular: false, image: "dish-068.jpg", tags: ["咸鲜", "软糯"], desc: "薯粉皮晶莹软韧，肉馅咸鲜多汁，酸辣汤底更暖胃。", ingredients: ["薯粉皮", "猪肉馅", "香菇", "葱", "紫菜"] },
  { id: 69, name: "万安鱼头", en: "Wan'an Chili Fish Head", region: "赣味 · 吉安", category: "赣菜", price: 82, spicy: 3, veg: false, popular: true, image: "dish-069.jpg", tags: ["咸鲜", "鲜辣"], desc: "鱼头鲜嫩，鲜椒、姜蒜铺得满，汤汁拌饭尤其过瘾。", ingredients: ["鳙鱼头", "鲜红椒", "青椒", "姜蒜", "米酒"] },
  { id: 70, name: "板鸭炒芹菜", en: "Cured Duck with Celery", region: "赣味 · 赣南", category: "赣菜", price: 46, spicy: 1, veg: false, popular: false, image: "dish-070.jpg", tags: ["咸香", "腊味"], desc: "板鸭咸香紧实，芹菜清脆解腻，一荤一素刚好平衡。", ingredients: ["板鸭", "芹菜", "干辣椒", "姜", "米酒"] },

  { id: 71, name: "黄山炖鸽", en: "Huangshan Pigeon Soup", region: "徽味 · 黄山", category: "徽菜", price: 72, spicy: 0, veg: false, popular: true, image: "dish-071.jpg", tags: ["咸鲜", "汤醇"], desc: "乳鸽与山药慢炖，肉酥汤鲜，是徽州山野里的温润滋味。", ingredients: ["乳鸽", "山药", "香菇", "姜", "枸杞"] },
  { id: 72, name: "火腿炖甲鱼", en: "Softshell Turtle with Ham", region: "徽味 · 徽州", category: "徽菜", price: 138, spicy: 0, veg: false, popular: false, image: "dish-072.jpg", tags: ["咸鲜", "浓汤"], desc: "甲鱼裙边软糯，火腿提鲜，汤汁浓醇却不油腻。", ingredients: ["净甲鱼", "徽州火腿", "冬笋", "香菇", "姜"] },
  { id: 73, name: "方腊鱼", en: "Fang La Fish", region: "徽味 · 黄山", category: "徽菜", price: 86, spicy: 1, veg: false, popular: false, image: "dish-073.jpg", tags: ["咸鲜", "酥香"], desc: "鱼块先炸后烧，虾仁点缀，造型讲究而味道咸鲜醇厚。", ingredients: ["鳜鱼", "虾仁", "冬笋", "香菇", "番茄汁"] },
  { id: 74, name: "李鸿章大杂烩", en: "Li Hongzhang Hotchpotch", region: "徽味 · 合肥", category: "徽菜", price: 88, spicy: 0, veg: false, popular: true, image: "dish-074.jpg", tags: ["咸鲜", "荟萃"], desc: "鸡肉、海参、鱼肚与菌菇同烩，食材丰富，鲜味层层叠加。", ingredients: ["鸡腿肉", "海参", "鱼肚", "香菇", "冬笋"] },
  { id: 75, name: "吴山贡鹅", en: "Wushan Braised Goose", region: "徽味 · 合肥", category: "徽菜", price: 68, spicy: 1, veg: false, popular: true, image: "dish-075.jpg", tags: ["卤香", "咸鲜"], desc: "鹅肉紧实不柴，香料卤汁渗进每一丝纤维，冷吃热吃都香。", ingredients: ["鹅腿", "生抽", "八角", "桂皮", "姜"] },
  { id: 76, name: "问政山笋", en: "Wenzheng Mountain Bamboo", region: "徽味 · 歙县", category: "徽菜", price: 38, spicy: 0, veg: false, popular: false, image: "dish-076.jpg", tags: ["咸鲜", "笋香"], desc: "鲜笋脆嫩，香菇与火腿吊出山野鲜味，清而不淡。", ingredients: ["鲜笋", "香菇", "火腿", "高汤", "葱"] },
  { id: 77, name: "淮南牛肉汤", en: "Huainan Beef Soup", region: "徽味 · 淮南", category: "徽菜", price: 36, spicy: 1, veg: false, popular: true, image: "dish-077.jpg", tags: ["咸鲜", "暖胃"], desc: "牛肉汤浓而清，豆饼粉丝吸满汤汁，胡椒香暖到胃里。", ingredients: ["熟牛肉", "牛骨汤", "豆饼", "粉丝", "香菜"] },
  { id: 78, name: "符离集烧鸡", en: "Fuliji Braised Chicken", region: "徽味 · 宿州", category: "徽菜", price: 58, spicy: 0, veg: false, popular: true, image: "dish-078.jpg", tags: ["卤香", "酥嫩"], desc: "鸡肉酥烂脱骨，卤香透骨，咸鲜中带一点回甜。", ingredients: ["童子鸡", "生抽", "冰糖", "八角", "桂皮"] },
  { id: 79, name: "葛粉圆子", en: "Kudzu Starch Pork Balls", region: "徽味 · 皖南", category: "徽菜", price: 42, spicy: 0, veg: false, popular: false, image: "dish-079.jpg", tags: ["咸鲜", "软糯"], desc: "葛粉裹着肉丁蒸成透亮圆子，口感软糯弹润，肉香十足。", ingredients: ["葛根粉", "五花肉", "香菇", "笋丁", "生抽"] },
  { id: 80, name: "咸肉烧春笋", en: "Salted Pork with Spring Bamboo", region: "徽味 · 宣城", category: "徽菜", price: 48, spicy: 0, veg: false, popular: true, image: "dish-080.jpg", tags: ["咸鲜", "春笋"], desc: "咸肉油香渗入春笋，笋脆肉醇，简单烧煮就是一锅鲜。", ingredients: ["咸肉", "春笋", "姜", "黄酒", "香葱"] },

  { id: 81, name: "鱼香肉丝", en: "Yu-shiang Shredded Pork", region: "川味 · 成都", category: "川菜", price: 42, spicy: 2, veg: false, popular: true, image: "dish-081.jpg", tags: ["咸鲜", "鱼香"], desc: "泡椒、姜蒜与香醋组成经典鱼香，肉丝嫩，木耳笋丝脆。", ingredients: ["猪里脊", "木耳", "笋", "泡椒", "香醋"] },
  { id: 82, name: "夫妻肺片", en: "Sichuan Beef & Tripe", region: "川味 · 成都", category: "川菜", price: 46, spicy: 3, veg: false, popular: true, image: "dish-082.jpg", tags: ["麻辣", "卤香"], desc: "牛肉牛肚薄切，红油、花椒与花生碎拌出麻辣层次。", ingredients: ["卤牛肉", "卤牛肚", "红油", "花椒粉", "花生碎"] },
  { id: 83, name: "钵钵鸡", en: "Bobo Chicken Skewers", region: "川味 · 乐山", category: "川菜", price: 48, spicy: 3, veg: false, popular: true, image: "dish-083.jpg", tags: ["麻辣", "冷浸"], desc: "鸡肉与脆蔬浸在藤椒红油里，冰凉爽口又麻辣鲜香。", ingredients: ["鸡腿肉", "藕片", "木耳", "红油", "藤椒油"] },
  { id: 84, name: "成都冒菜", en: "Chengdu Mao Cai", region: "川味 · 成都", category: "川菜", price: 42, spicy: 3, veg: false, popular: true, image: "dish-084.jpg", tags: ["麻辣", "一锅"], desc: "肉片、豆制品与时蔬在麻辣汤里冒熟，一个人也能吃火锅。", ingredients: ["牛肉片", "午餐肉", "豆皮", "藕", "麻辣底料"] },
  { id: 85, name: "毛血旺", en: "Mao Xue Wang", region: "川味 · 重庆", category: "川菜", price: 66, spicy: 3, veg: false, popular: true, image: "dish-085.jpg", tags: ["咸辣", "沸腾"], desc: "鸭血嫩、毛肚脆、午餐肉香，红汤麻辣厚重，一锅极下饭。", ingredients: ["鸭血", "毛肚", "午餐肉", "豆芽", "麻辣底料"] },
  { id: 86, name: "干锅花菜", en: "Dry-pot Cauliflower", region: "川味 · 家常", category: "川菜", price: 36, spicy: 2, veg: false, popular: true, image: "dish-086.jpg", tags: ["咸香", "锅气"], desc: "花菜边缘焦香，五花肉、豆豉与辣椒炒出浓郁镬气。", ingredients: ["有机花菜", "五花肉", "豆豉", "干辣椒", "蒜"] },
  { id: 87, name: "口水鸡", en: "Mouthwatering Chicken", region: "川味 · 成都", category: "川菜", price: 44, spicy: 3, veg: false, popular: true, image: "dish-087.jpg", tags: ["麻辣", "鲜嫩"], desc: "嫩鸡浇红油麻酱，花生碎和花椒香让人闻香生津。", ingredients: ["鸡腿", "红油", "花椒粉", "花生", "芝麻酱"] },
  { id: 88, name: "泡椒牛蛙", en: "Bullfrog with Pickled Chili", region: "川味 · 自贡", category: "川菜", price: 72, spicy: 3, veg: false, popular: false, image: "dish-088.jpg", tags: ["咸鲜", "泡椒"], desc: "牛蛙滑嫩，泡椒酸辣尖锐，子姜鲜香，越吃越有味。", ingredients: ["净牛蛙", "泡椒", "子姜", "莴笋", "豆瓣酱"] },
  { id: 89, name: "川味粉蒸肉", en: "Sichuan Steamed Pork", region: "川味 · 民间", category: "川菜", price: 48, spicy: 2, veg: false, popular: false, image: "dish-089.jpg", tags: ["咸香", "软糯"], desc: "米粉吸满肉香与豆瓣味，五花肉蒸得软糯不散。", ingredients: ["五花肉", "蒸肉米粉", "豆瓣酱", "红薯", "花椒粉"] },
  { id: 90, name: "樟茶鸭", en: "Tea-smoked Duck", region: "川味 · 成都", category: "川菜", price: 68, spicy: 0, veg: false, popular: false, image: "dish-090.jpg", tags: ["茶香", "咸鲜"], desc: "家庭版以茶汤浸煮再煎香，鸭肉带樟茶气息，皮香肉嫩。", ingredients: ["鸭腿", "红茶", "樟木茶料", "花椒", "生抽"] },
  { id: 91, name: "甜水面", en: "Sweet Water Noodles", region: "川味 · 成都", category: "点心主食", price: 25, spicy: 2, veg: true, popular: false, image: "dish-091.jpg", tags: ["咸甜", "麻辣"], desc: "粗面筋道，复制酱油甜咸醇厚，红油与蒜泥收尾。", ingredients: ["粗面条", "复制酱油", "红油", "蒜", "芝麻酱"] },
  { id: 92, name: "宜宾燃面", en: "Yibin Burning Noodles", region: "川味 · 宜宾", category: "点心主食", price: 28, spicy: 3, veg: false, popular: true, image: "dish-092.jpg", tags: ["咸辣", "干香"], desc: "面条干爽，芽菜、花生与红油层层裹附，香得像要燃起来。", ingredients: ["细面", "宜宾芽菜", "肉末", "花生碎", "红油"] },

  { id: 93, name: "红烧狮子头", en: "Red-braised Lion's Head", region: "淮扬 · 扬州", category: "地方风味", price: 52, spicy: 0, veg: false, popular: true, image: "dish-093.jpg", tags: ["咸鲜", "软嫩"], desc: "大肉丸细火红烧，丰腴松软，青菜吸汁清爽解腻。", ingredients: ["猪肉馅", "荸荠", "青菜", "生抽", "冰糖"] },
  { id: 94, name: "新疆大盘鸡", en: "Xinjiang Big Plate Chicken", region: "西北 · 新疆", category: "地方风味", price: 68, spicy: 2, veg: false, popular: true, image: "dish-094.jpg", tags: ["咸香", "浓郁"], desc: "鸡块土豆吸满香辣汤汁，配宽面吃，满足感十足。", ingredients: ["鸡腿肉", "土豆", "青椒", "豆瓣酱", "宽面"] },
  { id: 95, name: "东北地三鲜", en: "Three Fresh Vegetables", region: "东北 · 辽宁", category: "地方风味", price: 34, spicy: 0, veg: true, popular: true, image: "dish-095.jpg", tags: ["咸鲜", "素食"], desc: "茄子软糯、土豆焦香、青椒清脆，浓汁裹住三样家常鲜。", ingredients: ["茄子", "土豆", "青椒", "生抽", "蒜"] },
  { id: 96, name: "黄焖鸡米饭", en: "Braised Chicken Rice", region: "鲁味 · 济南", category: "地方风味", price: 36, spicy: 1, veg: false, popular: true, image: "dish-096.jpg", tags: ["咸鲜", "套餐"], desc: "鸡腿肉焖得滑嫩，香菇青椒入汁，一锅配一碗饭正合适。", ingredients: ["鸡腿肉", "香菇", "青椒", "生抽", "米饭"] },
  { id: 97, name: "台式卤肉饭", en: "Taiwanese Braised Pork Rice", region: "台味 · 台南", category: "地方风味", price: 38, spicy: 0, veg: false, popular: true, image: "dish-097.jpg", tags: ["咸香", "卤味"], desc: "肉燥酱香胶润，卤蛋入味，浇在热饭上是朴实满足。", ingredients: ["五花肉", "鸡蛋", "红葱酥", "生抽", "米饭"] },
  { id: 98, name: "西安肉夹馍", en: "Xi'an Pork Roujiamo", region: "西北 · 西安", category: "地方风味", price: 28, spicy: 0, veg: false, popular: true, image: "dish-098.jpg", tags: ["咸香", "饱腹"], desc: "腊汁肉剁得细碎多汁，夹进平底锅烙脆的白吉馍。", ingredients: ["五花肉", "白吉馍", "八角", "桂皮", "生抽"] },
  { id: 99, name: "柳州螺蛳粉", en: "Liuzhou Luosifen", region: "桂味 · 柳州", category: "地方风味", price: 32, spicy: 3, veg: false, popular: true, image: "dish-099.jpg", tags: ["咸辣", "酸笋"], desc: "螺汤鲜辣，酸笋气味鲜明，腐竹花生让口感更丰富。", ingredients: ["干米粉", "螺蛳汤料", "酸笋", "腐竹", "花生"] },
  { id: 100, name: "潮汕牛肉粿条", en: "Chaoshan Beef Kway Teow", region: "粤味 · 潮汕", category: "地方风味", price: 42, spicy: 0, veg: false, popular: true, image: "dish-100.jpg", tags: ["咸鲜", "汤粉"], desc: "牛肉刚熟嫩滑，粿条爽滑，清汤以芹菜和南姜提鲜。", ingredients: ["鲜粿条", "牛肉", "牛骨汤", "芹菜", "南姜"] }
];

const categories = ["全部", "湘菜", "赣菜", "川菜", "徽菜", "粤菜", "鲁菜", "苏浙", "闽菜", "京味", "点心主食", "地方风味", "素食"];
const categoryLabels = { "全部": "咸香下饭精选", "湘菜": "潇湘香辣", "赣菜": "赣鄱鲜辣", "川菜": "巴蜀麻辣", "徽菜": "徽州咸鲜", "粤菜": "岭南清鲜", "鲁菜": "齐鲁醇厚", "苏浙": "江南雅味", "闽菜": "闽地山海", "京味": "古都风味", "点心主食": "面点主食", "地方风味": "南北风味", "素食": "清蔬素味" };

const state = {
  category: "全部",
  query: "",
  vegOnly: false,
  sort: "recommended",
  cart: JSON.parse(localStorage.getItem("huaxia-cart") || "{}"),
  favorites: new Set(JSON.parse(localStorage.getItem("huaxia-favorites") || "[]")),
  service: "delivery"
};

const els = {
  grid: document.querySelector("#dish-grid"),
  tabs: document.querySelector("#category-tabs"),
  search: document.querySelector("#dish-search"),
  vegFilter: document.querySelector("#veg-filter"),
  sort: document.querySelector("#sort-menu"),
  resultLabel: document.querySelector("#result-label"),
  resultCount: document.querySelector("#result-count"),
  emptyState: document.querySelector("#empty-state"),
  cartDrawer: document.querySelector("#cart-drawer"),
  cartBackdrop: document.querySelector("#drawer-backdrop"),
  cartItems: document.querySelector("#cart-items"),
  cartEmpty: document.querySelector("#cart-empty"),
  cartSummary: document.querySelector("#cart-summary"),
  dishDialog: document.querySelector("#dish-dialog"),
  dishDialogContent: document.querySelector("#dish-dialog-content"),
  checkoutDialog: document.querySelector("#checkout-dialog"),
  checkoutForm: document.querySelector("#checkout-form"),
  mobileCart: document.querySelector("#mobile-cart"),
  success: document.querySelector("#order-success")
};

function iconRefresh() {
  if (window.lucide) window.lucide.createIcons();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
}

function spiceMarkup(level) {
  return `<span class="spice-level" aria-label="辣度 ${level} 级">${[1,2,3].map(n => `<i class="${n <= level ? "on" : ""}"></i>`).join("")}</span>`;
}

function filteredDishes() {
  const query = state.query.trim().toLowerCase();
  let list = dishes.filter(dish => {
    const inCategory = state.category === "全部" || dish.category === state.category || (state.category === "素食" && dish.veg);
    const inQuery = !query || [dish.name, dish.en, dish.region, dish.category, dish.tags.join(" "), dish.desc].join(" ").toLowerCase().includes(query);
    return inCategory && inQuery && (!state.vegOnly || dish.veg);
  });

  if (state.sort === "price-low") list.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") list.sort((a, b) => b.price - a.price);
  if (state.sort === "spicy") list.sort((a, b) => b.spicy - a.spicy || Number(b.popular) - Number(a.popular));
  if (state.sort === "recommended") {
    const preference = { "湘菜": 5, "赣菜": 4, "徽菜": 4, "川菜": 3 };
    list.sort((a, b) => (preference[b.category] || 0) - (preference[a.category] || 0) || Number(b.popular) - Number(a.popular) || a.id - b.id);
  }
  return list;
}

function renderTabs() {
  els.tabs.innerHTML = categories.map(category => `<button type="button" role="tab" aria-selected="${state.category === category}" class="${state.category === category ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
}

function renderDishes() {
  const list = filteredDishes();
  const label = state.query ? `“${escapeHtml(state.query)}” 的结果` : (state.vegOnly ? "素食精选" : categoryLabels[state.category]);
  els.resultLabel.innerHTML = label;
  els.resultCount.textContent = `${list.length} 道`;
  els.emptyState.hidden = list.length > 0;

  els.grid.innerHTML = list.map((dish, index) => `
    <article class="dish-card" style="animation-delay:${Math.min(index * 35, 280)}ms">
      <div class="dish-image" data-detail="${dish.id}" role="button" tabindex="0" aria-label="查看${dish.name}详情">
        <img src="assets/images/${dish.image}" alt="${dish.name}" loading="lazy" />
        <div class="dish-badges">
          <span class="dish-badge serving">1 人份</span>
          ${dish.popular ? `<span class="dish-badge">人气之选</span>` : ""}
          ${dish.spicy === 3 ? `<span class="dish-badge hot">重辣</span>` : ""}
          ${dish.veg ? `<span class="dish-badge">素食</span>` : ""}
        </div>
        <button class="favorite-button ${state.favorites.has(dish.id) ? "active" : ""}" type="button" data-favorite="${dish.id}" aria-label="${state.favorites.has(dish.id) ? "取消收藏" : "收藏"}${dish.name}" title="收藏">
          <i data-lucide="heart" aria-hidden="true"></i>
        </button>
        <span class="dish-origin">${dish.region}</span>
      </div>
      <div class="dish-info">
        <div class="dish-heading"><h3>${dish.name}</h3><strong>¥${dish.price}</strong></div>
        <p class="dish-description">${dish.desc}</p>
        <div class="dish-meta">
          <div class="flavor-tags">${spiceMarkup(dish.spicy)}${dish.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
          <button class="add-button" type="button" data-add="${dish.id}" aria-label="将${dish.name}加入购物车" title="加入购物车"><i data-lucide="plus" aria-hidden="true"></i></button>
        </div>
      </div>
    </article>
  `).join("");
  iconRefresh();
}

function persistCart() {
  localStorage.setItem("huaxia-cart", JSON.stringify(state.cart));
}

function cartEntries() {
  return Object.entries(state.cart).map(([id, qty]) => ({ dish: dishes.find(item => item.id === Number(id)), qty })).filter(item => item.dish && item.qty > 0);
}

function cartTotals(service = state.service) {
  const subtotal = cartEntries().reduce((sum, item) => sum + item.dish.price * item.qty, 0);
  const count = cartEntries().reduce((sum, item) => sum + item.qty, 0);
  const delivery = count && service === "delivery" ? (subtotal >= 168 ? 0 : 6) : 0;
  return { subtotal, count, delivery, total: subtotal + delivery };
}

function renderCart() {
  const entries = cartEntries();
  const totals = cartTotals();
  document.querySelector("#cart-count").textContent = totals.count;
  document.querySelector("#mobile-cart-count").textContent = totals.count;
  document.querySelector("#mobile-cart-total").textContent = `¥${totals.total}`;
  document.querySelector("#cart-subtotal").textContent = `¥${totals.subtotal}`;
  document.querySelector("#cart-delivery-fee").textContent = totals.delivery ? `¥${totals.delivery}` : "免配送费";
  document.querySelector("#cart-total").textContent = `¥${totals.total}`;
  document.querySelector("#checkout-total").textContent = `¥${totals.total}`;
  els.mobileCart.hidden = totals.count === 0;
  els.cartEmpty.hidden = entries.length > 0;
  els.cartSummary.hidden = entries.length === 0;

  els.cartItems.innerHTML = entries.map(({ dish, qty }) => `
    <div class="cart-item">
      <img src="assets/images/${dish.image}" alt="${dish.name}" />
      <div>
        <h4>${dish.name}</h4>
        <p>¥${dish.price}</p>
        <div class="quantity">
          <button type="button" data-qty="${dish.id}" data-change="-1" aria-label="减少一份${dish.name}"><i data-lucide="minus" aria-hidden="true"></i></button>
          <span>${qty}</span>
          <button type="button" data-qty="${dish.id}" data-change="1" aria-label="增加一份${dish.name}"><i data-lucide="plus" aria-hidden="true"></i></button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${dish.id}" aria-label="移除${dish.name}" title="移除"><i data-lucide="trash-2" aria-hidden="true"></i></button>
    </div>
  `).join("");
  iconRefresh();
}

function addToCart(id, quantity = 1) {
  state.cart[id] = (state.cart[id] || 0) + quantity;
  persistCart();
  renderCart();
  const button = document.querySelector(`[data-add="${id}"]`);
  if (button) {
    button.classList.add("added");
    setTimeout(() => button.classList.remove("added"), 450);
  }
}

function changeQuantity(id, change) {
  state.cart[id] = (state.cart[id] || 0) + change;
  if (state.cart[id] <= 0) delete state.cart[id];
  persistCart();
  renderCart();
}

function openCart() {
  els.cartDrawer.classList.add("open");
  els.cartBackdrop.classList.add("show");
  els.cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeCart() {
  els.cartDrawer.classList.remove("open");
  els.cartBackdrop.classList.remove("show");
  els.cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

function openDishDetail(id) {
  const dish = dishes.find(item => item.id === id);
  if (!dish) return;
  const recipe = window.recipeDetails[id];
  els.dishDialogContent.innerHTML = `
    <div class="dish-detail">
      <div class="dish-detail-image"><img src="assets/images/${dish.image}" alt="${dish.name}" /></div>
      <div class="dish-detail-copy">
        <span class="origin">${dish.region} · ${dish.category}</span>
        <h2>${dish.name}</h2>
        <p class="english">${dish.en}</p>
        <p class="detail-description">${dish.desc}</p>
        <div class="recipe-meta"><span><i data-lucide="user-round" aria-hidden="true"></i> 1 人份</span><span><i data-lucide="clock-3" aria-hidden="true"></i> 约 ${recipe.time}</span><span><i data-lucide="cooking-pot" aria-hidden="true"></i> 仅需电磁炉 / 微波炉</span></div>
        <section class="recipe-section">
          <h3>具体食材</h3>
          <ul class="ingredient-amounts">${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}</ul>
          <h3>具体做法</h3>
          <ol class="recipe-steps">${recipe.steps.map((step, index) => `<li><b>${index + 1}</b><span>${step}</span></li>`).join("")}</ol>
        </section>
        <div class="dish-detail-footer">
          <div>${spiceMarkup(dish.spicy)} <strong>¥${dish.price}</strong></div>
          <button class="primary-button" type="button" data-dialog-add="${dish.id}"><i data-lucide="plus" aria-hidden="true"></i> 加入已选</button>
        </div>
      </div>
    </div>`;
  els.dishDialog.showModal();
  iconRefresh();
}

function resetFilters() {
  state.category = "全部";
  state.query = "";
  state.vegOnly = false;
  state.sort = "recommended";
  els.search.value = "";
  els.sort.value = "recommended";
  els.vegFilter.classList.remove("active");
  els.vegFilter.setAttribute("aria-pressed", "false");
  renderTabs();
  renderDishes();
}

els.tabs.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderTabs();
  renderDishes();
});

els.search.addEventListener("input", event => {
  state.query = event.target.value;
  renderDishes();
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && document.activeElement !== els.search && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    els.search.focus();
  }
  if (event.key === "Escape") closeCart();
});

els.vegFilter.addEventListener("click", () => {
  state.vegOnly = !state.vegOnly;
  els.vegFilter.classList.toggle("active", state.vegOnly);
  els.vegFilter.setAttribute("aria-pressed", String(state.vegOnly));
  renderDishes();
});

els.sort.addEventListener("change", event => {
  state.sort = event.target.value;
  renderDishes();
});

els.grid.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  const add = event.target.closest("[data-add]");
  const detail = event.target.closest("[data-detail]");
  if (favorite) {
    event.stopPropagation();
    const id = Number(favorite.dataset.favorite);
    state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
    localStorage.setItem("huaxia-favorites", JSON.stringify([...state.favorites]));
    renderDishes();
  } else if (add) {
    addToCart(Number(add.dataset.add));
  } else if (detail) {
    openDishDetail(Number(detail.dataset.detail));
  }
});

els.grid.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-detail]")) {
    event.preventDefault();
    openDishDetail(Number(event.target.dataset.detail));
  }
});

els.cartItems.addEventListener("click", event => {
  const qty = event.target.closest("[data-qty]");
  const remove = event.target.closest("[data-remove]");
  if (qty) changeQuantity(Number(qty.dataset.qty), Number(qty.dataset.change));
  if (remove) {
    delete state.cart[remove.dataset.remove];
    persistCart();
    renderCart();
  }
});

document.querySelector("#open-cart").addEventListener("click", openCart);
document.querySelector("#mobile-cart").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
els.cartBackdrop.addEventListener("click", closeCart);
document.querySelector("#go-order").addEventListener("click", () => {
  closeCart();
  document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#reset-filters").addEventListener("click", resetFilters);

document.querySelector("#chef-recommend").addEventListener("click", () => {
  const picks = dishes.filter(dish => dish.popular).sort(() => Math.random() - 0.5).slice(0, 3);
  picks.forEach(dish => addToCart(dish.id));
  openCart();
});

document.querySelector("#close-dish-dialog").addEventListener("click", () => els.dishDialog.close());
els.dishDialog.addEventListener("click", event => {
  if (event.target === els.dishDialog) els.dishDialog.close();
  const add = event.target.closest("[data-dialog-add]");
  if (add) {
    addToCart(Number(add.dataset.dialogAdd));
    els.dishDialog.close();
    openCart();
  }
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  closeCart();
  els.checkoutDialog.showModal();
});
document.querySelector("#close-checkout").addEventListener("click", () => els.checkoutDialog.close());

document.querySelectorAll("[data-service]").forEach(button => {
  button.addEventListener("click", () => {
    state.service = button.dataset.service;
    document.querySelectorAll("[data-service]").forEach(item => item.classList.toggle("active", item === button));
    const addressField = document.querySelector("#address-field");
    addressField.hidden = state.service === "dine-in";
    addressField.querySelector("input").required = state.service === "delivery";
    renderCart();
  });
});

els.checkoutForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!els.checkoutForm.reportValidity()) return;
  const submitButton = document.querySelector("#submit-order");
  const feedback = document.querySelector("#checkout-feedback");
  const formData = new FormData(els.checkoutForm);
  const apiUrl = window.HUAXIA_ORDER_CONFIG?.apiUrl;

  feedback.textContent = "";
  submitButton.disabled = true;
  submitButton.classList.add("loading");
  submitButton.firstChild.textContent = "正在提交… ";

  try {
    if (!apiUrl) throw new Error("订单服务正在配置，请稍后再试");
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        phone: formData.get("phone"),
        address: formData.get("address"),
        note: formData.get("note"),
        website: formData.get("website"),
        service: state.service,
        items: cartEntries().map(({ dish, qty }) => ({ id: dish.id, qty }))
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) throw new Error(result.message || "提交失败，请稍后再试");

    els.checkoutDialog.close();
    document.querySelector("#success-message").textContent = `${result.orderNo} · ${state.service === "delivery" ? "预计 30–45 分钟送达，请留意电话" : "预计 20 分钟备好，到店后报手机号取餐"}`;
    els.success.classList.add("show");
    state.cart = {};
    persistCart();
    els.checkoutForm.reset();
    state.service = "delivery";
    document.querySelectorAll("[data-service]").forEach(item => item.classList.toggle("active", item.dataset.service === "delivery"));
    document.querySelector("#address-field").hidden = false;
    document.querySelector("#address-field input").required = true;
    renderCart();
    setTimeout(() => els.success.classList.remove("show"), 5200);
  } catch (error) {
    feedback.textContent = error.message || "订单提交失败，请稍后再试";
  } finally {
    submitButton.disabled = false;
    submitButton.classList.remove("loading");
    submitButton.firstChild.textContent = "提交订单 ";
  }
});

window.addEventListener("scroll", () => document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 36), { passive: true });

renderTabs();
renderDishes();
renderCart();
window.addEventListener("load", iconRefresh);

