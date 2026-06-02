const fs = require('fs');
const path = require('path');

const locales = ['fr', 'en', 'es', 'pt', 'ja'];
const localesDir = path.join(__dirname, 'locales');

const newKeys = {
  fr: {
    Home: {
      slogan: "Made to be different",
      statsKilosDesc: "de matières revalorisées",
      statsWasteDesc: "dans notre atelier",
      howItWorksDesc: "Contribuez directement à la création d'une mode éco-responsable.",
      localeCode: "fr-FR",
      currency: "FCFA"
    },
    Account: {
      hello: "Bonjour",
      statusPending: "En cours",
      statusShipped: "Expédiée",
      statusDelivered: "Livrée",
      statusCancelled: "Annulée"
    },
    Shop: {
      upcycledBadge: "Upcyclé",
      filters: "Filtres",
      catBags: "Sacs & Cabas",
      catAccessories: "Accessoires",
      catClothing: "Vêtements",
      catDecor: "Déco & Maison",
      upcycledProducts: "Produits Upcyclés",
      wishlistOnly: "Favoris uniquement",
      reset: "Tout réinitialiser"
    },
    Checkout: {
      phonePlh: "Ex: +225 0707070707"
    },
    SubmitMaterials: {
      fabricDesc: "(Pagne, denim, coton...)",
      leatherDesc: "(Chutes de cordonnerie, vieux sacs...)",
      threadDesc: "(Fils de coton, laine inutilisée)",
      glassDesc: "(Bouteilles de vin, bocaux alimentaires)",
      badge: "Économie Circulaire",
      depotDesc: "Vous pouvez déposer directement vos matières dans notre point de collecte physique :",
      depotName: "Atelier KOUNDI",
      formTitle: "Détail de votre don",
      descLabel: "Description des matières",
      descPlh: "Couleur, état, provenance, type de textile...",
      photoLabel: "Photo des matières (Optionnel)",
      nameLabel: "Prénom et Nom *",
      namePlh: "Ex: Melissa Kouamé",
      emailLabel: "Adresse Email *",
      emailPlh: "Ex: melissa@koundi.com",
      phoneLabel: "Téléphone *",
      phonePlh: "Ex: +225 07 07 07 07 07",
      backHome: "Retour à l'accueil"
    },
    About: {
      workshopAlt: "Koundi création à l'atelier"
    },
    Product: {
      notFound: "Produit introuvable",
      backToShop: "Retourner à la boutique",
      reviewsCount: "avis",
      authorPlaceholder: "Votre Prénom",
      authorExample: "Ex: Awa",
      ratingLabel: "Note",
      stars: "étoiles",
      star: "étoile",
      commentLabel: "Votre Commentaire",
      commentPlaceholder: "Écrivez votre avis...",
      submitReview: "Soumettre",
      reviewSuccess: "Merci ! Votre avis a été enregistré."
    }
  },
  en: {
    Home: {
      slogan: "Made to be different",
      statsKilosDesc: "of upcycled materials",
      statsWasteDesc: "in our workshop",
      howItWorksDesc: "Contribute directly to the creation of eco-responsible fashion.",
      localeCode: "en-US",
      currency: "FCFA"
    },
    Account: {
      hello: "Hello",
      statusPending: "Pending",
      statusShipped: "Shipped",
      statusDelivered: "Delivered",
      statusCancelled: "Cancelled"
    },
    Shop: {
      upcycledBadge: "Upcycled",
      filters: "Filters",
      catBags: "Bags & Totes",
      catAccessories: "Accessories",
      catClothing: "Clothing",
      catDecor: "Home & Decor",
      upcycledProducts: "Upcycled Products",
      wishlistOnly: "Wishlist only",
      reset: "Reset all"
    },
    Checkout: {
      phonePlh: "Ex: +225 0707070707"
    },
    SubmitMaterials: {
      fabricDesc: "(Loincloth, denim, cotton...)",
      leatherDesc: "(Leather scraps, old bags...)",
      threadDesc: "(Cotton threads, unused wool)",
      glassDesc: "(Wine bottles, food jars)",
      badge: "Circular Economy",
      depotDesc: "You can drop off your materials directly at our physical collection point:",
      depotName: "KOUNDI Workshop",
      formTitle: "Donation details",
      descLabel: "Materials description",
      descPlh: "Color, condition, origin, textile type...",
      photoLabel: "Materials photo (Optional)",
      nameLabel: "Full Name *",
      namePlh: "Ex: Melissa Kouamé",
      emailLabel: "Email Address *",
      emailPlh: "Ex: melissa@koundi.com",
      phoneLabel: "Phone *",
      phonePlh: "Ex: +225 07 07 07 07 07",
      backHome: "Back to Home"
    },
    About: {
      workshopAlt: "Koundi workshop creation"
    },
    Product: {
      notFound: "Product not found",
      backToShop: "Back to shop",
      reviewsCount: "reviews",
      authorPlaceholder: "Your Name",
      authorExample: "Ex: Awa",
      ratingLabel: "Rating",
      stars: "stars",
      star: "star",
      commentLabel: "Your Comment",
      commentPlaceholder: "Write your review...",
      submitReview: "Submit",
      reviewSuccess: "Thank you! Your review has been saved."
    }
  },
  es: {
    Home: {
      slogan: "Made to be different",
      statsKilosDesc: "de materiales reciclados",
      statsWasteDesc: "en nuestro taller",
      howItWorksDesc: "Contribuye directamente a la creación de moda eco-responsable.",
      localeCode: "es-ES",
      currency: "FCFA"
    },
    Account: {
      hello: "Hola",
      statusPending: "Pendiente",
      statusShipped: "Enviado",
      statusDelivered: "Entregado",
      statusCancelled: "Cancelado"
    },
    Shop: {
      upcycledBadge: "Reciclado",
      filters: "Filtros",
      catBags: "Bolsos",
      catAccessories: "Accesorios",
      catClothing: "Ropa",
      catDecor: "Decoración",
      upcycledProducts: "Productos reciclados",
      wishlistOnly: "Solo favoritos",
      reset: "Restablecer"
    },
    Checkout: {
      phonePlh: "Ej: +225 0707070707"
    },
    SubmitMaterials: {
      fabricDesc: "(Paño, mezclilla, algodón...)",
      leatherDesc: "(Restos de cuero, bolsos viejos...)",
      threadDesc: "(Hilos de algodón, lana sin usar)",
      glassDesc: "(Botellas de vino, tarros de comida)",
      badge: "Economía Circular",
      depotDesc: "Puedes dejar tus materiales directamente en nuestro punto de recogida físico:",
      depotName: "Taller KOUNDI",
      formTitle: "Detalles de la donación",
      descLabel: "Descripción de los materiales",
      descPlh: "Color, estado, origen, tipo de textil...",
      photoLabel: "Foto de materiales (Opcional)",
      nameLabel: "Nombre completo *",
      namePlh: "Ej: Melissa Kouamé",
      emailLabel: "Correo electrónico *",
      emailPlh: "Ej: melissa@koundi.com",
      phoneLabel: "Teléfono *",
      phonePlh: "Ej: +225 07 07 07 07 07",
      backHome: "Volver a inicio"
    },
    About: {
      workshopAlt: "Creación en el taller Koundi"
    },
    Product: {
      notFound: "Producto no encontrado",
      backToShop: "Volver a la tienda",
      reviewsCount: "reseñas",
      authorPlaceholder: "Tu Nombre",
      authorExample: "Ej: Awa",
      ratingLabel: "Valoración",
      stars: "estrellas",
      star: "estrella",
      commentLabel: "Tu Comentario",
      commentPlaceholder: "Escribe tu reseña...",
      submitReview: "Enviar",
      reviewSuccess: "¡Gracias! Tu reseña ha sido guardada."
    }
  },
  pt: {
    Home: {
      slogan: "Made to be different",
      statsKilosDesc: "de materiais reciclados",
      statsWasteDesc: "na nossa oficina",
      howItWorksDesc: "Contribua diretamente para a criação de moda eco-responsável.",
      localeCode: "pt-PT",
      currency: "FCFA"
    },
    Account: {
      hello: "Olá",
      statusPending: "Pendente",
      statusShipped: "Enviado",
      statusDelivered: "Entregue",
      statusCancelled: "Cancelado"
    },
    Shop: {
      upcycledBadge: "Upcycled",
      filters: "Filtros",
      catBags: "Bolsas",
      catAccessories: "Acessórios",
      catClothing: "Roupas",
      catDecor: "Decoração",
      upcycledProducts: "Produtos Upcycled",
      wishlistOnly: "Apenas favoritos",
      reset: "Redefinir"
    },
    Checkout: {
      phonePlh: "Ex: +225 0707070707"
    },
    SubmitMaterials: {
      fabricDesc: "(Pano, jeans, algodão...)",
      leatherDesc: "(Restos de couro, bolsas velhas...)",
      threadDesc: "(Fios de algodão, lã não utilizada)",
      glassDesc: "(Garrafas de vinho, potes de comida)",
      badge: "Economia Circular",
      depotDesc: "Você pode deixar seus materiais diretamente no nosso ponto de coleta físico:",
      depotName: "Oficina KOUNDI",
      formTitle: "Detalhes da doação",
      descLabel: "Descrição dos materiais",
      descPlh: "Cor, condição, origem, tipo de tecido...",
      photoLabel: "Foto dos materiais (Opcional)",
      nameLabel: "Nome completo *",
      namePlh: "Ex: Melissa Kouamé",
      emailLabel: "E-mail *",
      emailPlh: "Ex: melissa@koundi.com",
      phoneLabel: "Telefone *",
      phonePlh: "Ex: +225 07 07 07 07 07",
      backHome: "Voltar ao início"
    },
    About: {
      workshopAlt: "Criação na oficina Koundi"
    },
    Product: {
      notFound: "Produto não encontrado",
      backToShop: "Voltar à loja",
      reviewsCount: "avaliações",
      authorPlaceholder: "Seu Nome",
      authorExample: "Ex: Awa",
      ratingLabel: "Avaliação",
      stars: "estrelas",
      star: "estrela",
      commentLabel: "Seu Comentário",
      commentPlaceholder: "Escreva sua avaliação...",
      submitReview: "Enviar",
      reviewSuccess: "Obrigado! Sua avaliação foi salva."
    }
  },
  ja: {
    Home: {
      slogan: "Made to be different",
      statsKilosDesc: "のアップサイクル素材",
      statsWasteDesc: "ワークショップにて",
      howItWorksDesc: "環境に配慮したファッションの創造に直接貢献します。",
      localeCode: "ja-JP",
      currency: "FCFA"
    },
    Account: {
      hello: "こんにちは",
      statusPending: "保留中",
      statusShipped: "発送済み",
      statusDelivered: "配達済み",
      statusCancelled: "キャンセル済み"
    },
    Shop: {
      upcycledBadge: "アップサイクル",
      filters: "フィルター",
      catBags: "バッグ",
      catAccessories: "アクセサリー",
      catClothing: "衣類",
      catDecor: "インテリア",
      upcycledProducts: "アップサイクル製品",
      wishlistOnly: "お気に入り",
      reset: "リセット"
    },
    Checkout: {
      phonePlh: "例: +225 0707070707"
    },
    SubmitMaterials: {
      fabricDesc: "（布、デニム、綿...）",
      leatherDesc: "（革の切れ端、古いバッグ...）",
      threadDesc: "（綿糸、未使用の毛糸）",
      glassDesc: "（ワインボトル、食品の瓶）",
      badge: "サーキュラーエコノミー",
      depotDesc: "物理的な回収場所に直接素材を持ち込むことができます：",
      depotName: "KOUNDI ワークショップ",
      formTitle: "寄付の詳細",
      descLabel: "素材の説明",
      descPlh: "色、状態、産地、生地の種類...",
      photoLabel: "素材の写真（任意）",
      nameLabel: "氏名 *",
      namePlh: "例: Melissa Kouamé",
      emailLabel: "メールアドレス *",
      emailPlh: "例: melissa@koundi.com",
      phoneLabel: "電話番号 *",
      phonePlh: "例: +225 07 07 07 07 07",
      backHome: "ホームへ戻る"
    },
    About: {
      workshopAlt: "クンディの工房での制作"
    },
    Product: {
      notFound: "商品が見つかりません",
      backToShop: "ショップへ戻る",
      reviewsCount: "レビュー",
      authorPlaceholder: "お名前",
      authorExample: "例: アワ",
      ratingLabel: "評価",
      stars: "星",
      star: "星",
      commentLabel: "コメント",
      commentPlaceholder: "レビューを書く...",
      submitReview: "送信",
      reviewSuccess: "ありがとうございます！レビューが保存されました。"
    }
  }
};

locales.forEach(locale => {
  const filePath = path.join(localesDir, `${locale}.json`);
  if (fs.existsSync(filePath)) {
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      const json = JSON.parse(data);
      
      const keysToAdd = newKeys[locale];
      
      for (const [namespace, kv] of Object.entries(keysToAdd)) {
        if (!json[namespace]) {
          json[namespace] = {};
        }
        for (const [key, value] of Object.entries(kv)) {
          json[namespace][key] = value;
        }
      }

      fs.writeFileSync(filePath, JSON.stringify(json, null, 2), 'utf8');
      console.log(`Updated ${locale}.json successfully.`);
    } catch(err) {
      console.error(`Error updating ${locale}.json:`, err);
    }
  } else {
    console.warn(`File ${filePath} not found.`);
  }
});
