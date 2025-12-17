export type Language = 'en' | 'ru';

export const translations = {
  en: {
    // Navigation
    home: 'Home',
    wardrobe: 'Wardrobe',
    generate: 'Generate',
    history: 'History',
    profile: 'Profile',
    
    // Auth
    login: 'Sign In',
    register: 'Sign Up',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot password?',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    signOut: 'Sign Out',
    
    // Wardrobe
    myWardrobe: 'My Wardrobe',
    items: 'items',
    all: 'All',
    tops: 'Tops',
    bottoms: 'Bottoms',
    addClothingItem: 'Add Clothing Item',
    takePhotoOrUpload: 'Take photo or upload',
    category: 'Category',
    top: 'Top',
    bottom: 'Bottom',
    type: 'Type',
    selectType: 'Select type',
    color: 'Color',
    selectColor: 'Select color',
    warmth: 'Warmth',
    formality: 'Formality',
    light: 'Light',
    medium: 'Medium',
    warm: 'Warm',
    casual: 'Casual',
    universal: 'Universal',
    formal: 'Formal',
    addToWardrobe: 'Add to Wardrobe',
    emptyWardrobe: 'Your wardrobe is empty',
    noItemsYet: 'No items yet',
    addClothesToStart: 'Add clothes to your wardrobe to start generating outfits',
    addFirstItem: 'Add First Item',
    
    // Clothing types
    tshirt: 'T-Shirt',
    shirt: 'Shirt',
    sweater: 'Sweater',
    hoodie: 'Hoodie',
    blouse: 'Blouse',
    jeans: 'Jeans',
    pants: 'Pants',
    shorts: 'Shorts',
    skirt: 'Skirt',
    
    // Generate
    createOutfit: 'Create Outfit',
    mood: 'Mood',
    weather: 'Weather',
    colors: 'Colors',
    business: 'Business',
    sport: 'Sport',
    evening: 'Evening',
    hot: 'Hot',
    cool: 'Cool',
    cold: 'Cold',
    
    // Color names
    black: 'Black',
    white: 'White',
    blue: 'Blue',
    red: 'Red',
    green: 'Green',
    gray: 'Gray',
    beige: 'Beige',
    pink: 'Pink',
    
    // Profile
    favoriteColors: 'Favorite Colors',
    defaultWeather: 'Default Weather',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    wardrobeItems: 'Wardrobe items',
    outfitsGenerated: 'Outfits generated',
    likedOutfits: 'Liked outfits',
    language: 'Language',
    
    // Outfit
    yourOutfit: 'Your Outfit',
    likeIt: 'Like it!',
    tryAgain: 'Try again',
    noOutfitFound: 'No outfit found',
    
    // Messages
    welcome: 'Welcome to StyleMix',
    welcomeSubtitle: 'Create stylish outfits from your wardrobe',
    itemAdded: 'Item added to wardrobe',
    outfitSaved: 'Outfit saved',
    
    // Dashboard
    welcomeBack: 'Welcome back,',
    generateNewOutfit: 'Generate New Outfit',
    quickSettings: 'Quick Settings',
    lastMood: 'Last Mood',
    recentOutfits: 'Recent Outfits',
    viewAll: 'View all',
    tipOfTheDay: 'Tip of the day',
    tipText: 'Light tops with dark bottoms create a classic, balanced look.',
    
    // History
    outfitHistory: 'Outfit History',
    saved: 'saved',
    noOutfitsYet: 'No outfits yet',
    generateAndSave: 'Generate some outfits and save your favorites',
    
    // Profile extras
    noFavoritesSet: 'No favorites set',
    
    // Errors
    error: 'Error',
    errorOccurred: 'An error occurred',
    imageTooLarge: 'Image is too large. Please use a smaller photo (max 10MB)',
    networkError: 'Network error. Please check your connection',
    serverError: 'Server error. Please try again later',
    notEnoughItems: 'Not enough items',
    addTopAndBottom: 'Please add at least one top and one bottom to your wardrobe',
    failedToAddItem: 'Failed to add item',
    failedToDeleteItem: 'Failed to delete item',
    failedToCreateOutfit: 'Failed to create outfit',
    failedToSaveOutfit: 'Failed to save outfit',
    success: 'Success',
    outfitCreated: 'Outfit created',
    addedToFavorites: 'Added to favorites',
    itemDeleted: 'Item removed from wardrobe',
  },
  ru: {
    // Navigation
    home: 'Главная',
    wardrobe: 'Гардероб',
    generate: 'Создать',
    history: 'История',
    profile: 'Профиль',
    
    // Auth
    login: 'Войти',
    register: 'Регистрация',
    email: 'Email',
    password: 'Пароль',
    confirmPassword: 'Подтвердите пароль',
    forgotPassword: 'Забыли пароль?',
    noAccount: 'Нет аккаунта?',
    hasAccount: 'Уже есть аккаунт?',
    signOut: 'Выйти',
    
    // Wardrobe
    myWardrobe: 'Мой гардероб',
    items: 'вещей',
    all: 'Все',
    tops: 'Верх',
    bottoms: 'Низ',
    addClothingItem: 'Добавить вещь',
    takePhotoOrUpload: 'Сделать фото или загрузить',
    category: 'Категория',
    top: 'Верх',
    bottom: 'Низ',
    type: 'Тип',
    selectType: 'Выберите тип',
    color: 'Цвет',
    selectColor: 'Выберите цвет',
    warmth: 'Теплота',
    formality: 'Формальность',
    light: 'Легкая',
    medium: 'Средняя',
    warm: 'Теплая',
    casual: 'Повседневный',
    universal: 'Универсальный',
    formal: 'Формальный',
    addToWardrobe: 'Добавить в гардероб',
    emptyWardrobe: 'Ваш гардероб пуст',
    noItemsYet: 'Пока нет вещей',
    addClothesToStart: 'Добавьте одежду в гардероб, чтобы начать создавать образы',
    addFirstItem: 'Добавить первую вещь',
    
    // Clothing types
    tshirt: 'Футболка',
    shirt: 'Рубашка',
    sweater: 'Свитер',
    hoodie: 'Худи',
    blouse: 'Блузка',
    jeans: 'Джинсы',
    pants: 'Брюки',
    shorts: 'Шорты',
    skirt: 'Юбка',
    
    // Generate
    createOutfit: 'Создать образ',
    mood: 'Настроение',
    weather: 'Погода',
    colors: 'Цвета',
    business: 'Деловой',
    sport: 'Спортивный',
    evening: 'Вечерний',
    hot: 'Жарко',
    cool: 'Прохладно',
    cold: 'Холодно',
    
    // Color names
    black: 'Черный',
    white: 'Белый',
    blue: 'Синий',
    red: 'Красный',
    green: 'Зеленый',
    gray: 'Серый',
    beige: 'Бежевый',
    pink: 'Розовый',
    
    // Profile
    favoriteColors: 'Любимые цвета',
    defaultWeather: 'Погода по умолчанию',
    gender: 'Пол',
    male: 'Мужской',
    female: 'Женский',
    wardrobeItems: 'Вещей в гардеробе',
    outfitsGenerated: 'Образов создано',
    likedOutfits: 'Понравившихся',
    language: 'Язык',
    
    // Outfit
    yourOutfit: 'Ваш образ',
    likeIt: 'Нравится!',
    tryAgain: 'Другой вариант',
    noOutfitFound: 'Образ не найден',
    
    // Messages
    welcome: 'Добро пожаловать в StyleMix',
    welcomeSubtitle: 'Создавайте стильные образы из вашего гардероба',
    itemAdded: 'Вещь добавлена в гардероб',
    outfitSaved: 'Образ сохранен',
    
    // Dashboard
    welcomeBack: 'С возвращением,',
    generateNewOutfit: 'Создать новый образ',
    quickSettings: 'Быстрые настройки',
    lastMood: 'Последнее настроение',
    recentOutfits: 'Недавние образы',
    viewAll: 'Смотреть все',
    tipOfTheDay: 'Совет дня',
    tipText: 'Светлый верх с темным низом создает классический сбалансированный образ.',
    
    // History
    outfitHistory: 'История образов',
    saved: 'сохранено',
    noOutfitsYet: 'Пока нет образов',
    generateAndSave: 'Создайте образы и сохраняйте понравившиеся',
    
    // Profile extras
    noFavoritesSet: 'Не выбраны',
    
    // Errors
    error: 'Ошибка',
    errorOccurred: 'Произошла ошибка',
    imageTooLarge: 'Изображение слишком большое. Используйте фото меньшего размера (макс. 10МБ)',
    networkError: 'Ошибка сети. Проверьте подключение к интернету',
    serverError: 'Ошибка сервера. Попробуйте позже',
    notEnoughItems: 'Недостаточно вещей',
    addTopAndBottom: 'Добавьте хотя бы один верх и один низ в гардероб',
    failedToAddItem: 'Не удалось добавить вещь',
    failedToDeleteItem: 'Не удалось удалить вещь',
    failedToCreateOutfit: 'Не удалось создать образ',
    failedToSaveOutfit: 'Не удалось сохранить образ',
    success: 'Успешно',
    outfitCreated: 'Образ создан',
    addedToFavorites: 'Добавлено в избранное',
    itemDeleted: 'Вещь удалена из гардероба',
  }
} as const;

export type TranslationKey = keyof typeof translations.en;
