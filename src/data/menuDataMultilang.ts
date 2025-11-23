import { Language } from '../types';

export interface MenuItemMultilang {
  name: Record<Language, string>;
  price: number;
  image: string;
  description: Record<Language, string>;
  detailedDescription: Record<Language, string>;
}

export interface MenuCategoryMultilang {
  category: Record<Language, string>;
  items: MenuItemMultilang[];
}

export const menuDataMultilang: MenuCategoryMultilang[] = [
  {
    category: {
      tr: "Kampanya",
      en: "Campaign",
      ru: "Акция"
    },
    items: [
      {
        name: {
          tr: "Tatlı Alana Kahve Bedava",
          en: "Free Coffee with Dessert",
          ru: "Бесплатный кофе с десертом"
        },
        price: 0,
        image: "https://images.pexels.com/photos/14630365/pexels-photo-14630365.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "",
          en: "",
          ru: ""
        },
        detailedDescription: {
          tr: "Herhangi bir tatlı siparişinizle kahveniz bizden!",
          en: "Your coffee is on us with any dessert order!",
          ru: "Ваш кофе за наш счет при заказе любого десерта!"
        }
      }
    ]
  },
  {
    category: {
      tr: "Frozen",
      en: "Frozen",
      ru: "Фрозен"
    },
    items: [
      {
        name: {
          tr: "Karpuz Çilek Frozen",
          en: "Watermelon Strawberry Frozen",
          ru: "Арбузно-клубничный фрозен"
        },
        price: 170,
        image: "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Karpuz ve çilek püresi ile hazırlanan serinletici frozen.",
          en: "Refreshing frozen made with watermelon and strawberry puree.",
          ru: "Освежающий фрозен из арбузного и клубничного пюре."
        },
        detailedDescription: {
          tr: "Taptaze karpuz ve çilek püresinin doğal canlılığıyla hazırlanan bu frozen, sıcak günlerde ferah bir mola sunmak için sevgi ve profesyonellikle hazırlanır.",
          en: "This frozen is prepared with the natural vibrancy of fresh watermelon and strawberry puree, crafted with love and professionalism to offer a refreshing break on hot days.",
          ru: "Этот фрозен приготовлен из свежего арбузного и клубничного пюре с естественной яркостью, с любовью и профессионализмом, чтобы предложить освежающий перерыв в жаркие дни."
        }
      },
      {
        name: {
          tr: "Çilek Frozen",
          en: "Strawberry Frozen",
          ru: "Клубничный фрозен"
        },
        price: 170,
        image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Taze çilek püresi ve buz ile yapılmış ferah içecek.",
          en: "Refreshing drink made with fresh strawberry puree and ice.",
          ru: "Освежающий напиток из свежего клубничного пюре и льда."
        },
        detailedDescription: {
          tr: "Özenle seçilen çileklerin pürüzsüz püresiyle hazırlanan bu frozen, tatlı ve ferah lezzet arayanlar için hassasiyet ve sevgiyle hazırlanmış bir yaz klasiğidir.",
          en: "Prepared with the smooth puree of carefully selected strawberries, this frozen is a summer classic crafted with care and love for those seeking sweet and refreshing flavors.",
          ru: "Приготовленный из гладкого пюре тщательно отобранной клубники, этот фрозен - летняя классика, созданная с заботой и любовью для тех, кто ищет сладкие и освежающие вкусы."
        }
      },
      {
        name: {
          tr: "Çarkıfelek Frozen",
          en: "Passion Fruit Frozen",
          ru: "Фрозен из маракуйи"
        },
        price: 170,
        image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Passion fruit aromalı tropik frozen.",
          en: "Tropical frozen with passion fruit flavor.",
          ru: "Тропический фрозен со вкусом маракуйи."
        },
        detailedDescription: {
          tr: "Çarkıfelek meyvesinin egzotik aromasını buzlu kıvamla buluşturan bu tat, ferahlığı profesyonellik ve sevgiyle harmanlayan özel bir içecektir.",
          en: "This taste combines the exotic aroma of passion fruit with an icy texture, a special drink that blends refreshment with professionalism and love.",
          ru: "Этот вкус сочетает экзотический аромат маракуйи с ледяной текстурой, особый напиток, который сочетает свежесть с профессионализмом и любовью."
        }
      },
      {
        name: {
          tr: "Orman Meyveli Frozen",
          en: "Forest Fruit Frozen",
          ru: "Фрозен из лесных ягод"
        },
        price: 170,
        image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Böğürtlen, yaban mersini ve frambuaz karışımlı frozen.",
          en: "Frozen mixed with blackberry, blueberry and raspberry.",
          ru: "Фрозен из ежевики, черники и малины."
        },
        detailedDescription: {
          tr: "Böğürtlen, frambuaz ve yaban mersinin derin aromalarını taşıyan bu frozen, doğal meyve lezzetlerini sevgiyle bir araya getirir ve özel bir ferahlık sunar.",
          en: "Carrying the deep aromas of blackberry, raspberry and blueberry, this frozen lovingly brings together natural fruit flavors and offers a special refreshment.",
          ru: "Несущий глубокие ароматы ежевики, малины и черники, этот фрозен с любовью объединяет натуральные фруктовые вкусы и предлагает особую свежесть."
        }
      },
      {
        name: {
          tr: "Mango Frozen",
          en: "Mango Frozen",
          ru: "Манго фрозен"
        },
        price: 170,
        image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600",
        description: {
          tr: "Mango püresiyle hazırlanan tropik frozen.",
          en: "Tropical frozen prepared with mango puree.",
          ru: "Тропический фрозен из мангового пюре."
        },
        detailedDescription: {
          tr: "Olgun mango püresinin tropik tatlılığıyla hazırlanan bu frozen, hem nefis aroması hem de özenli yapımıyla keyifli bir yaz serinliği sunar.",
          en: "Prepared with the tropical sweetness of ripe mango puree, this frozen offers a delightful summer coolness with both its exquisite aroma and careful preparation.",
          ru: "Приготовленный с тропической сладостью спелого мангового пюре, этот фрозен предлагает восхитительную летнюю прохладу как своим изысканным ароматом, так и тщательным приготовлением."
        }
      }
    ]
  },
  {
    category: {
      tr: "Soğuk İçecekler",
      en: "Cold Drinks",
      ru: "Холодные напитки"
    },
    items: [
      {
        name: {
          tr: "Limonata",
          en: "Lemonade",
          ru: "Лимонад"
        },
        price: 120,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Taze limon suyu ile hazırlanan klasik limonata.",
          en: "Classic lemonade made with fresh lemon juice.",
          ru: "Классический лимонад из свежего лимонного сока."
        },
        detailedDescription: {
          tr: "Taze sıkılmış limonlarla hazırlanan klasik limonatamız, doğal ferahlığı sevgimiz ve profesyonelliğimizle buluşturan eşsiz bir lezzettir.",
          en: "Our classic lemonade made with freshly squeezed lemons is a unique flavor that combines natural freshness with our love and professionalism.",
          ru: "Наш классический лимонад из свежевыжатых лимонов - это уникальный вкус, сочетающий натуральную свежесть с нашей любовью и профессионализмом."
        }
      },
      {
        name: {
          tr: "Karpuz Çilek Limonata",
          en: "Watermelon Strawberry Lemonade",
          ru: "Арбузно-клубничный лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/2103949/pexels-photo-2103949.jpeg",
        description: {
          tr: "Limonata, karpuz ve çilek karışımı.",
          en: "Lemonade, watermelon and strawberry mix.",
          ru: "Смесь лимонада, арбуза и клубники."
        },
        detailedDescription: {
          tr: "Karpuz ve çileğin doğal tatlılığı, limonatanın canlı asiditesiyle sevgiyle harmanlanarak özenle hazırlanmış benzersiz bir yaz içeceği sunar.",
          en: "The natural sweetness of watermelon and strawberry is lovingly blended with the vibrant acidity of lemonade to offer a carefully prepared unique summer drink.",
          ru: "Натуральная сладость арбуза и клубники с любовью смешивается с яркой кислотностью лимонада, предлагая тщательно приготовленный уникальный летний напиток."
        }
      },
      {
        name: {
          tr: "Çilek Limonata",
          en: "Strawberry Lemonade",
          ru: "Клубничный лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg",
        description: {
          tr: "Taze çilek püresi ile zenginleştirilmiş limonata.",
          en: "Lemonade enriched with fresh strawberry puree.",
          ru: "Лимонад, обогащенный свежим клубничным пюре."
        },
        detailedDescription: {
          tr: "Doğal çilek tadının limonata ile birleştiği bu içecek, ferahlığı ve tatlılığı mükemmel dengede sunmak için özenle hazırlanır.",
          en: "This drink where natural strawberry flavor meets lemonade is carefully prepared to offer refreshment and sweetness in perfect balance.",
          ru: "Этот напиток, где натуральный клубничный вкус встречается с лимонадом, тщательно приготовлен, чтобы предложить свежесть и сладость в идеальном балансе."
        }
      },
      {
        name: {
          tr: "Naneli Limonata",
          en: "Mint Lemonade",
          ru: "Мятный лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Nane yaprakları ile hazırlanmış ferah limonata.",
          en: "Refreshing lemonade prepared with mint leaves.",
          ru: "Освежающий лимонад с листьями мяты."
        },
        detailedDescription: {
          tr: "Taze nane yapraklarının canlı aromasıyla hazırlanmış bu limonata, her anınıza ferahlık katmak için sevgiyle üretilir.",
          en: "This lemonade prepared with the vibrant aroma of fresh mint leaves is produced with love to add freshness to every moment.",
          ru: "Этот лимонад, приготовленный с ярким ароматом свежих листьев мяты, производится с любовью, чтобы добавить свежесть каждому моменту."
        }
      },
      {
        name: {
          tr: "Mango Limonata",
          en: "Mango Lemonade",
          ru: "Манго лимонад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg",
        description: {
          tr: "Mango aromalı limonata.",
          en: "Mango flavored lemonade.",
          ru: "Лимонад со вкусом манго."
        },
        detailedDescription: {
          tr: "Tropik mango aroması ile limonatanın ferahlığını birleştiren bu içecek, profesyonel bir denge ile hazırlanmış özel bir karışımdır.",
          en: "This drink combining tropical mango aroma with the freshness of lemonade is a special blend prepared with professional balance.",
          ru: "Этот напиток, сочетающий тропический аромат манго со свежестью лимонада, представляет собой особую смесь, приготовленную с профессиональным балансом."
        }
      },
      {
        name: {
          tr: "Ice Tea",
          en: "Ice Tea",
          ru: "Холодный чай"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Siyah çay bazlı soğuk çay.",
          en: "Black tea based cold tea.",
          ru: "Холодный чай на основе черного чая."
        },
        detailedDescription: {
          tr: "Demlenmiş çayın taze tadını koruyarak hazırlanan bu Ice Tea, hafif aromasıyla sevgi ve ustalıkla sunulan bir ferahlık kaynağıdır.",
          en: "This Ice Tea prepared while preserving the fresh taste of brewed tea is a source of refreshment served with love and mastery with its light aroma.",
          ru: "Этот холодный чай, приготовленный с сохранением свежего вкуса заваренного чая, является источником свежести, подаваемым с любовью и мастерством с его легким ароматом."
        }
      },
      {
        name: {
          tr: "Pepsi",
          en: "Pepsi",
          ru: "Пепси"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Gazlı içecek.",
          en: "Carbonated drink.",
          ru: "Газированный напиток."
        },
        detailedDescription: {
          tr: "Klasik ve enerjik tadıyla serinletici bir içecek deneyimi.",
          en: "A refreshing drink experience with its classic and energetic taste.",
          ru: "Освежающий напиток с классическим и энергичным вкусом."
        }
      },
      {
        name: {
          tr: "Meyve Suyu",
          en: "Fruit Juice",
          ru: "Фруктовый сок"
        },
        price: 100,
        image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg",
        description: {
          tr: "Karışık meyve aromalı içecek.",
          en: "Mixed fruit flavored drink.",
          ru: "Напиток со смешанным фруктовым вкусом."
        },
        detailedDescription: {
          tr: "Doğal meyve aromalarını taşıyan hafif ve ferahlatıcı içim.",
          en: "Light and refreshing drink carrying natural fruit aromas.",
          ru: "Легкий и освежающий напиток с натуральными фруктовыми ароматами."
        }
      },
      {
        name: {
          tr: "Yedigün",
          en: "Yedigun",
          ru: "Едигюн"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Portakal aromalı gazlı içecek.",
          en: "Orange flavored carbonated drink.",
          ru: "Газированный напиток со вкусом апельсина."
        },
        detailedDescription: {
          tr: "Portakal tadının enerjik ve canlı bir yorumunu sunar.",
          en: "Offers an energetic and vibrant interpretation of orange flavor.",
          ru: "Предлагает энергичную и яркую интерпретацию апельсинового вкуса."
        }
      },
      {
        name: {
          tr: "Sade Soda",
          en: "Plain Soda",
          ru: "Простая содовая"
        },
        price: 65,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Doğal maden sodası.",
          en: "Natural mineral soda.",
          ru: "Натуральная минеральная содовая."
        },
        detailedDescription: {
          tr: "Doğal mineralli yapısıyla hafif ve ferah bir içim sunar.",
          en: "Offers a light and refreshing drink with its natural mineral structure.",
          ru: "Предлагает легкий и освежающий напиток с натуральной минеральной структурой."
        }
      },
      {
        name: {
          tr: "Meyveli Soda",
          en: "Fruit Soda",
          ru: "Фруктовая содовая"
        },
        price: 75,
        image: "https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg",
        description: {
          tr: "Meyve aromalı gazlı içecek.",
          en: "Fruit flavored carbonated drink.",
          ru: "Газированный напиток с фруктовым вкусом."
        },
        detailedDescription: {
          tr: "Hafif tatlı meyve aromalarıyla canlandırıcı bir soda deneyimi.",
          en: "A revitalizing soda experience with lightly sweet fruit aromas.",
          ru: "Оживляющий опыт содовой с легкими сладкими фруктовыми ароматами."
        }
      },
      {
        name: {
          tr: "Churchill",
          en: "Churchill",
          ru: "Черчилль"
        },
        price: 90,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Soda, limon ve tuz karışımı.",
          en: "Soda, lemon and salt mix.",
          ru: "Смесь содовой, лимона и соли."
        },
        detailedDescription: {
          tr: "Soda, limon ve tuzun dengeli bir birleşimiyle hazırlanan ferahlatıcı karışım.",
          en: "Refreshing mix prepared with a balanced combination of soda, lemon and salt.",
          ru: "Освежающая смесь, приготовленная со сбалансированной комбинацией содовой, лимона и соли."
        }
      },
      {
        name: {
          tr: "Redbull",
          en: "Redbull",
          ru: "Редбулл"
        },
        price: 120,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Enerji içeceği.",
          en: "Energy drink.",
          ru: "Энергетический напиток."
        },
        detailedDescription: {
          tr: "Enerjiye ihtiyaç duyanlar için güçlü ve dinamik bir içim.",
          en: "A powerful and dynamic drink for those who need energy.",
          ru: "Мощный и динамичный напиток для тех, кому нужна энергия."
        }
      },
      {
        name: {
          tr: "Ayran",
          en: "Ayran",
          ru: "Айран"
        },
        price: 55,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Yoğurt, su ve tuz.",
          en: "Yogurt, water and salt.",
          ru: "Йогурт, вода и соль."
        },
        detailedDescription: {
          tr: "Doğal yoğurt ile hazırlanan ayran, tazelik ve hafiflik arayanlara geleneksel bir dokunuş sunar.",
          en: "Ayran prepared with natural yogurt offers a traditional touch to those seeking freshness and lightness.",
          ru: "Айран, приготовленный из натурального йогурта, предлагает традиционное прикосновение тем, кто ищет свежесть и легкость."
        }
      },
      {
        name: {
          tr: "Su",
          en: "Water",
          ru: "Вода"
        },
        price: 35,
        image: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
        description: {
          tr: "Doğal içme suyu.",
          en: "Natural drinking water.",
          ru: "Натуральная питьевая вода."
        },
        detailedDescription: {
          tr: "Saf ve doğal içme suyu.",
          en: "Pure and natural drinking water.",
          ru: "Чистая и натуральная питьевая вода."
        }
      }
    ]
  },
  {
    category: {
      tr: "Lumi Özel",
      en: "Lumi Special",
      ru: "Специальное Lumi"
    },
    items: [
      {
        name: {
          tr: "Lumi Special Latte",
          en: "Lumi Special Latte",
          ru: "Lumi Special Латте"
        },
        price: 155,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Özel şuruplar ve baharatlarla hazırlanan imza latte.",
          en: "Signature latte prepared with special syrups and spices.",
          ru: "Фирменный латте, приготовленный с особыми сиропами и специями."
        },
        detailedDescription: {
          tr: "Lumi'nin özel reçetesiyle hazırlanan, gizli baharat karışımı ve yumuşak içimiyle fark yaratan imza kahvemiz.",
          en: "Our signature coffee, prepared with Lumi's special recipe, making a difference with its secret spice blend and soft drink.",
          ru: "Наш фирменный кофе, приготовленный по особому рецепту Lumi, отличающийся секретной смесью специй и мягким вкусом."
        }
      },
      {
        name: {
          tr: "White Chocolate Mocha",
          en: "White Chocolate Mocha",
          ru: "Белый Шоколадный Мокко"
        },
        price: 145,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Beyaz çikolata ve espresso uyumu.",
          en: "Harmony of white chocolate and espresso.",
          ru: "Гармония белого шоколада и эспрессо."
        },
        detailedDescription: {
          tr: "Beyaz çikolatanın kremamsı tadıyla espressonun buluştuğu, tatlı severlerin favorisi.",
          en: "A favorite of sweet lovers, where the creamy taste of white chocolate meets espresso.",
          ru: "Фаворит любителей сладкого, где сливочный вкус белого шоколада встречается с эспрессо."
        }
      },
      {
        name: {
          tr: "Caramel Macchiato",
          en: "Caramel Macchiato",
          ru: "Карамельный Макиато"
        },
        price: 145,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Vanilya, espresso ve karamel.",
          en: "Vanilla, espresso and caramel.",
          ru: "Ваниль, эспрессо и карамель."
        },
        detailedDescription: {
          tr: "Vanilya şurubu, buharda ısıtılmış süt, espresso ve üzerine gezdirilen karamel sosun muhteşem uyumu.",
          en: "The magnificent harmony of vanilla syrup, steamed milk, espresso and caramel sauce drizzled on top.",
          ru: "Великолепная гармония ванильного сиропа, вспененного молока, эспрессо и карамельного соуса сверху."
        }
      }
    ]
  },
  {
    category: {
      tr: "Kokteyller",
      en: "Cocktails",
      ru: "Коктейли"
    },
    items: [
      {
        name: {
          tr: "Mojito (Alkolsüz)",
          en: "Mojito (Non-Alcoholic)",
          ru: "Мохито (Безалкогольный)"
        },
        price: 160,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Nane, limon ve soda ferahlığı.",
          en: "Mint, lemon and soda freshness.",
          ru: "Свежесть мяты, лимона и содовой."
        },
        detailedDescription: {
          tr: "Taze nane yaprakları, misket limonu ve sodanın buzla buluştuğu Küba klasiğinin alkolsüz yorumu.",
          en: "Non-alcoholic interpretation of the Cuban classic where fresh mint leaves, lime and soda meet ice.",
          ru: "Безалкогольная интерпретация кубинской классики, где свежие листья мяты, лайм и содовая встречаются со льдом."
        }
      },
      {
        name: {
          tr: "Blue Lagoon",
          en: "Blue Lagoon",
          ru: "Голубая Лагуна"
        },
        price: 160,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Mavi portakal aromalı kokteyl.",
          en: "Blue orange flavored cocktail.",
          ru: "Коктейль со вкусом голубого апельсина."
        },
        detailedDescription: {
          tr: "Egzotik mavi rengi ve turunçgil aromasıyla hem göze hem damağa hitap eden ferahlatıcı kokteyl.",
          en: "Refreshing cocktail appealing to both the eye and the palate with its exotic blue color and citrus aroma.",
          ru: "Освежающий коктейль, привлекающий и глаз, и вкус своим экзотическим синим цветом и цитрусовым ароматом."
        }
      },
      {
        name: {
          tr: "Pina Colada (Alkolsüz)",
          en: "Pina Colada (Non-Alcoholic)",
          ru: "Пина Колада (Безалкогольная)"
        },
        price: 160,
        image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg",
        description: {
          tr: "Ananas ve hindistan cevizi.",
          en: "Pineapple and coconut.",
          ru: "Ананас и кокос."
        },
        detailedDescription: {
          tr: "Ananas suyu ve hindistan cevizi aromasının kremamsı karışımıyla tropik bir kaçamak.",
          en: "A tropical escape with a creamy blend of pineapple juice and coconut flavor.",
          ru: "Тропический побег со сливочной смесью ананасового сока и кокосового аромата."
        }
      }
    ]
  },
  {
    category: {
      tr: "Atıştırmalıklar",
      en: "Snacks",
      ru: "Закуски"
    },
    items: [
      {
        name: {
          tr: "Kaşarlı Tost",
          en: "Cheddar Toast",
          ru: "Тост с сыром"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",
        description: {
          tr: "Çıtır ekmek arası erimiş kaşar.",
          en: "Melted cheddar between crispy bread.",
          ru: "Расплавленный сыр чеддер между хрустящим хлебом."
        },
        detailedDescription: {
          tr: "Özel tost ekmeği arasında bol kaşar peyniri ile hazırlanan, yanında domates ve salatalık ile servis edilen klasik lezzet.",
          en: "Classic flavor prepared with plenty of cheddar cheese between special toast bread, served with tomatoes and cucumbers.",
          ru: "Классический вкус, приготовленный с большим количеством сыра чеддер между специальным хлебом для тостов, подается с помидорами и огурцами."
        }
      },
      {
        name: {
          tr: "Karışık Tost",
          en: "Mixed Toast",
          ru: "Смешанный тост"
        },
        price: 130,
        image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",
        description: {
          tr: "Sucuk ve kaşar peynirli.",
          en: "With sujuk and cheddar cheese.",
          ru: "С суджуком и сыром чеддер."
        },
        detailedDescription: {
          tr: "Kaliteli sucuk ve kaşar peynirinin mükemmel uyumuyla hazırlanan doyurucu tost.",
          en: "Satisfying toast prepared with the perfect harmony of quality sujuk and cheddar cheese.",
          ru: "Сытный тост, приготовленный с идеальной гармонией качественного суджука и сыра чеддер."
        }
      },
      {
        name: {
          tr: "Sandviç",
          en: "Sandwich",
          ru: "Сэндвич"
        },
        price: 120,
        image: "https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg",
        description: {
          tr: "Beyaz peynir, domates, yeşillik.",
          en: "Feta cheese, tomato, greens.",
          ru: "Сыр фета, помидоры, зелень."
        },
        detailedDescription: {
          tr: "Taze baget ekmeği içerisinde beyaz peynir, domates, salatalık ve yeşilliklerle hazırlanan hafif öğün.",
          en: "Light meal prepared with feta cheese, tomatoes, cucumbers and greens in fresh baguette bread.",
          ru: "Легкая еда, приготовленная с сыром фета, помидорами, огурцами и зеленью в свежем багете."
        }
      }
    ]
  },
  {
    category: {
      tr: "Lumi Özel",
      en: "Lumi Special",
      ru: "Специальное Lumi"
    },
    items: [
      {
        name: {
          tr: "Lumi Special Latte",
          en: "Lumi Special Latte",
          ru: "Lumi Special Латте"
        },
        price: 155,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Özel şuruplar ve baharatlarla hazırlanan imza latte.",
          en: "Signature latte prepared with special syrups and spices.",
          ru: "Фирменный латте, приготовленный с особыми сиропами и специями."
        },
        detailedDescription: {
          tr: "Lumi'nin özel reçetesiyle hazırlanan, gizli baharat karışımı ve yumuşak içimiyle fark yaratan imza kahvemiz.",
          en: "Our signature coffee, prepared with Lumi's special recipe, making a difference with its secret spice blend and soft drink.",
          ru: "Наш фирменный кофе, приготовленный по особому рецепту Lumi, отличающийся секретной смесью специй и мягким вкусом."
        }
      },
      {
        name: {
          tr: "White Chocolate Mocha",
          en: "White Chocolate Mocha",
          ru: "Белый Шоколадный Мокко"
        },
        price: 145,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Beyaz çikolata ve espresso uyumu.",
          en: "Harmony of white chocolate and espresso.",
          ru: "Гармония белого шоколада и эспрессо."
        },
        detailedDescription: {
          tr: "Beyaz çikolatanın kremamsı tadıyla espressonun buluştuğu, tatlı severlerin favorisi.",
          en: "A favorite of sweet lovers, where the creamy taste of white chocolate meets espresso.",
          ru: "Фаворит любителей сладкого, где сливочный вкус белого шоколада встречается с эспрессо."
        }
      },
      {
        name: {
          tr: "Caramel Macchiato",
          en: "Caramel Macchiato",
          ru: "Карамельный Макиато"
        },
        price: 145,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Vanilya, espresso ve karamel.",
          en: "Vanilla, espresso and caramel.",
          ru: "Ваниль, эспрессо и карамель."
        },
        detailedDescription: {
          tr: "Vanilya şurubu, buharda ısıtılmış süt, espresso ve üzerine gezdirilen karamel sosun muhteşem uyumu.",
          en: "The magnificent harmony of vanilla syrup, steamed milk, espresso and caramel sauce drizzled on top.",
          ru: "Великолепная гармония ванильного сиропа, вспененного молока, эспрессо и карамельного соуса сверху."
        }
      }
    ]
  },
  {
    category: {
      tr: "Kokteyller",
      en: "Cocktails",
      ru: "Коктейли"
    },
    items: [
      {
        name: {
          tr: "Mojito (Alkolsüz)",
          en: "Mojito (Non-Alcoholic)",
          ru: "Мохито (Безалкогольный)"
        },
        price: 160,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Nane, limon ve soda ferahlığı.",
          en: "Mint, lemon and soda freshness.",
          ru: "Свежесть мяты, лимона и содовой."
        },
        detailedDescription: {
          tr: "Taze nane yaprakları, misket limonu ve sodanın buzla buluştuğu Küba klasiğinin alkolsüz yorumu.",
          en: "Non-alcoholic interpretation of the Cuban classic where fresh mint leaves, lime and soda meet ice.",
          ru: "Безалкогольная интерпретация кубинской классики, где свежие листья мяты, лайм и содовая встречаются со льдом."
        }
      },
      {
        name: {
          tr: "Blue Lagoon",
          en: "Blue Lagoon",
          ru: "Голубая Лагуна"
        },
        price: 160,
        image: "https://images.pexels.com/photos/1292294/pexels-photo-1292294.jpeg",
        description: {
          tr: "Mavi portakal aromalı kokteyl.",
          en: "Blue orange flavored cocktail.",
          ru: "Коктейль со вкусом голубого апельсина."
        },
        detailedDescription: {
          tr: "Egzotik mavi rengi ve turunçgil aromasıyla hem göze hem damağa hitap eden ferahlatıcı kokteyl.",
          en: "Refreshing cocktail appealing to both the eye and the palate with its exotic blue color and citrus aroma.",
          ru: "Освежающий коктейль, привлекающий и глаз, и вкус своим экзотическим синим цветом и цитрусовым ароматом."
        }
      },
      {
        name: {
          tr: "Pina Colada (Alkolsüz)",
          en: "Pina Colada (Non-Alcoholic)",
          ru: "Пина Колада (Безалкогольная)"
        },
        price: 160,
        image: "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg",
        description: {
          tr: "Ananas ve hindistan cevizi.",
          en: "Pineapple and coconut.",
          ru: "Ананас и кокос."
        },
        detailedDescription: {
          tr: "Ananas suyu ve hindistan cevizi aromasının kremamsı karışımıyla tropik bir kaçamak.",
          en: "A tropical escape with a creamy blend of pineapple juice and coconut flavor.",
          ru: "Тропический побег со сливочной смесью ананасового сока и кокосового аромата."
        }
      }
    ]
  },
  {
    category: {
      tr: "Atıştırmalıklar",
      en: "Snacks",
      ru: "Закуски"
    },
    items: [
      {
        name: {
          tr: "Kaşarlı Tost",
          en: "Cheddar Toast",
          ru: "Тост с сыром"
        },
        price: 110,
        image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",
        description: {
          tr: "Çıtır ekmek arası erimiş kaşar.",
          en: "Melted cheddar between crispy bread.",
          ru: "Расплавленный сыр чеддер между хрустящим хлебом."
        },
        detailedDescription: {
          tr: "Özel tost ekmeği arasında bol kaşar peyniri ile hazırlanan, yanında domates ve salatalık ile servis edilen klasik lezzet.",
          en: "Classic flavor prepared with plenty of cheddar cheese between special toast bread, served with tomatoes and cucumbers.",
          ru: "Классический вкус, приготовленный с большим количеством сыра чеддер между специальным хлебом для тостов, подается с помидорами и огурцами."
        }
      },
      {
        name: {
          tr: "Karışık Tost",
          en: "Mixed Toast",
          ru: "Смешанный тост"
        },
        price: 130,
        image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg",
        description: {
          tr: "Sucuk ve kaşar peynirli.",
          en: "With sujuk and cheddar cheese.",
          ru: "С суджуком и сыром чеддер."
        },
        detailedDescription: {
          tr: "Kaliteli sucuk ve kaşar peynirinin mükemmel uyumuyla hazırlanan doyurucu tost.",
          en: "Satisfying toast prepared with the perfect harmony of quality sujuk and cheddar cheese.",
          ru: "Сытный тост, приготовленный с идеальной гармонией качественного суджука и сыра чеддер."
        }
      },
      {
        name: {
          tr: "Sandviç",
          en: "Sandwich",
          ru: "Сэндвич"
        },
        price: 120,
        image: "https://images.pexels.com/photos/1647163/pexels-photo-1647163.jpeg",
        description: {
          tr: "Beyaz peynir, domates, yeşillik.",
          en: "Feta cheese, tomato, greens.",
          ru: "Сыр фета, помидоры, зелень."
        },
        detailedDescription: {
          tr: "Taze baget ekmeği içerisinde beyaz peynir, domates, salatalık ve yeşilliklerle hazırlanan hafif öğün.",
          en: "Light meal prepared with feta cheese, tomatoes, cucumbers and greens in fresh baguette bread.",
          ru: "Легкая еда, приготовленная с сыром фета, помидорами, огурцами и зеленью в свежем багете."
        }
      }
    ]
  },
  {
    category: {
      tr: "Tatlılar",
      en: "Desserts",
      ru: "Десерты"
    },
    items: [
      {
        name: {
          tr: "San Sebastian Cheesecake",
          en: "San Sebastian Cheesecake",
          ru: "Сан-Себастьян Чизкейк"
        },
        price: 165,
        image: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg",
        description: {
          tr: "Akışkan kıvamlı yanık cheesecake.",
          en: "Fluid consistency burnt cheesecake.",
          ru: "Жженый чизкейк с жидкой консистенцией."
        },
        detailedDescription: {
          tr: "Dışı karamelize, içi kremsi ve akışkan San Sebastian Cheesecake, çikolata sosu eşliğinde servis edilir.",
          en: "Caramelized on the outside, creamy and fluid on the inside San Sebastian Cheesecake, served with chocolate sauce.",
          ru: "Карамелизированный снаружи, сливочный и жидкий внутри чизкейк Сан-Себастьян, подается с шоколадным соусом."
        }
      },
      {
        name: {
          tr: "Magnolia",
          en: "Magnolia",
          ru: "Магнолия"
        },
        price: 140,
        image: "https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg",
        description: {
          tr: "Çilekli veya muzlu puding.",
          en: "Strawberry or banana pudding.",
          ru: "Клубничный или банановый пудинг."
        },
        detailedDescription: {
          tr: "Özel krema, bisküvi kırıntıları ve taze meyvelerle (çilek veya muz) hazırlanan hafif sütlü tatlı.",
          en: "Light milky dessert prepared with special cream, biscuit crumbs and fresh fruits (strawberry or banana).",
          ru: "Легкий молочный десерт, приготовленный со специальным кремом, крошкой печенья и свежими фруктами (клубника или банан)."
        }
      },
      {
        name: {
          tr: "Brownie",
          en: "Brownie",
          ru: "Брауни"
        },
        price: 150,
        image: "https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg",
        description: {
          tr: "Yoğun çikolatalı ıslak kek.",
          en: "Intense chocolate wet cake.",
          ru: "Влажный пирог с насыщенным шоколадом."
        },
        detailedDescription: {
          tr: "Bol çikolatalı, içi nemli ve yumuşak brownie, dondurma ile servis edilebilir.",
          en: "Rich chocolate, moist and soft brownie inside, can be served with ice cream.",
          ru: "Богатый шоколадом, влажный и мягкий внутри брауни, можно подавать с мороженым."
        }
      },
      {
        name: {
          tr: "Tiramisu",
          en: "Tiramisu",
          ru: "Тирамису"
        },
        price: 155,
        image: "https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg",
        description: {
          tr: "Kahveli İtalyan tatlısı.",
          en: "Coffee Italian dessert.",
          ru: "Кофейный итальянский десерт."
        },
        detailedDescription: {
          tr: "Espresso ile ıslatılmış kedi dili bisküvileri ve mascarpone peynirli krema ile hazırlanan klasik lezzet.",
          en: "Classic flavor prepared with ladyfinger biscuits soaked in espresso and mascarpone cheese cream.",
          ru: "Классический вкус, приготовленный из печенья савоярди, пропитанного эспрессо, и крема из сыра маскарпоне."
        }
      }
    ]
  },
  {
    category: {
      tr: "Sıcak Kahveler",
      en: "Hot Coffees",
      ru: "Горячий кофе"
    },
    items: [
      {
        name: {
          tr: "Espresso",
          en: "Espresso",
          ru: "Эспрессо"
        },
        price: 105,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Yoğun kahve shot.",
          en: "Intense coffee shot.",
          ru: "Интенсивный шот кофе."
        },
        detailedDescription: {
          tr: "Yoğun aromalı espresso, sevgi ve profesyonellikle hazırlanmış saf kahve deneyimi sunar.",
          en: "Intensely flavored espresso offers a pure coffee experience prepared with love and professionalism.",
          ru: "Эспрессо с насыщенным ароматом предлагает чистый кофейный опыт, приготовленный с любовью и профессионализмом."
        }
      },
      {
        name: {
          tr: "Americano",
          en: "Americano",
          ru: "Американо"
        },
        price: 125,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Espresso ve sıcak su.",
          en: "Espresso and hot water.",
          ru: "Эспрессо и горячая вода."
        },
        detailedDescription: {
          tr: "Espresso ve sıcak suyun birleştiği hafif içimli kahve, özenle hazırlanır.",
          en: "Light drinking coffee where espresso and hot water meet, prepared with care.",
          ru: "Легкий кофе, где встречаются эспрессо и горячая вода, приготовленный с заботой."
        }
      },
      {
        name: {
          tr: "Cappuccino",
          en: "Cappuccino",
          ru: "Капучино"
        },
        price: 125,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Espresso ve süt köpüğü.",
          en: "Espresso and milk foam.",
          ru: "Эспрессо и молочная пена."
        },
        detailedDescription: {
          tr: "Süt köpüğü ve espresso dengesinin sevgiyle kurulduğu zengin kahve.",
          en: "Rich coffee where the balance of milk foam and espresso is established with love.",
          ru: "Насыщенный кофе, где баланс молочной пены и эспрессо установлен с любовью."
        }
      },
      {
        name: {
          tr: "Latte",
          en: "Latte",
          ru: "Латте"
        },
        price: 135,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Espresso ve bol süt.",
          en: "Espresso and plenty of milk.",
          ru: "Эспрессо и много молока."
        },
        detailedDescription: {
          tr: "Bol süt ve espresso ile hazırlanan yumuşak içimli latte.",
          en: "Soft drinking latte prepared with plenty of milk and espresso.",
          ru: "Мягкий латте, приготовленный с большим количеством молока и эспрессо."
        }
      },
      {
        name: {
          tr: "Mocha",
          en: "Mocha",
          ru: "Мокко"
        },
        price: 135,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Espresso, süt ve kakao.",
          en: "Espresso, milk and cocoa.",
          ru: "Эспрессо, молоко и какао."
        },
        detailedDescription: {
          tr: "Kakao ve kahvenin birleşiminden oluşan tatlı aromalı sıcak içecek.",
          en: "Sweet flavored hot drink consisting of the combination of cocoa and coffee.",
          ru: "Горячий напиток со сладким вкусом, состоящий из сочетания какао и кофе."
        }
      },
      {
        name: {
          tr: "Filtre Kahve",
          en: "Filter Coffee",
          ru: "Фильтр-кофе"
        },
        price: 125,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Demleme kahve.",
          en: "Brewed coffee.",
          ru: "Заварной кофе."
        },
        detailedDescription: {
          tr: "Demleme yöntemiyle hazırlanan hafif ve doğal kahve.",
          en: "Light and natural coffee prepared with brewing method.",
          ru: "Легкий и натуральный кофе, приготовленный методом заваривания."
        }
      },
      {
        name: {
          tr: "Flat White",
          en: "Flat White",
          ru: "Флэт Уайт"
        },
        price: 135,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "İnce süt köpüğü ve double espresso.",
          en: "Thin milk foam and double espresso.",
          ru: "Тонкая молочная пена и двойной эспрессо."
        },
        detailedDescription: {
          tr: "İpeksi süt köpüğü ve yoğun espresso tadının mükemmel dengesi.",
          en: "Perfect balance of silky milk foam and intense espresso taste.",
          ru: "Идеальный баланс шелковистой молочной пены и насыщенного вкуса эспрессо."
        }
      }
    ]
  },
  {
    category: {
      tr: "Soğuk Kahveler",
      en: "Cold Coffees",
      ru: "Холодный кофе"
    },
    items: [
      {
        name: {
          tr: "Iced Latte",
          en: "Iced Latte",
          ru: "Айс Латте"
        },
        price: 140,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Buzlu sütlü kahve.",
          en: "Iced milky coffee.",
          ru: "Холодный кофе с молоком."
        },
        detailedDescription: {
          tr: "Espresso, soğuk süt ve buzun ferahlatıcı buluşması.",
          en: "Refreshing meeting of espresso, cold milk and ice.",
          ru: "Освежающая встреча эспрессо, холодного молока и льда."
        }
      },
      {
        name: {
          tr: "Iced Americano",
          en: "Iced Americano",
          ru: "Айс Американо"
        },
        price: 130,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Buzlu sade kahve.",
          en: "Iced plain coffee.",
          ru: "Холодный черный кофе."
        },
        detailedDescription: {
          tr: "Espresso, soğuk su ve buz ile hazırlanan, kahve tadını net hissettiren soğuk içecek.",
          en: "Cold drink prepared with espresso, cold water and ice, making the coffee taste felt clearly.",
          ru: "Холодный напиток, приготовленный из эспрессо, холодной воды и льда, позволяющий четко почувствовать вкус кофе."
        }
      },
      {
        name: {
          tr: "Iced Mocha",
          en: "Iced Mocha",
          ru: "Айс Мокко"
        },
        price: 145,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Buzlu çikolatalı kahve.",
          en: "Iced chocolate coffee.",
          ru: "Холодный шоколадный кофе."
        },
        detailedDescription: {
          tr: "Soğuk süt, espresso, çikolata sosu ve buzun tatlı serinliği.",
          en: "Sweet coolness of cold milk, espresso, chocolate sauce and ice.",
          ru: "Сладкая прохлада холодного молока, эспрессо, шоколадного соуса и льда."
        }
      },
      {
        name: {
          tr: "Cold Brew",
          en: "Cold Brew",
          ru: "Колд Брю"
        },
        price: 150,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Soğuk demleme kahve.",
          en: "Cold brew coffee.",
          ru: "Кофе холодного заваривания."
        },
        detailedDescription: {
          tr: "12-18 saat boyunca soğuk suda demlenen, düşük asiditeli ve yumuşak içimli özel kahve.",
          en: "Special coffee brewed in cold water for 12-18 hours, with low acidity and soft drink.",
          ru: "Особый кофе, заваренный в холодной воде в течение 12-18 часов, с низкой кислотностью и мягким вкусом."
        }
      }
    ]
  },
  {
    category: {
      tr: "Geleneksel Kahveler",
      en: "Traditional Coffees",
      ru: "Традиционный кофе"
    },
    items: [
      {
        name: {
          tr: "Türk Kahvesi",
          en: "Turkish Coffee",
          ru: "Турецкий кофе"
        },
        price: 95,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Geleneksel lezzet.",
          en: "Traditional flavor.",
          ru: "Традиционный вкус."
        },
        detailedDescription: {
          tr: "İnce çekilmiş kahve çekirdeklerinin cezvede pişirilmesiyle hazırlanan, köpüklü ve telveli geleneksel tat.",
          en: "Traditional taste with foam and grounds, prepared by cooking finely ground coffee beans in a pot.",
          ru: "Традиционный вкус с пенкой и гущей, приготовленный путем варки мелко молотых кофейных зерен в турке."
        }
      },
      {
        name: {
          tr: "Damla Sakızlı Türk Kahvesi",
          en: "Mastic Turkish Coffee",
          ru: "Турецкий кофе с мастикой"
        },
        price: 105,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Damla sakızı aromalı.",
          en: "Mastic gum flavored.",
          ru: "Со вкусом мастики."
        },
        detailedDescription: {
          tr: "Ege'nin damla sakızı aromasıyla zenginleştirilmiş Türk kahvesi keyfi.",
          en: "Turkish coffee pleasure enriched with the mastic gum aroma of the Aegean.",
          ru: "Удовольствие от турецкого кофе, обогащенного ароматом мастики Эгейского моря."
        }
      },
      {
        name: {
          tr: "Dibek Kahvesi",
          en: "Dibek Coffee",
          ru: "Дибек кофе"
        },
        price: 105,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Yumuşak içimli karışım.",
          en: "Soft drink blend.",
          ru: "Мягкая смесь."
        },
        detailedDescription: {
          tr: "Çeşitli bitkiler ve kahvenin dövülerek karıştırılmasıyla elde edilen, sütlü ve yumuşak içimli kahve.",
          en: "Milky and soft drinking coffee obtained by pounding and mixing various plants and coffee.",
          ru: "Молочный и мягкий кофе, полученный путем измельчения и смешивания различных растений и кофе."
        }
      }
    ]
  },
  {
    category: {
      tr: "Sıcak İçecekler",
      en: "Hot Drinks",
      ru: "Горячие напитки"
    },
    items: [
      {
        name: {
          tr: "Çay",
          en: "Tea",
          ru: "Чай"
        },
        price: 35,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Taze demlenmiş siyah çay.",
          en: "Freshly brewed black tea.",
          ru: "Свежезаваренный черный чай."
        },
        detailedDescription: {
          tr: "Karadeniz çay yapraklarından taze demlenmiş, ince belli bardakta servis edilen klasik lezzet.",
          en: "Classic flavor freshly brewed from Black Sea tea leaves, served in a thin-waisted glass.",
          ru: "Классический вкус, свежезаваренный из листьев черноморского чая, подается в стакане с тонкой талией."
        }
      },
      {
        name: {
          tr: "Fincan Çay",
          en: "Cup of Tea",
          ru: "Чашка чая"
        },
        price: 50,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Büyük fincanda siyah çay.",
          en: "Black tea in a large cup.",
          ru: "Черный чай в большой чашке."
        },
        detailedDescription: {
          tr: "Çay keyfini uzun süreli yaşamak isteyenler için büyük fincanda servis.",
          en: "Served in a large cup for those who want to enjoy tea for a long time.",
          ru: "Подается в большой чашке для тех, кто хочет наслаждаться чаем долгое время."
        }
      },
      {
        name: {
          tr: "Sıcak Çikolata",
          en: "Hot Chocolate",
          ru: "Горячий шоколад"
        },
        price: 135,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Yoğun çikolatalı sütlü içecek.",
          en: "Intense chocolate milky drink.",
          ru: "Насыщенный шоколадно-молочный напиток."
        },
        detailedDescription: {
          tr: "Kaliteli kakao ve sıcak sütün buluştuğu, içi ısıtan tatlı içecek.",
          en: "Heart-warming sweet drink where quality cocoa and hot milk meet.",
          ru: "Согревающий сладкий напиток, где встречаются качественное какао и горячее молоко."
        }
      },
      {
        name: {
          tr: "Sahlep",
          en: "Sahlep",
          ru: "Салеп"
        },
        price: 135,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Tarçınlı kış lezzeti.",
          en: "Cinnamon winter flavor.",
          ru: "Зимний вкус с корицей."
        },
        detailedDescription: {
          tr: "Sütle hazırlanan, üzeri bol tarçınlı geleneksel kış içeceği.",
          en: "Traditional winter drink prepared with milk, with plenty of cinnamon on top.",
          ru: "Традиционный зимний напиток, приготовленный на молоке, с большим количеством корицы сверху."
        }
      }
    ]
  },
  {
    category: {
      tr: "Bitki Çayları",
      en: "Herbal Teas",
      ru: "Травяные чаи"
    },
    items: [
      {
        name: {
          tr: "Yeşil Çay",
          en: "Green Tea",
          ru: "Зеленый чай"
        },
        price: 95,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Antioksidan deposu.",
          en: "Antioxidant store.",
          ru: "Кладезь антиоксидантов."
        },
        detailedDescription: {
          tr: "Doğal yeşil çay yapraklarından demlenen, sağlıklı ve hafif içim.",
          en: "Healthy and light drink brewed from natural green tea leaves.",
          ru: "Здоровый и легкий напиток, заваренный из натуральных листьев зеленого чая."
        }
      },
      {
        name: {
          tr: "Ihlamur",
          en: "Linden Tea",
          ru: "Липовый чай"
        },
        price: 95,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Yumuşatıcı ve rahatlatıcı.",
          en: "Softening and relaxing.",
          ru: "Смягчающий и расслабляющий."
        },
        detailedDescription: {
          tr: "Kış aylarının vazgeçilmezi, limon eşliğinde servis edilen doğal ıhlamur.",
          en: "Indispensable for winter months, natural linden served with lemon.",
          ru: "Незаменимый в зимние месяцы, натуральный липовый чай, подаваемый с лимоном."
        }
      },
      {
        name: {
          tr: "Adaçayı",
          en: "Sage Tea",
          ru: "Шалфей"
        },
        price: 95,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Doğal bitki çayı.",
          en: "Natural herbal tea.",
          ru: "Натуральный травяной чай."
        },
        detailedDescription: {
          tr: "Ege'den toplanan adaçayı yapraklarıyla hazırlanan şifalı çay.",
          en: "Healing tea prepared with sage leaves collected from the Aegean.",
          ru: "Целебный чай, приготовленный из листьев шалфея, собранных в Эгейском регионе."
        }
      },
      {
        name: {
          tr: "Kış Çayı",
          en: "Winter Tea",
          ru: "Зимний чай"
        },
        price: 105,
        image: "https://images.pexels.com/photos/1193335/pexels-photo-1193335.jpeg",
        description: {
          tr: "Karışık bitki ve meyve çayı.",
          en: "Mixed herbal and fruit tea.",
          ru: "Смешанный травяной и фруктовый чай."
        },
        detailedDescription: {
          tr: "Çeşitli bitkiler, baharatlar ve kurutulmuş meyvelerin karışımıyla hazırlanan vitamin deposu.",
          en: "Vitamin store prepared with a mixture of various plants, spices and dried fruits.",
          ru: "Витаминная кладовая, приготовленная из смеси различных растений, специй и сухофруктов."
        }
      }
    ]
  },
  {
    category: {
      tr: "Milkshake",
      en: "Milkshake",
      ru: "Милкшейк"
    },
    items: [
      {
        name: {
          tr: "Çilekli Milkshake",
          en: "Strawberry Milkshake",
          ru: "Клубничный милкшейк"
        },
        price: 150,
        image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg",
        description: {
          tr: "Çilek, süt ve dondurma.",
          en: "Strawberry, milk and ice cream.",
          ru: "Клубника, молоко и мороженое."
        },
        detailedDescription: {
          tr: "Taze çilekler, süt ve vanilyalı dondurmanın blenderda karıştırılmasıyla hazırlanan yoğun kıvamlı içecek.",
          en: "Thick consistency drink prepared by blending fresh strawberries, milk and vanilla ice cream.",
          ru: "Напиток густой консистенции, приготовленный путем смешивания свежей клубники, молока и ванильного мороженого в блендере."
        }
      },
      {
        name: {
          tr: "Çikolatalı Milkshake",
          en: "Chocolate Milkshake",
          ru: "Шоколадный милкшейк"
        },
        price: 150,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Çikolata, süt ve dondurma.",
          en: "Chocolate, milk and ice cream.",
          ru: "Шоколад, молоко и мороженое."
        },
        detailedDescription: {
          tr: "Çikolatalı dondurma ve sütün enfes uyumu, çikolata sosu ile süslenmiş.",
          en: "Exquisite harmony of chocolate ice cream and milk, decorated with chocolate sauce.",
          ru: "Изысканная гармония шоколадного мороженого и молока, украшенная шоколадным соусом."
        }
      },
      {
        name: {
          tr: "Vanilyalı Milkshake",
          en: "Vanilla Milkshake",
          ru: "Ванильный милкшейк"
        },
        price: 150,
        image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        description: {
          tr: "Vanilya, süt ve dondurma.",
          en: "Vanilla, milk and ice cream.",
          ru: "Ваниль, молоко и мороженое."
        },
        detailedDescription: {
          tr: "Sade ve klasik lezzet sevenler için vanilyalı dondurma ile hazırlanan milkshake.",
          en: "Milkshake prepared with vanilla ice cream for those who love plain and classic flavors.",
          ru: "Милкшейк, приготовленный из ванильного мороженого для тех, кто любит простые и классические вкусы."
        }
      },
      {
        name: {
          tr: "Oreo Milkshake",
          en: "Oreo Milkshake",
          ru: "Орео милкшейк"
        },
        price: 160,
        image: "https://images.pexels.com/photos/2910874/pexels-photo-2910874.jpeg",
        description: {
          tr: "Oreo bisküvili milkshake.",
          en: "Oreo biscuit milkshake.",
          ru: "Милкшейк с печеньем Орео."
        },
        detailedDescription: {
          tr: "Oreo parçacıkları, süt ve dondurmanın efsanevi karışımı.",
          en: "Legendary mixture of Oreo particles, milk and ice cream.",
          ru: "Легендарная смесь кусочков Орео, молока и мороженого."
        }
      }
    ]
  }
];
