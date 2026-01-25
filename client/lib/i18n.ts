import AsyncStorage from "@react-native-async-storage/async-storage";

export type LanguageCode = 
  | "en" | "tr" | "es" | "fr" | "de" | "it" | "pt" | "ru" | "zh" | "ja"
  | "ko" | "ar" | "hi" | "bn" | "pa" | "id" | "ms" | "th" | "vi" | "nl"
  | "pl" | "uk" | "cs" | "ro" | "hu" | "el" | "sv" | "no" | "da" | "fi"
  | "he" | "fa" | "ur" | "ta" | "te" | "mr" | "gu" | "kn" | "ml" | "si"
  | "my" | "km" | "lo" | "fil" | "sw" | "am" | "ha" | "yo" | "zu" | "af";

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
}

export const languages: Language[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe" },
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "it", name: "Italian", nativeName: "Italiano" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "ru", name: "Russian", nativeName: "Русский" },
  { code: "zh", name: "Chinese", nativeName: "中文" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "ko", name: "Korean", nativeName: "한국어" },
  { code: "ar", name: "Arabic", nativeName: "العربية" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia" },
  { code: "ms", name: "Malay", nativeName: "Bahasa Melayu" },
  { code: "th", name: "Thai", nativeName: "ไทย" },
  { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands" },
  { code: "pl", name: "Polish", nativeName: "Polski" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська" },
  { code: "cs", name: "Czech", nativeName: "Čeština" },
  { code: "ro", name: "Romanian", nativeName: "Română" },
  { code: "hu", name: "Hungarian", nativeName: "Magyar" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά" },
  { code: "sv", name: "Swedish", nativeName: "Svenska" },
  { code: "no", name: "Norwegian", nativeName: "Norsk" },
  { code: "da", name: "Danish", nativeName: "Dansk" },
  { code: "fi", name: "Finnish", nativeName: "Suomi" },
  { code: "he", name: "Hebrew", nativeName: "עברית" },
  { code: "fa", name: "Persian", nativeName: "فارسی" },
  { code: "ur", name: "Urdu", nativeName: "اردو" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
  { code: "si", name: "Sinhala", nativeName: "සිංහල" },
  { code: "my", name: "Burmese", nativeName: "မြန်မာ" },
  { code: "km", name: "Khmer", nativeName: "ភាសាខ្មែរ" },
  { code: "lo", name: "Lao", nativeName: "ລາວ" },
  { code: "fil", name: "Filipino", nativeName: "Filipino" },
  { code: "sw", name: "Swahili", nativeName: "Kiswahili" },
  { code: "am", name: "Amharic", nativeName: "አማርኛ" },
  { code: "ha", name: "Hausa", nativeName: "Hausa" },
  { code: "yo", name: "Yoruba", nativeName: "Yorùbá" },
  { code: "zu", name: "Zulu", nativeName: "isiZulu" },
  { code: "af", name: "Afrikaans", nativeName: "Afrikaans" },
];

export interface Translations {
  appName: string;
  tabs: {
    dashboard: string;
    today: string;
    progress: string;
    profile: string;
  };
  dashboard: {
    daysRemaining: string;
    daysComplete: string;
    yourChallenges: string;
    add: string;
    startYourJourney: string;
    addFirstChallenge: string;
    addChallenge: string;
  };
  today: {
    todaysTasks: string;
    completed: string;
    finishDay: string;
    greatJob: string;
    allTasksComplete: string;
    keepGoing: string;
    tasksRemaining: string;
    addWater: string;
    addPages: string;
    startTimer: string;
  };
  progress: {
    yourProgress: string;
    currentStreak: string;
    longestStreak: string;
    daysComplete: string;
    completionRate: string;
    calendarView: string;
    challengeProgress: string;
    days: string;
    weakestChallenge: string;
    weeklyTrend: string;
    mostMissed: string;
    thisWeek: string;
    improvement: string;
    decline: string;
    steady: string;
  };
  profile: {
    profile: string;
    milestones: string;
    settings: string;
    addNewChallenge: string;
    resetProgress: string;
    changeLanguage: string;
    selectLanguage: string;
    cancel: string;
    yourName: string;
  };
  challenge: {
    newChallenge: string;
    editChallenge: string;
    challengeName: string;
    description: string;
    reward: string;
    startDate: string;
    save: string;
    cancel: string;
    delete: string;
    deleteConfirm: string;
    resetConfirm: string;
    reset: string;
    namePlaceholder: string;
    descriptionPlaceholder: string;
    rewardPlaceholder: string;
  };
  common: {
    day: string;
    days: string;
    of: string;
    completed: string;
    remaining: string;
  };
  milestones: {
    firstWeek: string;
    twoWeeks: string;
    oneMonth: string;
    halfway: string;
    twoMonths: string;
    complete: string;
  };
  quotes: string[];
  defaultChallenges: {
    workout: { name: string; description: string; reward: string };
    water: { name: string; description: string; reward: string };
    reading: { name: string; description: string; reward: string };
    diet: { name: string; description: string; reward: string };
    alcohol: { name: string; description: string; reward: string };
  };
}

const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: "75 Soft",
    tabs: { dashboard: "Dashboard", today: "Today", progress: "Progress", profile: "Profile" },
    dashboard: { daysRemaining: "Days Remaining", daysComplete: "Days Complete", yourChallenges: "Your Challenges", add: "Add", startYourJourney: "Start Your Journey", addFirstChallenge: "Add your first challenge to begin your 75-day transformation", addChallenge: "Add Challenge" },
    today: { todaysTasks: "Today's Tasks", completed: "completed", finishDay: "Finish Today", greatJob: "Great Job!", allTasksComplete: "You've completed all tasks for today!", keepGoing: "Keep Going!", tasksRemaining: "tasks remaining", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Your Progress", currentStreak: "Current Streak", longestStreak: "Longest Streak", daysComplete: "Days Complete", completionRate: "Completion Rate", calendarView: "75-Day Calendar", challengeProgress: "Challenge Progress", days: "days", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profile", milestones: "Milestones", settings: "Settings", addNewChallenge: "Add New Challenge", resetProgress: "Reset Progress", changeLanguage: "Change Language", selectLanguage: "Select Language", cancel: "Cancel", yourName: "Your name" },
    challenge: { newChallenge: "New Challenge", editChallenge: "Edit Challenge", challengeName: "Challenge Name", description: "Description", reward: "Reward", startDate: "Start Date", save: "Save", cancel: "Cancel", delete: "Delete Challenge", deleteConfirm: "Are you sure you want to delete this challenge?", resetConfirm: "Are you sure you want to reset this challenge? All progress will be lost.", reset: "Reset", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Day", days: "Days", of: "of", completed: "Completed", remaining: "Remaining" },
    milestones: { firstWeek: "First Week", twoWeeks: "Two Weeks", oneMonth: "One Month", halfway: "Halfway There", twoMonths: "Two Months", complete: "Challenge Complete" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45-minute workout", description: "Complete a 45-minute workout each day", reward: "New workout gear" },
      water: { name: "Drink 3L of water", description: "Stay hydrated with at least 3 liters of water", reward: "Spa day" },
      reading: { name: "Read 10 pages", description: "Read at least 10 pages of a non-fiction book", reward: "New book" },
      diet: { name: "Follow a diet", description: "Stick to your chosen healthy eating plan", reward: "Favorite restaurant dinner" },
      alcohol: { name: "No alcohol", description: "Avoid alcoholic beverages (1 day off per week allowed)", reward: "Weekend getaway" }
    }
  },
  tr: {
    appName: "75 Soft",
    tabs: { dashboard: "Ana Sayfa", today: "Bugün", progress: "İlerleme", profile: "Profil" },
    dashboard: { daysRemaining: "Kalan Gün", daysComplete: "Tamamlanan", yourChallenges: "Görevlerin", add: "Ekle", startYourJourney: "Yolculuğuna Başla", addFirstChallenge: "75 günlük dönüşümüne başlamak için ilk görevini ekle", addChallenge: "Görev Ekle" },
    today: { todaysTasks: "Bugünün Görevleri", completed: "tamamlandı", finishDay: "Bugünü Bitir", greatJob: "Harika!", allTasksComplete: "Bugünün tüm görevlerini tamamladın!", keepGoing: "Devam Et!", tasksRemaining: "görev kaldı", addWater: "+250ml", addPages: "+1 sayfa", startTimer: "Zamanlayıcı" },
    progress: { yourProgress: "İlerlemen", currentStreak: "Mevcut Seri", longestStreak: "En Uzun Seri", daysComplete: "Tamamlanan Gün", completionRate: "Tamamlama Oranı", calendarView: "75 Günlük Takvim", challengeProgress: "Görev İlerlemesi", days: "gün", weakestChallenge: "En Zayıf Görev", weeklyTrend: "Haftalık Trend", mostMissed: "En Çok Atlanan", thisWeek: "Bu Hafta", improvement: "Gelişiyor", decline: "Düşüyor", steady: "Sabit" },
    profile: { profile: "Profil", milestones: "Başarılar", settings: "Ayarlar", addNewChallenge: "Yeni Görev Ekle", resetProgress: "İlerlemeyi Sıfırla", changeLanguage: "Dil Değiştir", selectLanguage: "Dil Seç", cancel: "İptal", yourName: "Adınız" },
    challenge: { newChallenge: "Yeni Görev", editChallenge: "Görevi Düzenle", challengeName: "Görev Adı", description: "Açıklama", reward: "Ödül", startDate: "Başlangıç Tarihi", save: "Kaydet", cancel: "İptal", delete: "Görevi Sil", deleteConfirm: "Bu görevi silmek istediğinden emin misin?", resetConfirm: "Bu görevi sıfırlamak istediğinden emin misin? Tüm ilerleme kaybolacak.", reset: "Sıfırla", namePlaceholder: "örn., 45 dakika egzersiz", descriptionPlaceholder: "Bu görev neyi içeriyor?", rewardPlaceholder: "Kendinize ne ikram edeceksiniz?" },
    common: { day: "Gün", days: "Gün", of: "/", completed: "Tamamlandı", remaining: "Kaldı" },
    milestones: { firstWeek: "İlk Hafta", twoWeeks: "İki Hafta", oneMonth: "Bir Ay", halfway: "Yarı Yol", twoMonths: "İki Ay", complete: "Görev Tamamlandı" },
    quotes: ["Her gün küçük adımlar büyük değişimlere yol açar.", "Mükemmellik değil, ilerleme.", "Düşündüğünden daha güçlüsün.", "Her gün yeni bir başlangıç.", "Kendine ve olduğun her şeye inan.", "Tek kötü antrenman yapılmayan antrenmandır.", "Tutarlılık başarının anahtarıdır.", "Gelecekteki sen sana teşekkür edecek.", "Günü gününe.", "Yapabilirsin!"],
    defaultChallenges: {
      workout: { name: "45 dakika egzersiz", description: "Her gün 45 dakikalık egzersiz yap", reward: "Yeni spor kıyafeti" },
      water: { name: "3 litre su iç", description: "Günde en az 3 litre su içerek hidrate kal", reward: "Spa günü" },
      reading: { name: "10 sayfa oku", description: "Kişisel gelişim kitabından en az 10 sayfa oku", reward: "Yeni kitap" },
      diet: { name: "Diyete uy", description: "Seçtiğin sağlıklı beslenme planına sadık kal", reward: "Favori restoranda akşam yemeği" },
      alcohol: { name: "Alkol yok", description: "Alkollü içeceklerden kaçın (haftada 1 gün izin)", reward: "Hafta sonu tatili" }
    }
  },
  es: {
    appName: "75 Soft",
    tabs: { dashboard: "Inicio", today: "Hoy", progress: "Progreso", profile: "Perfil" },
    dashboard: { daysRemaining: "Días Restantes", daysComplete: "Días Completados", yourChallenges: "Tus Desafíos", add: "Añadir", startYourJourney: "Comienza Tu Viaje", addFirstChallenge: "Añade tu primer desafío para comenzar tu transformación de 75 días", addChallenge: "Añadir Desafío" },
    today: { todaysTasks: "Tareas de Hoy", completed: "completadas", finishDay: "Completar Todo", greatJob: "¡Buen Trabajo!", allTasksComplete: "¡Has completado todas las tareas de hoy!", keepGoing: "¡Sigue Así!", tasksRemaining: "tareas restantes", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Tu Progreso", currentStreak: "Racha Actual", longestStreak: "Racha Más Larga", daysComplete: "Días Completados", completionRate: "Tasa de Completación", calendarView: "Calendario de 75 Días", challengeProgress: "Progreso del Desafío", days: "días", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Perfil", milestones: "Logros", settings: "Configuración", addNewChallenge: "Añadir Nuevo Desafío", resetProgress: "Reiniciar Progreso", changeLanguage: "Cambiar Idioma", selectLanguage: "Seleccionar Idioma", cancel: "Cancelar", yourName: "Tu nombre" },
    challenge: { newChallenge: "Nuevo Desafío", editChallenge: "Editar Desafío", challengeName: "Nombre del Desafío", description: "Descripción", reward: "Recompensa", startDate: "Fecha de Inicio", save: "Guardar", cancel: "Cancelar", delete: "Eliminar Desafío", deleteConfirm: "¿Estás seguro de que quieres eliminar este desafío?", resetConfirm: "¿Estás seguro de que quieres reiniciar este desafío? Todo el progreso se perderá.", reset: "Reiniciar", namePlaceholder: "ej., 45 minutos de ejercicio", descriptionPlaceholder: "¿Qué implica este desafío?", rewardPlaceholder: "¿Con qué te vas a premiar?" },
    common: { day: "Día", days: "Días", of: "de", completed: "Completado", remaining: "Restante" },
    milestones: { firstWeek: "Primera Semana", twoWeeks: "Dos Semanas", oneMonth: "Un Mes", halfway: "A Mitad de Camino", twoMonths: "Dos Meses", complete: "Desafío Completado" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minutos de ejercicio", description: "Completa 45 minutos de ejercicio cada día", reward: "Ropa deportiva nueva" },
      water: { name: "Beber 3L de agua", description: "Mantente hidratado con al menos 3 litros de agua", reward: "Día de spa" },
      reading: { name: "Leer 10 páginas", description: "Lee al menos 10 páginas de un libro de no ficción", reward: "Libro nuevo" },
      diet: { name: "Seguir una dieta", description: "Sigue tu plan de alimentación saludable elegido", reward: "Cena en tu restaurante favorito" },
      alcohol: { name: "Sin alcohol", description: "Evita las bebidas alcohólicas (1 día libre por semana permitido)", reward: "Escapada de fin de semana" }
    }
  },
  fr: {
    appName: "75 Soft",
    tabs: { dashboard: "Accueil", today: "Aujourd'hui", progress: "Progrès", profile: "Profil" },
    dashboard: { daysRemaining: "Jours Restants", daysComplete: "Jours Terminés", yourChallenges: "Vos Défis", add: "Ajouter", startYourJourney: "Commencez Votre Voyage", addFirstChallenge: "Ajoutez votre premier défi pour commencer votre transformation de 75 jours", addChallenge: "Ajouter un Défi" },
    today: { todaysTasks: "Tâches du Jour", completed: "terminées", finishDay: "Tout Terminer", greatJob: "Bravo!", allTasksComplete: "Vous avez terminé toutes les tâches d'aujourd'hui!", keepGoing: "Continuez!", tasksRemaining: "tâches restantes", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Votre Progrès", currentStreak: "Série Actuelle", longestStreak: "Plus Longue Série", daysComplete: "Jours Terminés", completionRate: "Taux de Réussite", calendarView: "Calendrier 75 Jours", challengeProgress: "Progrès du Défi", days: "jours", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Jalons", settings: "Paramètres", addNewChallenge: "Ajouter un Nouveau Défi", resetProgress: "Réinitialiser le Progrès", changeLanguage: "Changer de Langue", selectLanguage: "Sélectionner la Langue", cancel: "Annuler", yourName: "Votre nom" },
    challenge: { newChallenge: "Nouveau Défi", editChallenge: "Modifier le Défi", challengeName: "Nom du Défi", description: "Description", reward: "Récompense", startDate: "Date de Début", save: "Enregistrer", cancel: "Annuler", delete: "Supprimer le Défi", deleteConfirm: "Êtes-vous sûr de vouloir supprimer ce défi?", resetConfirm: "Êtes-vous sûr de vouloir réinitialiser ce défi? Tout le progrès sera perdu.", reset: "Réinitialiser", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Jour", days: "Jours", of: "sur", completed: "Terminé", remaining: "Restant" },
    milestones: { firstWeek: "Première Semaine", twoWeeks: "Deux Semaines", oneMonth: "Un Mois", halfway: "À Mi-Chemin", twoMonths: "Deux Mois", complete: "Défi Terminé" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minutes d'exercice", description: "Effectue 45 minutes d'exercice chaque jour", reward: "Nouvel équipement sportif" },
      water: { name: "Boire 3L d'eau", description: "Reste hydraté avec au moins 3 litres d'eau", reward: "Journée spa" },
      reading: { name: "Lire 10 pages", description: "Lis au moins 10 pages d'un livre de non-fiction", reward: "Nouveau livre" },
      diet: { name: "Suivre un régime", description: "Respecte ton plan alimentaire sain choisi", reward: "Dîner dans ton restaurant préféré" },
      alcohol: { name: "Pas d'alcool", description: "Évite les boissons alcoolisées (1 jour de repos par semaine autorisé)", reward: "Week-end évasion" }
    }
  },
  de: {
    appName: "75 Soft",
    tabs: { dashboard: "Übersicht", today: "Heute", progress: "Fortschritt", profile: "Profil" },
    dashboard: { daysRemaining: "Tage Übrig", daysComplete: "Tage Abgeschlossen", yourChallenges: "Deine Herausforderungen", add: "Hinzufügen", startYourJourney: "Starte Deine Reise", addFirstChallenge: "Füge deine erste Herausforderung hinzu, um deine 75-Tage-Transformation zu beginnen", addChallenge: "Herausforderung Hinzufügen" },
    today: { todaysTasks: "Heutige Aufgaben", completed: "abgeschlossen", finishDay: "Alle Abschließen", greatJob: "Gut Gemacht!", allTasksComplete: "Du hast alle heutigen Aufgaben erledigt!", keepGoing: "Weiter So!", tasksRemaining: "Aufgaben übrig", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Dein Fortschritt", currentStreak: "Aktuelle Serie", longestStreak: "Längste Serie", daysComplete: "Tage Abgeschlossen", completionRate: "Abschlussrate", calendarView: "75-Tage-Kalender", challengeProgress: "Herausforderungsfortschritt", days: "Tage", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Meilensteine", settings: "Einstellungen", addNewChallenge: "Neue Herausforderung", resetProgress: "Fortschritt Zurücksetzen", changeLanguage: "Sprache Ändern", selectLanguage: "Sprache Auswählen", cancel: "Abbrechen", yourName: "Dein Name" },
    challenge: { newChallenge: "Neue Herausforderung", editChallenge: "Herausforderung Bearbeiten", challengeName: "Name der Herausforderung", description: "Beschreibung", reward: "Belohnung", startDate: "Startdatum", save: "Speichern", cancel: "Abbrechen", delete: "Herausforderung Löschen", deleteConfirm: "Bist du sicher, dass du diese Herausforderung löschen möchtest?", resetConfirm: "Bist du sicher, dass du diese Herausforderung zurücksetzen möchtest? Aller Fortschritt geht verloren.", reset: "Zurücksetzen", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Tag", days: "Tage", of: "von", completed: "Abgeschlossen", remaining: "Übrig" },
    milestones: { firstWeek: "Erste Woche", twoWeeks: "Zwei Wochen", oneMonth: "Ein Monat", halfway: "Halbzeit", twoMonths: "Zwei Monate", complete: "Herausforderung Abgeschlossen" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 Minuten Training", description: "Absolviere jeden Tag ein 45-minütiges Training", reward: "Neue Sportausrüstung" },
      water: { name: "3L Wasser trinken", description: "Bleibe mit mindestens 3 Litern Wasser hydriert", reward: "Spa-Tag" },
      reading: { name: "10 Seiten lesen", description: "Lies mindestens 10 Seiten eines Sachbuchs", reward: "Neues Buch" },
      diet: { name: "Diät einhalten", description: "Halte dich an deinen gewählten gesunden Ernährungsplan", reward: "Abendessen im Lieblingsrestaurant" },
      alcohol: { name: "Kein Alkohol", description: "Vermeide alkoholische Getränke (1 freier Tag pro Woche erlaubt)", reward: "Wochenendausflug" }
    }
  },
  it: {
    appName: "75 Soft",
    tabs: { dashboard: "Home", today: "Oggi", progress: "Progressi", profile: "Profilo" },
    dashboard: { daysRemaining: "Giorni Rimanenti", daysComplete: "Giorni Completati", yourChallenges: "Le Tue Sfide", add: "Aggiungi", startYourJourney: "Inizia il Tuo Viaggio", addFirstChallenge: "Aggiungi la tua prima sfida per iniziare la tua trasformazione di 75 giorni", addChallenge: "Aggiungi Sfida" },
    today: { todaysTasks: "Compiti di Oggi", completed: "completati", finishDay: "Completa Tutto", greatJob: "Ottimo Lavoro!", allTasksComplete: "Hai completato tutti i compiti di oggi!", keepGoing: "Continua Così!", tasksRemaining: "compiti rimanenti", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "I Tuoi Progressi", currentStreak: "Serie Attuale", longestStreak: "Serie Più Lunga", daysComplete: "Giorni Completati", completionRate: "Tasso di Completamento", calendarView: "Calendario 75 Giorni", challengeProgress: "Progresso Sfida", days: "giorni", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profilo", milestones: "Traguardi", settings: "Impostazioni", addNewChallenge: "Aggiungi Nuova Sfida", resetProgress: "Reimposta Progressi", changeLanguage: "Cambia Lingua", selectLanguage: "Seleziona Lingua", cancel: "Annulla", yourName: "Il tuo nome" },
    challenge: { newChallenge: "Nuova Sfida", editChallenge: "Modifica Sfida", challengeName: "Nome Sfida", description: "Descrizione", reward: "Ricompensa", startDate: "Data di Inizio", save: "Salva", cancel: "Annulla", delete: "Elimina Sfida", deleteConfirm: "Sei sicuro di voler eliminare questa sfida?", resetConfirm: "Sei sicuro di voler reimpostare questa sfida? Tutti i progressi andranno persi.", reset: "Reimposta", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Giorno", days: "Giorni", of: "di", completed: "Completato", remaining: "Rimanente" },
    milestones: { firstWeek: "Prima Settimana", twoWeeks: "Due Settimane", oneMonth: "Un Mese", halfway: "A Metà Strada", twoMonths: "Due Mesi", complete: "Sfida Completata" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minuti di allenamento", description: "Completa 45 minuti di allenamento ogni giorno", reward: "Nuovo abbigliamento sportivo" },
      water: { name: "Bere 3L di acqua", description: "Resta idratato con almeno 3 litri di acqua", reward: "Giornata spa" },
      reading: { name: "Leggere 10 pagine", description: "Leggi almeno 10 pagine di un libro di saggistica", reward: "Nuovo libro" },
      diet: { name: "Seguire una dieta", description: "Attieniti al tuo piano alimentare sano scelto", reward: "Cena nel ristorante preferito" },
      alcohol: { name: "Niente alcol", description: "Evita le bevande alcoliche (1 giorno libero a settimana consentito)", reward: "Weekend fuori porta" }
    }
  },
  pt: {
    appName: "75 Soft",
    tabs: { dashboard: "Início", today: "Hoje", progress: "Progresso", profile: "Perfil" },
    dashboard: { daysRemaining: "Dias Restantes", daysComplete: "Dias Completos", yourChallenges: "Seus Desafios", add: "Adicionar", startYourJourney: "Comece Sua Jornada", addFirstChallenge: "Adicione seu primeiro desafio para começar sua transformação de 75 dias", addChallenge: "Adicionar Desafio" },
    today: { todaysTasks: "Tarefas de Hoje", completed: "concluídas", finishDay: "Concluir Tudo", greatJob: "Ótimo Trabalho!", allTasksComplete: "Você concluiu todas as tarefas de hoje!", keepGoing: "Continue Assim!", tasksRemaining: "tarefas restantes", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Seu Progresso", currentStreak: "Sequência Atual", longestStreak: "Maior Sequência", daysComplete: "Dias Completos", completionRate: "Taxa de Conclusão", calendarView: "Calendário de 75 Dias", challengeProgress: "Progresso do Desafio", days: "dias", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Perfil", milestones: "Conquistas", settings: "Configurações", addNewChallenge: "Adicionar Novo Desafio", resetProgress: "Redefinir Progresso", changeLanguage: "Mudar Idioma", selectLanguage: "Selecionar Idioma", cancel: "Cancelar", yourName: "Your name" },
    challenge: { newChallenge: "Novo Desafio", editChallenge: "Editar Desafio", challengeName: "Nome do Desafio", description: "Descrição", reward: "Recompensa", startDate: "Data de Início", save: "Salvar", cancel: "Cancelar", delete: "Excluir Desafio", deleteConfirm: "Tem certeza de que deseja excluir este desafio?", resetConfirm: "Tem certeza de que deseja redefinir este desafio? Todo o progresso será perdido.", reset: "Redefinir", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Dia", days: "Dias", of: "de", completed: "Concluído", remaining: "Restante" },
    milestones: { firstWeek: "Primeira Semana", twoWeeks: "Duas Semanas", oneMonth: "Um Mês", halfway: "Metade do Caminho", twoMonths: "Dois Meses", complete: "Desafio Concluído" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minutos de exercício", description: "Complete 45 minutos de exercício todos os dias", reward: "Nova roupa de treino" },
      water: { name: "Beber 3L de água", description: "Mantenha-se hidratado com pelo menos 3 litros de água", reward: "Dia de spa" },
      reading: { name: "Ler 10 páginas", description: "Leia pelo menos 10 páginas de um livro de não-ficção", reward: "Livro novo" },
      diet: { name: "Seguir uma dieta", description: "Siga o seu plano de alimentação saudável escolhido", reward: "Jantar no restaurante favorito" },
      alcohol: { name: "Sem álcool", description: "Evite bebidas alcoólicas (1 dia de folga por semana permitido)", reward: "Escapadinha de fim de semana" }
    }
  },
  ru: {
    appName: "75 Soft",
    tabs: { dashboard: "Главная", today: "Сегодня", progress: "Прогресс", profile: "Профиль" },
    dashboard: { daysRemaining: "Осталось Дней", daysComplete: "Дней Завершено", yourChallenges: "Ваши Испытания", add: "Добавить", startYourJourney: "Начните Свой Путь", addFirstChallenge: "Добавьте первое испытание, чтобы начать 75-дневную трансформацию", addChallenge: "Добавить Испытание" },
    today: { todaysTasks: "Задачи на Сегодня", completed: "выполнено", finishDay: "Выполнить Все", greatJob: "Отлично!", allTasksComplete: "Вы выполнили все задачи на сегодня!", keepGoing: "Продолжайте!", tasksRemaining: "задач осталось", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Ваш Прогресс", currentStreak: "Текущая Серия", longestStreak: "Лучшая Серия", daysComplete: "Дней Завершено", completionRate: "Процент Выполнения", calendarView: "Календарь 75 Дней", challengeProgress: "Прогресс Испытания", days: "дней", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Профиль", milestones: "Достижения", settings: "Настройки", addNewChallenge: "Добавить Испытание", resetProgress: "Сбросить Прогресс", changeLanguage: "Изменить Язык", selectLanguage: "Выбрать Язык", cancel: "Отмена", yourName: "Your name" },
    challenge: { newChallenge: "Новое Испытание", editChallenge: "Редактировать Испытание", challengeName: "Название Испытания", description: "Описание", reward: "Награда", startDate: "Дата Начала", save: "Сохранить", cancel: "Отмена", delete: "Удалить Испытание", deleteConfirm: "Вы уверены, что хотите удалить это испытание?", resetConfirm: "Вы уверены, что хотите сбросить это испытание? Весь прогресс будет потерян.", reset: "Сбросить", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "День", days: "Дней", of: "из", completed: "Завершено", remaining: "Осталось" },
    milestones: { firstWeek: "Первая Неделя", twoWeeks: "Две Недели", oneMonth: "Один Месяц", halfway: "Половина Пути", twoMonths: "Два Месяца", complete: "Испытание Завершено" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45-минутная тренировка", description: "Выполняйте 45-минутную тренировку каждый день", reward: "Новая спортивная одежда" },
      water: { name: "Пить 3 литра воды", description: "Поддерживайте водный баланс, выпивая минимум 3 литра воды", reward: "Спа-день" },
      reading: { name: "Читать 10 страниц", description: "Читайте минимум 10 страниц научно-популярной книги", reward: "Новая книга" },
      diet: { name: "Соблюдать диету", description: "Придерживайтесь выбранного плана здорового питания", reward: "Ужин в любимом ресторане" },
      alcohol: { name: "Без алкоголя", description: "Избегайте алкогольных напитков (1 выходной день в неделю разрешён)", reward: "Поездка на выходные" }
    }
  },
  zh: {
    appName: "75 Soft",
    tabs: { dashboard: "主页", today: "今天", progress: "进度", profile: "个人" },
    dashboard: { daysRemaining: "剩余天数", daysComplete: "完成天数", yourChallenges: "你的挑战", add: "添加", startYourJourney: "开始你的旅程", addFirstChallenge: "添加你的第一个挑战，开始75天的蜕变", addChallenge: "添加挑战" },
    today: { todaysTasks: "今日任务", completed: "已完成", finishDay: "全部完成", greatJob: "做得好！", allTasksComplete: "你已完成今天的所有任务！", keepGoing: "继续加油！", tasksRemaining: "剩余任务", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "你的进度", currentStreak: "当前连续", longestStreak: "最长连续", daysComplete: "完成天数", completionRate: "完成率", calendarView: "75天日历", challengeProgress: "挑战进度", days: "天", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "个人资料", milestones: "里程碑", settings: "设置", addNewChallenge: "添加新挑战", resetProgress: "重置进度", changeLanguage: "更改语言", selectLanguage: "选择语言", cancel: "取消", yourName: "Your name" },
    challenge: { newChallenge: "新挑战", editChallenge: "编辑挑战", challengeName: "挑战名称", description: "描述", reward: "奖励", startDate: "开始日期", save: "保存", cancel: "取消", delete: "删除挑战", deleteConfirm: "确定要删除这个挑战吗？", resetConfirm: "确定要重置这个挑战吗？所有进度都将丢失。", reset: "重置", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "天", days: "天", of: "/", completed: "已完成", remaining: "剩余" },
    milestones: { firstWeek: "第一周", twoWeeks: "两周", oneMonth: "一个月", halfway: "过半", twoMonths: "两个月", complete: "挑战完成" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45分钟锻炼", description: "每天完成45分钟的锻炼", reward: "新运动装备" },
      water: { name: "喝3升水", description: "每天至少喝3升水保持水分", reward: "水疗日" },
      reading: { name: "阅读10页", description: "每天至少阅读10页非虚构类书籍", reward: "新书" },
      diet: { name: "遵循饮食计划", description: "坚持你选择的健康饮食计划", reward: "最爱餐厅晚餐" },
      alcohol: { name: "不喝酒", description: "避免饮酒（每周允许1天休息）", reward: "周末度假" }
    }
  },
  ja: {
    appName: "75 Soft",
    tabs: { dashboard: "ホーム", today: "今日", progress: "進捗", profile: "プロフィール" },
    dashboard: { daysRemaining: "残り日数", daysComplete: "完了日数", yourChallenges: "あなたのチャレンジ", add: "追加", startYourJourney: "旅を始めよう", addFirstChallenge: "最初のチャレンジを追加して75日間の変革を始めましょう", addChallenge: "チャレンジを追加" },
    today: { todaysTasks: "今日のタスク", completed: "完了", finishDay: "すべて完了", greatJob: "よくできました！", allTasksComplete: "今日のすべてのタスクを完了しました！", keepGoing: "その調子！", tasksRemaining: "タスク残り", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "あなたの進捗", currentStreak: "現在の連続", longestStreak: "最長連続", daysComplete: "完了日数", completionRate: "達成率", calendarView: "75日カレンダー", challengeProgress: "チャレンジの進捗", days: "日", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "プロフィール", milestones: "マイルストーン", settings: "設定", addNewChallenge: "新しいチャレンジを追加", resetProgress: "進捗をリセット", changeLanguage: "言語を変更", selectLanguage: "言語を選択", cancel: "キャンセル", yourName: "Your name" },
    challenge: { newChallenge: "新しいチャレンジ", editChallenge: "チャレンジを編集", challengeName: "チャレンジ名", description: "説明", reward: "報酬", startDate: "開始日", save: "保存", cancel: "キャンセル", delete: "チャレンジを削除", deleteConfirm: "このチャレンジを削除しますか？", resetConfirm: "このチャレンジをリセットしますか？すべての進捗が失われます。", reset: "リセット", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "日", days: "日", of: "/", completed: "完了", remaining: "残り" },
    milestones: { firstWeek: "1週間", twoWeeks: "2週間", oneMonth: "1ヶ月", halfway: "折り返し", twoMonths: "2ヶ月", complete: "チャレンジ完了" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45分間のワークアウト", description: "毎日45分間のワークアウトを完了する", reward: "新しいトレーニングウェア" },
      water: { name: "3リットルの水を飲む", description: "毎日少なくとも3リットルの水で水分補給する", reward: "スパデー" },
      reading: { name: "10ページ読む", description: "毎日ノンフィクションの本を少なくとも10ページ読む", reward: "新しい本" },
      diet: { name: "食事制限を守る", description: "選んだ健康的な食事プランを続ける", reward: "お気に入りのレストランでディナー" },
      alcohol: { name: "禁酒", description: "アルコール飲料を避ける（週1日の休みは可）", reward: "週末旅行" }
    }
  },
  ko: {
    appName: "75 Soft",
    tabs: { dashboard: "홈", today: "오늘", progress: "진행", profile: "프로필" },
    dashboard: { daysRemaining: "남은 일수", daysComplete: "완료 일수", yourChallenges: "나의 챌린지", add: "추가", startYourJourney: "여정을 시작하세요", addFirstChallenge: "첫 번째 챌린지를 추가하여 75일 변화를 시작하세요", addChallenge: "챌린지 추가" },
    today: { todaysTasks: "오늘의 할 일", completed: "완료", finishDay: "모두 완료", greatJob: "잘 했어요!", allTasksComplete: "오늘의 모든 할 일을 완료했어요!", keepGoing: "계속 가요!", tasksRemaining: "할 일 남음", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "나의 진행", currentStreak: "현재 연속", longestStreak: "최장 연속", daysComplete: "완료 일수", completionRate: "완료율", calendarView: "75일 달력", challengeProgress: "챌린지 진행", days: "일", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "프로필", milestones: "이정표", settings: "설정", addNewChallenge: "새 챌린지 추가", resetProgress: "진행 초기화", changeLanguage: "언어 변경", selectLanguage: "언어 선택", cancel: "취소", yourName: "Your name" },
    challenge: { newChallenge: "새 챌린지", editChallenge: "챌린지 편집", challengeName: "챌린지 이름", description: "설명", reward: "보상", startDate: "시작일", save: "저장", cancel: "취소", delete: "챌린지 삭제", deleteConfirm: "이 챌린지를 삭제하시겠어요?", resetConfirm: "이 챌린지를 초기화하시겠어요? 모든 진행이 사라집니다.", reset: "초기화", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "일", days: "일", of: "/", completed: "완료", remaining: "남음" },
    milestones: { firstWeek: "첫 주", twoWeeks: "2주", oneMonth: "1개월", halfway: "절반", twoMonths: "2개월", complete: "챌린지 완료" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45분 운동", description: "매일 45분 운동을 완료하세요", reward: "새 운동복" },
      water: { name: "물 3리터 마시기", description: "하루 최소 3리터의 물로 수분을 유지하세요", reward: "스파 데이" },
      reading: { name: "10페이지 읽기", description: "매일 비소설 책을 최소 10페이지 읽으세요", reward: "새 책" },
      diet: { name: "식단 지키기", description: "선택한 건강한 식단을 유지하세요", reward: "좋아하는 레스토랑에서 저녁 식사" },
      alcohol: { name: "금주", description: "술을 피하세요 (주 1일 휴식 허용)", reward: "주말 여행" }
    }
  },
  ar: {
    appName: "75 Soft",
    tabs: { dashboard: "الرئيسية", today: "اليوم", progress: "التقدم", profile: "الملف" },
    dashboard: { daysRemaining: "الأيام المتبقية", daysComplete: "الأيام المكتملة", yourChallenges: "تحدياتك", add: "إضافة", startYourJourney: "ابدأ رحلتك", addFirstChallenge: "أضف تحديك الأول لبدء تحولك لـ 75 يوم", addChallenge: "إضافة تحدي" },
    today: { todaysTasks: "مهام اليوم", completed: "مكتملة", finishDay: "إكمال الكل", greatJob: "أحسنت!", allTasksComplete: "لقد أكملت جميع مهام اليوم!", keepGoing: "استمر!", tasksRemaining: "مهام متبقية", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "تقدمك", currentStreak: "السلسلة الحالية", longestStreak: "أطول سلسلة", daysComplete: "الأيام المكتملة", completionRate: "معدل الإكمال", calendarView: "تقويم 75 يوم", challengeProgress: "تقدم التحدي", days: "أيام", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "الملف الشخصي", milestones: "الإنجازات", settings: "الإعدادات", addNewChallenge: "إضافة تحدي جديد", resetProgress: "إعادة تعيين التقدم", changeLanguage: "تغيير اللغة", selectLanguage: "اختر اللغة", cancel: "إلغاء", yourName: "Your name" },
    challenge: { newChallenge: "تحدي جديد", editChallenge: "تعديل التحدي", challengeName: "اسم التحدي", description: "الوصف", reward: "المكافأة", startDate: "تاريخ البدء", save: "حفظ", cancel: "إلغاء", delete: "حذف التحدي", deleteConfirm: "هل أنت متأكد من حذف هذا التحدي؟", resetConfirm: "هل أنت متأكد من إعادة تعيين هذا التحدي؟ سيتم فقدان كل التقدم.", reset: "إعادة تعيين", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "يوم", days: "أيام", of: "من", completed: "مكتمل", remaining: "متبقي" },
    milestones: { firstWeek: "الأسبوع الأول", twoWeeks: "أسبوعان", oneMonth: "شهر واحد", halfway: "نصف الطريق", twoMonths: "شهران", complete: "التحدي مكتمل" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "تمرين 45 دقيقة", description: "أكمل تمريناً لمدة 45 دقيقة كل يوم", reward: "ملابس رياضية جديدة" },
      water: { name: "شرب 3 لتر ماء", description: "حافظ على ترطيبك بشرب 3 لترات ماء على الأقل", reward: "يوم سبا" },
      reading: { name: "قراءة 10 صفحات", description: "اقرأ 10 صفحات على الأقل من كتاب غير خيالي", reward: "كتاب جديد" },
      diet: { name: "اتباع نظام غذائي", description: "التزم بخطة الأكل الصحي التي اخترتها", reward: "عشاء في مطعمك المفضل" },
      alcohol: { name: "بدون كحول", description: "تجنب المشروبات الكحولية (يوم إجازة واحد أسبوعياً مسموح)", reward: "رحلة نهاية الأسبوع" }
    }
  },
  hi: {
    appName: "75 Soft",
    tabs: { dashboard: "होम", today: "आज", progress: "प्रगति", profile: "प्रोफाइल" },
    dashboard: { daysRemaining: "शेष दिन", daysComplete: "पूर्ण दिन", yourChallenges: "आपकी चुनौतियाँ", add: "जोड़ें", startYourJourney: "अपनी यात्रा शुरू करें", addFirstChallenge: "अपनी 75 दिन की यात्रा शुरू करने के लिए पहली चुनौती जोड़ें", addChallenge: "चुनौती जोड़ें" },
    today: { todaysTasks: "आज के कार्य", completed: "पूर्ण", finishDay: "सब पूर्ण करें", greatJob: "शाबाश!", allTasksComplete: "आपने आज के सभी कार्य पूरे कर लिए!", keepGoing: "जारी रखें!", tasksRemaining: "कार्य शेष", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "आपकी प्रगति", currentStreak: "वर्तमान श्रृंखला", longestStreak: "सबसे लंबी श्रृंखला", daysComplete: "पूर्ण दिन", completionRate: "पूर्णता दर", calendarView: "75 दिन कैलेंडर", challengeProgress: "चुनौती प्रगति", days: "दिन", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "प्रोफाइल", milestones: "उपलब्धियाँ", settings: "सेटिंग्स", addNewChallenge: "नई चुनौती जोड़ें", resetProgress: "प्रगति रीसेट करें", changeLanguage: "भाषा बदलें", selectLanguage: "भाषा चुनें", cancel: "रद्द करें", yourName: "Your name" },
    challenge: { newChallenge: "नई चुनौती", editChallenge: "चुनौती संपादित करें", challengeName: "चुनौती का नाम", description: "विवरण", reward: "पुरस्कार", startDate: "प्रारंभ तिथि", save: "सहेजें", cancel: "रद्द करें", delete: "चुनौती हटाएं", deleteConfirm: "क्या आप इस चुनौती को हटाना चाहते हैं?", resetConfirm: "क्या आप इस चुनौती को रीसेट करना चाहते हैं? सारी प्रगति खो जाएगी।", reset: "रीसेट", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "दिन", days: "दिन", of: "/", completed: "पूर्ण", remaining: "शेष" },
    milestones: { firstWeek: "पहला सप्ताह", twoWeeks: "दो सप्ताह", oneMonth: "एक महीना", halfway: "आधा रास्ता", twoMonths: "दो महीने", complete: "चुनौती पूर्ण" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 मिनट व्यायाम", description: "हर दिन 45 मिनट का व्यायाम पूरा करें", reward: "नए व्यायाम कपड़े" },
      water: { name: "3 लीटर पानी पिएं", description: "कम से कम 3 लीटर पानी पीकर हाइड्रेटेड रहें", reward: "स्पा दिन" },
      reading: { name: "10 पन्ने पढ़ें", description: "गैर-काल्पनिक किताब के कम से कम 10 पन्ने पढ़ें", reward: "नई किताब" },
      diet: { name: "डाइट का पालन करें", description: "अपनी चुनी हुई स्वस्थ खाने की योजना पर टिके रहें", reward: "पसंदीदा रेस्तरां में डिनर" },
      alcohol: { name: "शराब नहीं", description: "शराब से बचें (सप्ताह में 1 दिन छूट है)", reward: "वीकेंड ट्रिप" }
    }
  },
  bn: {
    appName: "75 Soft",
    tabs: { dashboard: "হোম", today: "আজ", progress: "অগ্রগতি", profile: "প্রোফাইল" },
    dashboard: { daysRemaining: "বাকি দিন", daysComplete: "সম্পন্ন দিন", yourChallenges: "আপনার চ্যালেঞ্জ", add: "যোগ করুন", startYourJourney: "আপনার যাত্রা শুরু করুন", addFirstChallenge: "75 দিনের রূপান্তর শুরু করতে প্রথম চ্যালেঞ্জ যোগ করুন", addChallenge: "চ্যালেঞ্জ যোগ করুন" },
    today: { todaysTasks: "আজকের কাজ", completed: "সম্পন্ন", finishDay: "সব সম্পন্ন করুন", greatJob: "চমৎকার!", allTasksComplete: "আপনি আজকের সব কাজ সম্পন্ন করেছেন!", keepGoing: "চালিয়ে যান!", tasksRemaining: "কাজ বাকি", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "আপনার অগ্রগতি", currentStreak: "বর্তমান ধারা", longestStreak: "দীর্ঘতম ধারা", daysComplete: "সম্পন্ন দিন", completionRate: "সম্পন্নতার হার", calendarView: "75 দিনের ক্যালেন্ডার", challengeProgress: "চ্যালেঞ্জ অগ্রগতি", days: "দিন", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "প্রোফাইল", milestones: "মাইলফলক", settings: "সেটিংস", addNewChallenge: "নতুন চ্যালেঞ্জ যোগ করুন", resetProgress: "অগ্রগতি রিসেট করুন", changeLanguage: "ভাষা পরিবর্তন করুন", selectLanguage: "ভাষা নির্বাচন করুন", cancel: "বাতিল", yourName: "Your name" },
    challenge: { newChallenge: "নতুন চ্যালেঞ্জ", editChallenge: "চ্যালেঞ্জ সম্পাদনা করুন", challengeName: "চ্যালেঞ্জের নাম", description: "বিবরণ", reward: "পুরস্কার", startDate: "শুরুর তারিখ", save: "সংরক্ষণ করুন", cancel: "বাতিল", delete: "চ্যালেঞ্জ মুছুন", deleteConfirm: "আপনি কি এই চ্যালেঞ্জ মুছতে চান?", resetConfirm: "আপনি কি এই চ্যালেঞ্জ রিসেট করতে চান? সব অগ্রগতি হারিয়ে যাবে।", reset: "রিসেট", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "দিন", days: "দিন", of: "/", completed: "সম্পন্ন", remaining: "বাকি" },
    milestones: { firstWeek: "প্রথম সপ্তাহ", twoWeeks: "দুই সপ্তাহ", oneMonth: "এক মাস", halfway: "অর্ধেক পথ", twoMonths: "দুই মাস", complete: "চ্যালেঞ্জ সম্পন্ন" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "৪৫ মিনিট ব্যায়াম", description: "প্রতিদিন ৪৫ মিনিট ব্যায়াম সম্পন্ন করুন", reward: "নতুন ব্যায়ামের পোশাক" },
      water: { name: "৩ লিটার পানি পান", description: "কমপক্ষে ৩ লিটার পানি পান করে হাইড্রেটেড থাকুন", reward: "স্পা দিন" },
      reading: { name: "১০ পৃষ্ঠা পড়ুন", description: "একটি নন-ফিকশন বইয়ের কমপক্ষে ১০ পৃষ্ঠা পড়ুন", reward: "নতুন বই" },
      diet: { name: "ডায়েট মেনে চলুন", description: "আপনার নির্বাচিত স্বাস্থ্যকর খাদ্য পরিকল্পনা অনুসরণ করুন", reward: "প্রিয় রেস্তোরাঁয় ডিনার" },
      alcohol: { name: "মদ্যপান নয়", description: "মদ্যপান এড়িয়ে চলুন (সপ্তাহে ১ দিন ছুটি অনুমোদিত)", reward: "সাপ্তাহিক ছুটির ভ্রমণ" }
    }
  },
  pa: {
    appName: "75 Soft",
    tabs: { dashboard: "ਹੋਮ", today: "ਅੱਜ", progress: "ਪ੍ਰਗਤੀ", profile: "ਪ੍ਰੋਫਾਈਲ" },
    dashboard: { daysRemaining: "ਬਾਕੀ ਦਿਨ", daysComplete: "ਪੂਰੇ ਦਿਨ", yourChallenges: "ਤੁਹਾਡੀਆਂ ਚੁਣੌਤੀਆਂ", add: "ਸ਼ਾਮਲ ਕਰੋ", startYourJourney: "ਆਪਣੀ ਯਾਤਰਾ ਸ਼ੁਰੂ ਕਰੋ", addFirstChallenge: "75 ਦਿਨਾਂ ਦੀ ਤਬਦੀਲੀ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਪਹਿਲੀ ਚੁਣੌਤੀ ਸ਼ਾਮਲ ਕਰੋ", addChallenge: "ਚੁਣੌਤੀ ਸ਼ਾਮਲ ਕਰੋ" },
    today: { todaysTasks: "ਅੱਜ ਦੇ ਕੰਮ", completed: "ਪੂਰੇ", finishDay: "ਸਭ ਪੂਰੇ ਕਰੋ", greatJob: "ਸ਼ਾਬਾਸ਼!", allTasksComplete: "ਤੁਸੀਂ ਅੱਜ ਦੇ ਸਾਰੇ ਕੰਮ ਪੂਰੇ ਕਰ ਲਏ!", keepGoing: "ਜਾਰੀ ਰੱਖੋ!", tasksRemaining: "ਕੰਮ ਬਾਕੀ", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "ਤੁਹਾਡੀ ਪ੍ਰਗਤੀ", currentStreak: "ਮੌਜੂਦਾ ਲੜੀ", longestStreak: "ਸਭ ਤੋਂ ਲੰਬੀ ਲੜੀ", daysComplete: "ਪੂਰੇ ਦਿਨ", completionRate: "ਪੂਰਨਤਾ ਦਰ", calendarView: "75 ਦਿਨ ਕੈਲੰਡਰ", challengeProgress: "ਚੁਣੌਤੀ ਪ੍ਰਗਤੀ", days: "ਦਿਨ", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "ਪ੍ਰੋਫਾਈਲ", milestones: "ਮੀਲਪੱਥਰ", settings: "ਸੈਟਿੰਗਜ਼", addNewChallenge: "ਨਵੀਂ ਚੁਣੌਤੀ ਸ਼ਾਮਲ ਕਰੋ", resetProgress: "ਪ੍ਰਗਤੀ ਰੀਸੈੱਟ ਕਰੋ", changeLanguage: "ਭਾਸ਼ਾ ਬਦਲੋ", selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ", cancel: "ਰੱਦ ਕਰੋ", yourName: "Your name" },
    challenge: { newChallenge: "ਨਵੀਂ ਚੁਣੌਤੀ", editChallenge: "ਚੁਣੌਤੀ ਸੰਪਾਦਿਤ ਕਰੋ", challengeName: "ਚੁਣੌਤੀ ਦਾ ਨਾਮ", description: "ਵੇਰਵਾ", reward: "ਇਨਾਮ", startDate: "ਸ਼ੁਰੂ ਮਿਤੀ", save: "ਸੁਰੱਖਿਅਤ ਕਰੋ", cancel: "ਰੱਦ ਕਰੋ", delete: "ਚੁਣੌਤੀ ਮਿਟਾਓ", deleteConfirm: "ਕੀ ਤੁਸੀਂ ਇਹ ਚੁਣੌਤੀ ਮਿਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?", resetConfirm: "ਕੀ ਤੁਸੀਂ ਇਹ ਚੁਣੌਤੀ ਰੀਸੈੱਟ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ? ਸਾਰੀ ਪ੍ਰਗਤੀ ਖਤਮ ਹੋ ਜਾਵੇਗੀ।", reset: "ਰੀਸੈੱਟ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "ਦਿਨ", days: "ਦਿਨ", of: "/", completed: "ਪੂਰਾ", remaining: "ਬਾਕੀ" },
    milestones: { firstWeek: "ਪਹਿਲਾ ਹਫ਼ਤਾ", twoWeeks: "ਦੋ ਹਫ਼ਤੇ", oneMonth: "ਇੱਕ ਮਹੀਨਾ", halfway: "ਅੱਧਾ ਰਸਤਾ", twoMonths: "ਦੋ ਮਹੀਨੇ", complete: "ਚੁਣੌਤੀ ਪੂਰੀ" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 ਮਿੰਟ ਕਸਰਤ", description: "ਹਰ ਰੋਜ਼ 45 ਮਿੰਟ ਕਸਰਤ ਪੂਰੀ ਕਰੋ", reward: "ਨਵੇਂ ਕਸਰਤ ਕੱਪੜੇ" },
      water: { name: "3 ਲੀਟਰ ਪਾਣੀ ਪੀਓ", description: "ਘੱਟੋ-ਘੱਟ 3 ਲੀਟਰ ਪਾਣੀ ਪੀ ਕੇ ਹਾਈਡ੍ਰੇਟਿਡ ਰਹੋ", reward: "ਸਪਾ ਦਿਨ" },
      reading: { name: "10 ਪੰਨੇ ਪੜ੍ਹੋ", description: "ਗੈਰ-ਕਲਪਿਤ ਕਿਤਾਬ ਦੇ ਘੱਟੋ-ਘੱਟ 10 ਪੰਨੇ ਪੜ੍ਹੋ", reward: "ਨਵੀਂ ਕਿਤਾਬ" },
      diet: { name: "ਖੁਰਾਕ ਦੀ ਪਾਲਣਾ ਕਰੋ", description: "ਆਪਣੀ ਚੁਣੀ ਹੋਈ ਸਿਹਤਮੰਦ ਖੁਰਾਕ ਯੋਜਨਾ 'ਤੇ ਕਾਇਮ ਰਹੋ", reward: "ਮਨਪਸੰਦ ਰੈਸਟੋਰੈਂਟ ਵਿੱਚ ਡਿਨਰ" },
      alcohol: { name: "ਸ਼ਰਾਬ ਨਹੀਂ", description: "ਸ਼ਰਾਬ ਤੋਂ ਬਚੋ (ਹਫ਼ਤੇ ਵਿੱਚ 1 ਦਿਨ ਛੁੱਟੀ ਮਿਲੀ ਹੈ)", reward: "ਹਫ਼ਤੇ ਦੇ ਅੰਤ ਦੀ ਯਾਤਰਾ" }
    }
  },
  id: {
    appName: "75 Soft",
    tabs: { dashboard: "Beranda", today: "Hari Ini", progress: "Kemajuan", profile: "Profil" },
    dashboard: { daysRemaining: "Hari Tersisa", daysComplete: "Hari Selesai", yourChallenges: "Tantangan Anda", add: "Tambah", startYourJourney: "Mulai Perjalanan Anda", addFirstChallenge: "Tambahkan tantangan pertama untuk memulai transformasi 75 hari", addChallenge: "Tambah Tantangan" },
    today: { todaysTasks: "Tugas Hari Ini", completed: "selesai", finishDay: "Selesaikan Semua", greatJob: "Kerja Bagus!", allTasksComplete: "Anda telah menyelesaikan semua tugas hari ini!", keepGoing: "Terus Maju!", tasksRemaining: "tugas tersisa", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Kemajuan Anda", currentStreak: "Rentetan Saat Ini", longestStreak: "Rentetan Terpanjang", daysComplete: "Hari Selesai", completionRate: "Tingkat Penyelesaian", calendarView: "Kalender 75 Hari", challengeProgress: "Kemajuan Tantangan", days: "hari", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Pencapaian", settings: "Pengaturan", addNewChallenge: "Tambah Tantangan Baru", resetProgress: "Atur Ulang Kemajuan", changeLanguage: "Ubah Bahasa", selectLanguage: "Pilih Bahasa", cancel: "Batal", yourName: "Your name" },
    challenge: { newChallenge: "Tantangan Baru", editChallenge: "Edit Tantangan", challengeName: "Nama Tantangan", description: "Deskripsi", reward: "Hadiah", startDate: "Tanggal Mulai", save: "Simpan", cancel: "Batal", delete: "Hapus Tantangan", deleteConfirm: "Yakin ingin menghapus tantangan ini?", resetConfirm: "Yakin ingin mengatur ulang tantangan ini? Semua kemajuan akan hilang.", reset: "Atur Ulang", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Hari", days: "Hari", of: "dari", completed: "Selesai", remaining: "Tersisa" },
    milestones: { firstWeek: "Minggu Pertama", twoWeeks: "Dua Minggu", oneMonth: "Satu Bulan", halfway: "Setengah Jalan", twoMonths: "Dua Bulan", complete: "Tantangan Selesai" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Olahraga 45 menit", description: "Selesaikan olahraga 45 menit setiap hari", reward: "Pakaian olahraga baru" },
      water: { name: "Minum 3L air", description: "Tetap terhidrasi dengan minum minimal 3 liter air", reward: "Hari spa" },
      reading: { name: "Baca 10 halaman", description: "Baca minimal 10 halaman buku non-fiksi", reward: "Buku baru" },
      diet: { name: "Ikuti diet", description: "Patuhi rencana makan sehat yang kamu pilih", reward: "Makan malam di restoran favorit" },
      alcohol: { name: "Tanpa alkohol", description: "Hindari minuman beralkohol (1 hari libur per minggu diperbolehkan)", reward: "Liburan akhir pekan" }
    }
  },
  ms: {
    appName: "75 Soft",
    tabs: { dashboard: "Utama", today: "Hari Ini", progress: "Kemajuan", profile: "Profil" },
    dashboard: { daysRemaining: "Hari Berbaki", daysComplete: "Hari Selesai", yourChallenges: "Cabaran Anda", add: "Tambah", startYourJourney: "Mulakan Perjalanan Anda", addFirstChallenge: "Tambah cabaran pertama untuk memulakan transformasi 75 hari", addChallenge: "Tambah Cabaran" },
    today: { todaysTasks: "Tugasan Hari Ini", completed: "selesai", finishDay: "Selesaikan Semua", greatJob: "Bagus!", allTasksComplete: "Anda telah menyelesaikan semua tugasan hari ini!", keepGoing: "Teruskan!", tasksRemaining: "tugasan berbaki", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Kemajuan Anda", currentStreak: "Rentetan Semasa", longestStreak: "Rentetan Terpanjang", daysComplete: "Hari Selesai", completionRate: "Kadar Penyelesaian", calendarView: "Kalendar 75 Hari", challengeProgress: "Kemajuan Cabaran", days: "hari", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Pencapaian", settings: "Tetapan", addNewChallenge: "Tambah Cabaran Baru", resetProgress: "Set Semula Kemajuan", changeLanguage: "Tukar Bahasa", selectLanguage: "Pilih Bahasa", cancel: "Batal", yourName: "Your name" },
    challenge: { newChallenge: "Cabaran Baru", editChallenge: "Edit Cabaran", challengeName: "Nama Cabaran", description: "Penerangan", reward: "Hadiah", startDate: "Tarikh Mula", save: "Simpan", cancel: "Batal", delete: "Padam Cabaran", deleteConfirm: "Pasti mahu memadam cabaran ini?", resetConfirm: "Pasti mahu set semula cabaran ini? Semua kemajuan akan hilang.", reset: "Set Semula", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Hari", days: "Hari", of: "daripada", completed: "Selesai", remaining: "Berbaki" },
    milestones: { firstWeek: "Minggu Pertama", twoWeeks: "Dua Minggu", oneMonth: "Satu Bulan", halfway: "Separuh Jalan", twoMonths: "Dua Bulan", complete: "Cabaran Selesai" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Senaman 45 minit", description: "Lengkapkan senaman 45 minit setiap hari", reward: "Pakaian sukan baharu" },
      water: { name: "Minum 3L air", description: "Kekal terhidrat dengan minum sekurang-kurangnya 3 liter air", reward: "Hari spa" },
      reading: { name: "Baca 10 muka surat", description: "Baca sekurang-kurangnya 10 muka surat buku bukan fiksyen", reward: "Buku baharu" },
      diet: { name: "Ikut diet", description: "Patuhi rancangan pemakanan sihat pilihan anda", reward: "Makan malam di restoran kegemaran" },
      alcohol: { name: "Tiada alkohol", description: "Elak minuman beralkohol (1 hari cuti seminggu dibenarkan)", reward: "Percutian hujung minggu" }
    }
  },
  th: {
    appName: "75 Soft",
    tabs: { dashboard: "หน้าหลัก", today: "วันนี้", progress: "ความคืบหน้า", profile: "โปรไฟล์" },
    dashboard: { daysRemaining: "วันที่เหลือ", daysComplete: "วันที่สำเร็จ", yourChallenges: "ความท้าทายของคุณ", add: "เพิ่ม", startYourJourney: "เริ่มต้นการเดินทาง", addFirstChallenge: "เพิ่มความท้าทายแรกเพื่อเริ่มการเปลี่ยนแปลง 75 วัน", addChallenge: "เพิ่มความท้าทาย" },
    today: { todaysTasks: "งานวันนี้", completed: "สำเร็จ", finishDay: "ทำให้เสร็จทั้งหมด", greatJob: "เยี่ยมมาก!", allTasksComplete: "คุณทำงานวันนี้เสร็จหมดแล้ว!", keepGoing: "ไปต่อ!", tasksRemaining: "งานที่เหลือ", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "ความคืบหน้าของคุณ", currentStreak: "สตรีคปัจจุบัน", longestStreak: "สตรีคที่ยาวที่สุด", daysComplete: "วันที่สำเร็จ", completionRate: "อัตราความสำเร็จ", calendarView: "ปฏิทิน 75 วัน", challengeProgress: "ความคืบหน้าความท้าทาย", days: "วัน", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "โปรไฟล์", milestones: "เป้าหมาย", settings: "การตั้งค่า", addNewChallenge: "เพิ่มความท้าทายใหม่", resetProgress: "รีเซ็ตความคืบหน้า", changeLanguage: "เปลี่ยนภาษา", selectLanguage: "เลือกภาษา", cancel: "ยกเลิก", yourName: "Your name" },
    challenge: { newChallenge: "ความท้าทายใหม่", editChallenge: "แก้ไขความท้าทาย", challengeName: "ชื่อความท้าทาย", description: "รายละเอียด", reward: "รางวัล", startDate: "วันเริ่มต้น", save: "บันทึก", cancel: "ยกเลิก", delete: "ลบความท้าทาย", deleteConfirm: "แน่ใจหรือไม่ว่าต้องการลบความท้าทายนี้?", resetConfirm: "แน่ใจหรือไม่ว่าต้องการรีเซ็ตความท้าทายนี้? ความคืบหน้าทั้งหมดจะหายไป", reset: "รีเซ็ต", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "วัน", days: "วัน", of: "จาก", completed: "สำเร็จ", remaining: "เหลือ" },
    milestones: { firstWeek: "สัปดาห์แรก", twoWeeks: "สองสัปดาห์", oneMonth: "หนึ่งเดือน", halfway: "ครึ่งทาง", twoMonths: "สองเดือน", complete: "ความท้าทายสำเร็จ" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "ออกกำลังกาย 45 นาที", description: "ออกกำลังกาย 45 นาทีทุกวัน", reward: "ชุดออกกำลังกายใหม่" },
      water: { name: "ดื่มน้ำ 3 ลิตร", description: "ดื่มน้ำอย่างน้อย 3 ลิตรเพื่อความชุ่มชื้น", reward: "วันสปา" },
      reading: { name: "อ่าน 10 หน้า", description: "อ่านหนังสือสารคดีอย่างน้อย 10 หน้า", reward: "หนังสือเล่มใหม่" },
      diet: { name: "ทำตามอาหาร", description: "ยึดมั่นในแผนการกินอาหารที่ดีต่อสุขภาพที่คุณเลือก", reward: "มื้อเย็นที่ร้านอาหารโปรด" },
      alcohol: { name: "งดแอลกอฮอล์", description: "หลีกเลี่ยงเครื่องดื่มแอลกอฮอล์ (หยุดได้ 1 วันต่อสัปดาห์)", reward: "ทริปสุดสัปดาห์" }
    }
  },
  vi: {
    appName: "75 Soft",
    tabs: { dashboard: "Trang chủ", today: "Hôm nay", progress: "Tiến độ", profile: "Hồ sơ" },
    dashboard: { daysRemaining: "Ngày còn lại", daysComplete: "Ngày hoàn thành", yourChallenges: "Thử thách của bạn", add: "Thêm", startYourJourney: "Bắt đầu hành trình", addFirstChallenge: "Thêm thử thách đầu tiên để bắt đầu 75 ngày thay đổi", addChallenge: "Thêm thử thách" },
    today: { todaysTasks: "Nhiệm vụ hôm nay", completed: "hoàn thành", finishDay: "Hoàn thành tất cả", greatJob: "Tuyệt vời!", allTasksComplete: "Bạn đã hoàn thành tất cả nhiệm vụ hôm nay!", keepGoing: "Tiếp tục!", tasksRemaining: "nhiệm vụ còn lại", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Tiến độ của bạn", currentStreak: "Chuỗi hiện tại", longestStreak: "Chuỗi dài nhất", daysComplete: "Ngày hoàn thành", completionRate: "Tỷ lệ hoàn thành", calendarView: "Lịch 75 ngày", challengeProgress: "Tiến độ thử thách", days: "ngày", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Hồ sơ", milestones: "Cột mốc", settings: "Cài đặt", addNewChallenge: "Thêm thử thách mới", resetProgress: "Đặt lại tiến độ", changeLanguage: "Đổi ngôn ngữ", selectLanguage: "Chọn ngôn ngữ", cancel: "Hủy", yourName: "Your name" },
    challenge: { newChallenge: "Thử thách mới", editChallenge: "Sửa thử thách", challengeName: "Tên thử thách", description: "Mô tả", reward: "Phần thưởng", startDate: "Ngày bắt đầu", save: "Lưu", cancel: "Hủy", delete: "Xóa thử thách", deleteConfirm: "Bạn có chắc muốn xóa thử thách này?", resetConfirm: "Bạn có chắc muốn đặt lại thử thách này? Tất cả tiến độ sẽ mất.", reset: "Đặt lại", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Ngày", days: "Ngày", of: "/", completed: "Hoàn thành", remaining: "Còn lại" },
    milestones: { firstWeek: "Tuần đầu tiên", twoWeeks: "Hai tuần", oneMonth: "Một tháng", halfway: "Nửa đường", twoMonths: "Hai tháng", complete: "Thử thách hoàn thành" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Tập luyện 45 phút", description: "Hoàn thành bài tập 45 phút mỗi ngày", reward: "Đồ tập mới" },
      water: { name: "Uống 3 lít nước", description: "Duy trì độ ẩm với ít nhất 3 lít nước", reward: "Ngày spa" },
      reading: { name: "Đọc 10 trang", description: "Đọc ít nhất 10 trang sách phi hư cấu", reward: "Sách mới" },
      diet: { name: "Theo chế độ ăn", description: "Tuân thủ kế hoạch ăn uống lành mạnh bạn chọn", reward: "Bữa tối tại nhà hàng yêu thích" },
      alcohol: { name: "Không rượu bia", description: "Tránh đồ uống có cồn (được nghỉ 1 ngày mỗi tuần)", reward: "Chuyến đi cuối tuần" }
    }
  },
  nl: {
    appName: "75 Soft",
    tabs: { dashboard: "Dashboard", today: "Vandaag", progress: "Voortgang", profile: "Profiel" },
    dashboard: { daysRemaining: "Dagen Over", daysComplete: "Dagen Voltooid", yourChallenges: "Jouw Uitdagingen", add: "Toevoegen", startYourJourney: "Start Je Reis", addFirstChallenge: "Voeg je eerste uitdaging toe om je 75-daagse transformatie te beginnen", addChallenge: "Uitdaging Toevoegen" },
    today: { todaysTasks: "Taken van Vandaag", completed: "voltooid", finishDay: "Alles Voltooien", greatJob: "Goed Gedaan!", allTasksComplete: "Je hebt alle taken van vandaag voltooid!", keepGoing: "Ga Door!", tasksRemaining: "taken over", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Jouw Voortgang", currentStreak: "Huidige Reeks", longestStreak: "Langste Reeks", daysComplete: "Dagen Voltooid", completionRate: "Voltooiingspercentage", calendarView: "75-Dagen Kalender", challengeProgress: "Uitdaging Voortgang", days: "dagen", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profiel", milestones: "Mijlpalen", settings: "Instellingen", addNewChallenge: "Nieuwe Uitdaging Toevoegen", resetProgress: "Voortgang Resetten", changeLanguage: "Taal Wijzigen", selectLanguage: "Taal Selecteren", cancel: "Annuleren", yourName: "Your name" },
    challenge: { newChallenge: "Nieuwe Uitdaging", editChallenge: "Uitdaging Bewerken", challengeName: "Uitdaging Naam", description: "Beschrijving", reward: "Beloning", startDate: "Startdatum", save: "Opslaan", cancel: "Annuleren", delete: "Uitdaging Verwijderen", deleteConfirm: "Weet je zeker dat je deze uitdaging wilt verwijderen?", resetConfirm: "Weet je zeker dat je deze uitdaging wilt resetten? Alle voortgang gaat verloren.", reset: "Resetten", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Dag", days: "Dagen", of: "van", completed: "Voltooid", remaining: "Over" },
    milestones: { firstWeek: "Eerste Week", twoWeeks: "Twee Weken", oneMonth: "Een Maand", halfway: "Halverwege", twoMonths: "Twee Maanden", complete: "Uitdaging Voltooid" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minuten workout", description: "Voltooi elke dag een workout van 45 minuten", reward: "Nieuwe sportkleding" },
      water: { name: "Drink 3L water", description: "Blijf gehydrateerd met minimaal 3 liter water", reward: "Spadag" },
      reading: { name: "Lees 10 pagina's", description: "Lees dagelijks minimaal 10 pagina's non-fictie", reward: "Nieuw boek" },
      diet: { name: "Volg een dieet", description: "Houd je aan je gekozen gezonde eetplan", reward: "Etentje bij je favoriete restaurant" },
      alcohol: { name: "Geen alcohol", description: "Vermijd alcoholische dranken (1 vrije dag per week toegestaan)", reward: "Weekendje weg" }
    }
  },
  pl: {
    appName: "75 Soft",
    tabs: { dashboard: "Główna", today: "Dziś", progress: "Postęp", profile: "Profil" },
    dashboard: { daysRemaining: "Pozostało Dni", daysComplete: "Ukończone Dni", yourChallenges: "Twoje Wyzwania", add: "Dodaj", startYourJourney: "Rozpocznij Podróż", addFirstChallenge: "Dodaj pierwsze wyzwanie, aby rozpocząć 75-dniową transformację", addChallenge: "Dodaj Wyzwanie" },
    today: { todaysTasks: "Dzisiejsze Zadania", completed: "ukończone", finishDay: "Ukończ Wszystko", greatJob: "Świetna Robota!", allTasksComplete: "Ukończyłeś wszystkie dzisiejsze zadania!", keepGoing: "Tak Trzymaj!", tasksRemaining: "zadań pozostało", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Twój Postęp", currentStreak: "Obecna Seria", longestStreak: "Najdłuższa Seria", daysComplete: "Ukończone Dni", completionRate: "Procent Ukończenia", calendarView: "Kalendarz 75 Dni", challengeProgress: "Postęp Wyzwania", days: "dni", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Kamienie Milowe", settings: "Ustawienia", addNewChallenge: "Dodaj Nowe Wyzwanie", resetProgress: "Zresetuj Postęp", changeLanguage: "Zmień Język", selectLanguage: "Wybierz Język", cancel: "Anuluj", yourName: "Your name" },
    challenge: { newChallenge: "Nowe Wyzwanie", editChallenge: "Edytuj Wyzwanie", challengeName: "Nazwa Wyzwania", description: "Opis", reward: "Nagroda", startDate: "Data Rozpoczęcia", save: "Zapisz", cancel: "Anuluj", delete: "Usuń Wyzwanie", deleteConfirm: "Czy na pewno chcesz usunąć to wyzwanie?", resetConfirm: "Czy na pewno chcesz zresetować to wyzwanie? Cały postęp zostanie utracony.", reset: "Resetuj", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Dzień", days: "Dni", of: "z", completed: "Ukończone", remaining: "Pozostało" },
    milestones: { firstWeek: "Pierwszy Tydzień", twoWeeks: "Dwa Tygodnie", oneMonth: "Jeden Miesiąc", halfway: "Połowa Drogi", twoMonths: "Dwa Miesiące", complete: "Wyzwanie Ukończone" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minut ćwiczeń", description: "Wykonaj 45 minut ćwiczeń każdego dnia", reward: "Nowy strój sportowy" },
      water: { name: "Pij 3L wody", description: "Utrzymuj nawodnienie, pijąc minimum 3 litry wody", reward: "Dzień spa" },
      reading: { name: "Przeczytaj 10 stron", description: "Czytaj codziennie minimum 10 stron książki non-fiction", reward: "Nowa książka" },
      diet: { name: "Przestrzegaj diety", description: "Trzymaj się wybranego planu zdrowego odżywiania", reward: "Kolacja w ulubionej restauracji" },
      alcohol: { name: "Bez alkoholu", description: "Unikaj napojów alkoholowych (1 dzień wolny w tygodniu dozwolony)", reward: "Weekendowy wypad" }
    }
  },
  uk: {
    appName: "75 Soft",
    tabs: { dashboard: "Головна", today: "Сьогодні", progress: "Прогрес", profile: "Профіль" },
    dashboard: { daysRemaining: "Днів Залишилось", daysComplete: "Днів Завершено", yourChallenges: "Ваші Виклики", add: "Додати", startYourJourney: "Почніть Свій Шлях", addFirstChallenge: "Додайте перший виклик, щоб почати 75-денну трансформацію", addChallenge: "Додати Виклик" },
    today: { todaysTasks: "Завдання на Сьогодні", completed: "виконано", finishDay: "Виконати Все", greatJob: "Чудово!", allTasksComplete: "Ви виконали всі завдання на сьогодні!", keepGoing: "Продовжуйте!", tasksRemaining: "завдань залишилось", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Ваш Прогрес", currentStreak: "Поточна Серія", longestStreak: "Найдовша Серія", daysComplete: "Днів Завершено", completionRate: "Відсоток Виконання", calendarView: "Календар 75 Днів", challengeProgress: "Прогрес Виклику", days: "днів", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Профіль", milestones: "Досягнення", settings: "Налаштування", addNewChallenge: "Додати Новий Виклик", resetProgress: "Скинути Прогрес", changeLanguage: "Змінити Мову", selectLanguage: "Вибрати Мову", cancel: "Скасувати", yourName: "Your name" },
    challenge: { newChallenge: "Новий Виклик", editChallenge: "Редагувати Виклик", challengeName: "Назва Виклику", description: "Опис", reward: "Нагорода", startDate: "Дата Початку", save: "Зберегти", cancel: "Скасувати", delete: "Видалити Виклик", deleteConfirm: "Ви впевнені, що хочете видалити цей виклик?", resetConfirm: "Ви впевнені, що хочете скинути цей виклик? Весь прогрес буде втрачено.", reset: "Скинути", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "День", days: "Днів", of: "з", completed: "Завершено", remaining: "Залишилось" },
    milestones: { firstWeek: "Перший Тиждень", twoWeeks: "Два Тижні", oneMonth: "Один Місяць", halfway: "Половина Шляху", twoMonths: "Два Місяці", complete: "Виклик Завершено" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45-хвилинне тренування", description: "Виконуйте 45-хвилинне тренування щодня", reward: "Новий спортивний одяг" },
      water: { name: "Пийте 3 літри води", description: "Підтримуйте водний баланс, випиваючи мінімум 3 літри води", reward: "Спа-день" },
      reading: { name: "Читайте 10 сторінок", description: "Читайте мінімум 10 сторінок науково-популярної книги", reward: "Нова книга" },
      diet: { name: "Дотримуйтесь дієти", description: "Дотримуйтесь обраного плану здорового харчування", reward: "Вечеря в улюбленому ресторані" },
      alcohol: { name: "Без алкоголю", description: "Уникайте алкогольних напоїв (1 вихідний день на тиждень дозволено)", reward: "Поїздка на вихідні" }
    }
  },
  cs: {
    appName: "75 Soft",
    tabs: { dashboard: "Přehled", today: "Dnes", progress: "Pokrok", profile: "Profil" },
    dashboard: { daysRemaining: "Zbývající Dny", daysComplete: "Dokončené Dny", yourChallenges: "Vaše Výzvy", add: "Přidat", startYourJourney: "Začněte Svou Cestu", addFirstChallenge: "Přidejte první výzvu pro začátek 75denní transformace", addChallenge: "Přidat Výzvu" },
    today: { todaysTasks: "Dnešní Úkoly", completed: "dokončeno", finishDay: "Dokončit Vše", greatJob: "Skvělá Práce!", allTasksComplete: "Dokončili jste všechny dnešní úkoly!", keepGoing: "Pokračujte!", tasksRemaining: "úkolů zbývá", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Váš Pokrok", currentStreak: "Aktuální Série", longestStreak: "Nejdelší Série", daysComplete: "Dokončené Dny", completionRate: "Míra Dokončení", calendarView: "Kalendář 75 Dní", challengeProgress: "Pokrok Výzvy", days: "dní", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Milníky", settings: "Nastavení", addNewChallenge: "Přidat Novou Výzvu", resetProgress: "Resetovat Pokrok", changeLanguage: "Změnit Jazyk", selectLanguage: "Vybrat Jazyk", cancel: "Zrušit", yourName: "Your name" },
    challenge: { newChallenge: "Nová Výzva", editChallenge: "Upravit Výzvu", challengeName: "Název Výzvy", description: "Popis", reward: "Odměna", startDate: "Datum Začátku", save: "Uložit", cancel: "Zrušit", delete: "Smazat Výzvu", deleteConfirm: "Opravdu chcete smazat tuto výzvu?", resetConfirm: "Opravdu chcete resetovat tuto výzvu? Veškerý pokrok bude ztracen.", reset: "Resetovat", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Den", days: "Dní", of: "z", completed: "Dokončeno", remaining: "Zbývá" },
    milestones: { firstWeek: "První Týden", twoWeeks: "Dva Týdny", oneMonth: "Jeden Měsíc", halfway: "Polovina Cesty", twoMonths: "Dva Měsíce", complete: "Výzva Dokončena" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45minutové cvičení", description: "Dokončete každý den 45minutové cvičení", reward: "Nové sportovní oblečení" },
      water: { name: "Vypijte 3l vody", description: "Udržujte hydrataci pitím alespoň 3 litrů vody", reward: "Spa den" },
      reading: { name: "Přečtěte 10 stran", description: "Přečtěte si denně alespoň 10 stran naučné literatury", reward: "Nová kniha" },
      diet: { name: "Dodržujte dietu", description: "Držte se zvoleného plánu zdravého stravování", reward: "Večeře v oblíbené restauraci" },
      alcohol: { name: "Bez alkoholu", description: "Vyhýbejte se alkoholickým nápojům (1 den volna týdně povolen)", reward: "Víkendový výlet" }
    }
  },
  ro: {
    appName: "75 Soft",
    tabs: { dashboard: "Acasă", today: "Azi", progress: "Progres", profile: "Profil" },
    dashboard: { daysRemaining: "Zile Rămase", daysComplete: "Zile Complete", yourChallenges: "Provocările Tale", add: "Adaugă", startYourJourney: "Începe Călătoria", addFirstChallenge: "Adaugă prima provocare pentru a începe transformarea de 75 de zile", addChallenge: "Adaugă Provocare" },
    today: { todaysTasks: "Sarcinile de Azi", completed: "completate", finishDay: "Completează Tot", greatJob: "Bravo!", allTasksComplete: "Ai completat toate sarcinile de azi!", keepGoing: "Continuă!", tasksRemaining: "sarcini rămase", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Progresul Tău", currentStreak: "Seria Actuală", longestStreak: "Cea Mai Lungă Serie", daysComplete: "Zile Complete", completionRate: "Rată de Completare", calendarView: "Calendar 75 Zile", challengeProgress: "Progres Provocare", days: "zile", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Realizări", settings: "Setări", addNewChallenge: "Adaugă Provocare Nouă", resetProgress: "Resetează Progres", changeLanguage: "Schimbă Limba", selectLanguage: "Selectează Limba", cancel: "Anulează", yourName: "Your name" },
    challenge: { newChallenge: "Provocare Nouă", editChallenge: "Editează Provocare", challengeName: "Nume Provocare", description: "Descriere", reward: "Recompensă", startDate: "Data de Început", save: "Salvează", cancel: "Anulează", delete: "Șterge Provocare", deleteConfirm: "Sigur vrei să ștergi această provocare?", resetConfirm: "Sigur vrei să resetezi această provocare? Tot progresul va fi pierdut.", reset: "Resetează", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Zi", days: "Zile", of: "din", completed: "Completat", remaining: "Rămas" },
    milestones: { firstWeek: "Prima Săptămână", twoWeeks: "Două Săptămâni", oneMonth: "O Lună", halfway: "La Jumătate", twoMonths: "Două Luni", complete: "Provocare Completă" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Antrenament de 45 minute", description: "Completează un antrenament de 45 de minute în fiecare zi", reward: "Echipament sportiv nou" },
      water: { name: "Bea 3L de apă", description: "Menține-te hidratat cu cel puțin 3 litri de apă", reward: "Zi de spa" },
      reading: { name: "Citește 10 pagini", description: "Citește zilnic cel puțin 10 pagini dintr-o carte non-ficțiune", reward: "Carte nouă" },
      diet: { name: "Urmează o dietă", description: "Respectă planul de alimentație sănătoasă ales", reward: "Cină la restaurantul preferat" },
      alcohol: { name: "Fără alcool", description: "Evită băuturile alcoolice (o zi liberă pe săptămână permisă)", reward: "Escapadă de weekend" }
    }
  },
  hu: {
    appName: "75 Soft",
    tabs: { dashboard: "Kezdőlap", today: "Ma", progress: "Haladás", profile: "Profil" },
    dashboard: { daysRemaining: "Hátralévő Napok", daysComplete: "Teljesített Napok", yourChallenges: "Kihívásaid", add: "Hozzáadás", startYourJourney: "Kezdd El Az Utad", addFirstChallenge: "Add hozzá az első kihívásod a 75 napos átalakulás megkezdéséhez", addChallenge: "Kihívás Hozzáadása" },
    today: { todaysTasks: "Mai Feladatok", completed: "teljesítve", finishDay: "Összes Teljesítése", greatJob: "Szép Munka!", allTasksComplete: "Teljesítetted a mai összes feladatot!", keepGoing: "Így Tovább!", tasksRemaining: "feladat hátra", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Haladásod", currentStreak: "Jelenlegi Sorozat", longestStreak: "Leghosszabb Sorozat", daysComplete: "Teljesített Napok", completionRate: "Teljesítési Arány", calendarView: "75 Napos Naptár", challengeProgress: "Kihívás Haladása", days: "nap", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Mérföldkövek", settings: "Beállítások", addNewChallenge: "Új Kihívás Hozzáadása", resetProgress: "Haladás Visszaállítása", changeLanguage: "Nyelv Váltása", selectLanguage: "Nyelv Kiválasztása", cancel: "Mégse", yourName: "Your name" },
    challenge: { newChallenge: "Új Kihívás", editChallenge: "Kihívás Szerkesztése", challengeName: "Kihívás Neve", description: "Leírás", reward: "Jutalom", startDate: "Kezdő Dátum", save: "Mentés", cancel: "Mégse", delete: "Kihívás Törlése", deleteConfirm: "Biztosan törölni szeretnéd ezt a kihívást?", resetConfirm: "Biztosan visszaállítod ezt a kihívást? Minden haladás elvész.", reset: "Visszaállítás", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Nap", days: "Nap", of: "/", completed: "Teljesítve", remaining: "Hátra" },
    milestones: { firstWeek: "Első Hét", twoWeeks: "Két Hét", oneMonth: "Egy Hónap", halfway: "Félúton", twoMonths: "Két Hónap", complete: "Kihívás Teljesítve" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 perces edzés", description: "Végezz el minden nap egy 45 perces edzést", reward: "Új edzőruha" },
      water: { name: "Igyál 3 liter vizet", description: "Maradj hidratált legalább 3 liter vízzel", reward: "Spa nap" },
      reading: { name: "Olvass 10 oldalt", description: "Olvass naponta legalább 10 oldalt ismeretterjesztő könyvből", reward: "Új könyv" },
      diet: { name: "Tartsd a diétát", description: "Tartsd be a választott egészséges étkezési tervet", reward: "Vacsora a kedvenc étteremben" },
      alcohol: { name: "Nincs alkohol", description: "Kerüld az alkoholos italokat (heti 1 szabadnap engedélyezett)", reward: "Hétvégi kirándulás" }
    }
  },
  el: {
    appName: "75 Soft",
    tabs: { dashboard: "Αρχική", today: "Σήμερα", progress: "Πρόοδος", profile: "Προφίλ" },
    dashboard: { daysRemaining: "Υπόλοιπες Μέρες", daysComplete: "Ολοκληρωμένες Μέρες", yourChallenges: "Οι Προκλήσεις Σου", add: "Προσθήκη", startYourJourney: "Ξεκίνα το Ταξίδι Σου", addFirstChallenge: "Πρόσθεσε την πρώτη σου πρόκληση για να ξεκινήσεις τη μεταμόρφωση 75 ημερών", addChallenge: "Προσθήκη Πρόκλησης" },
    today: { todaysTasks: "Σημερινές Εργασίες", completed: "ολοκληρώθηκαν", finishDay: "Ολοκλήρωση Όλων", greatJob: "Μπράβο!", allTasksComplete: "Ολοκλήρωσες όλες τις σημερινές εργασίες!", keepGoing: "Συνέχισε!", tasksRemaining: "εργασίες απομένουν", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Η Πρόοδός Σου", currentStreak: "Τρέχον Σερί", longestStreak: "Μεγαλύτερο Σερί", daysComplete: "Ολοκληρωμένες Μέρες", completionRate: "Ποσοστό Ολοκλήρωσης", calendarView: "Ημερολόγιο 75 Ημερών", challengeProgress: "Πρόοδος Πρόκλησης", days: "μέρες", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Προφίλ", milestones: "Ορόσημα", settings: "Ρυθμίσεις", addNewChallenge: "Προσθήκη Νέας Πρόκλησης", resetProgress: "Επαναφορά Προόδου", changeLanguage: "Αλλαγή Γλώσσας", selectLanguage: "Επιλογή Γλώσσας", cancel: "Ακύρωση", yourName: "Your name" },
    challenge: { newChallenge: "Νέα Πρόκληση", editChallenge: "Επεξεργασία Πρόκλησης", challengeName: "Όνομα Πρόκλησης", description: "Περιγραφή", reward: "Ανταμοιβή", startDate: "Ημερομηνία Έναρξης", save: "Αποθήκευση", cancel: "Ακύρωση", delete: "Διαγραφή Πρόκλησης", deleteConfirm: "Είσαι σίγουρος ότι θέλεις να διαγράψεις αυτή την πρόκληση;", resetConfirm: "Είσαι σίγουρος ότι θέλεις να επαναφέρεις αυτή την πρόκληση; Όλη η πρόοδος θα χαθεί.", reset: "Επαναφορά", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Μέρα", days: "Μέρες", of: "από", completed: "Ολοκληρώθηκε", remaining: "Υπόλοιπο" },
    milestones: { firstWeek: "Πρώτη Εβδομάδα", twoWeeks: "Δύο Εβδομάδες", oneMonth: "Ένας Μήνας", halfway: "Στη Μέση", twoMonths: "Δύο Μήνες", complete: "Πρόκληση Ολοκληρώθηκε" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Προπόνηση 45 λεπτών", description: "Ολοκλήρωσε μια προπόνηση 45 λεπτών κάθε μέρα", reward: "Νέα αθλητικά ρούχα" },
      water: { name: "Πιες 3 λίτρα νερό", description: "Μείνε ενυδατωμένος με τουλάχιστον 3 λίτρα νερό", reward: "Ημέρα spa" },
      reading: { name: "Διάβασε 10 σελίδες", description: "Διάβασε τουλάχιστον 10 σελίδες από βιβλίο μη μυθιστορηματικό", reward: "Νέο βιβλίο" },
      diet: { name: "Ακολούθησε δίαιτα", description: "Τήρησε το επιλεγμένο πρόγραμμα υγιεινής διατροφής", reward: "Δείπνο στο αγαπημένο εστιατόριο" },
      alcohol: { name: "Χωρίς αλκοόλ", description: "Απόφυγε τα αλκοολούχα ποτά (1 ρεπό την εβδομάδα επιτρέπεται)", reward: "Απόδραση Σαββατοκύριακου" }
    }
  },
  sv: {
    appName: "75 Soft",
    tabs: { dashboard: "Översikt", today: "Idag", progress: "Framsteg", profile: "Profil" },
    dashboard: { daysRemaining: "Dagar Kvar", daysComplete: "Dagar Klara", yourChallenges: "Dina Utmaningar", add: "Lägg till", startYourJourney: "Börja Din Resa", addFirstChallenge: "Lägg till din första utmaning för att börja din 75-dagars förvandling", addChallenge: "Lägg Till Utmaning" },
    today: { todaysTasks: "Dagens Uppgifter", completed: "klara", finishDay: "Slutför Alla", greatJob: "Bra Jobbat!", allTasksComplete: "Du har slutfört alla dagens uppgifter!", keepGoing: "Fortsätt Så!", tasksRemaining: "uppgifter kvar", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Dina Framsteg", currentStreak: "Nuvarande Svit", longestStreak: "Längsta Svit", daysComplete: "Dagar Klara", completionRate: "Slutförandegrad", calendarView: "75-Dagars Kalender", challengeProgress: "Utmaningsframsteg", days: "dagar", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Milstolpar", settings: "Inställningar", addNewChallenge: "Lägg Till Ny Utmaning", resetProgress: "Återställ Framsteg", changeLanguage: "Ändra Språk", selectLanguage: "Välj Språk", cancel: "Avbryt", yourName: "Your name" },
    challenge: { newChallenge: "Ny Utmaning", editChallenge: "Redigera Utmaning", challengeName: "Utmaningens Namn", description: "Beskrivning", reward: "Belöning", startDate: "Startdatum", save: "Spara", cancel: "Avbryt", delete: "Ta Bort Utmaning", deleteConfirm: "Är du säker på att du vill ta bort denna utmaning?", resetConfirm: "Är du säker på att du vill återställa denna utmaning? Alla framsteg går förlorade.", reset: "Återställ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Dag", days: "Dagar", of: "av", completed: "Slutförd", remaining: "Kvar" },
    milestones: { firstWeek: "Första Veckan", twoWeeks: "Två Veckor", oneMonth: "En Månad", halfway: "Halvvägs", twoMonths: "Två Månader", complete: "Utmaning Slutförd" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minuters träning", description: "Genomför ett 45 minuters träningspass varje dag", reward: "Nya träningskläder" },
      water: { name: "Drick 3L vatten", description: "Håll dig hydrerad med minst 3 liter vatten", reward: "Spadag" },
      reading: { name: "Läs 10 sidor", description: "Läs minst 10 sidor från en faktabok dagligen", reward: "Ny bok" },
      diet: { name: "Följ en diet", description: "Håll dig till din valda hälsosamma kostplan", reward: "Middag på favoritrestaurangen" },
      alcohol: { name: "Ingen alkohol", description: "Undvik alkoholhaltiga drycker (1 ledig dag per vecka tillåten)", reward: "Helgutflykt" }
    }
  },
  no: {
    appName: "75 Soft",
    tabs: { dashboard: "Oversikt", today: "I dag", progress: "Fremgang", profile: "Profil" },
    dashboard: { daysRemaining: "Dager Igjen", daysComplete: "Dager Fullført", yourChallenges: "Dine Utfordringer", add: "Legg til", startYourJourney: "Start Din Reise", addFirstChallenge: "Legg til din første utfordring for å starte din 75-dagers forvandling", addChallenge: "Legg Til Utfordring" },
    today: { todaysTasks: "Dagens Oppgaver", completed: "fullført", finishDay: "Fullfør Alle", greatJob: "Bra Jobbet!", allTasksComplete: "Du har fullført alle dagens oppgaver!", keepGoing: "Fortsett!", tasksRemaining: "oppgaver igjen", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Din Fremgang", currentStreak: "Nåværende Rekke", longestStreak: "Lengste Rekke", daysComplete: "Dager Fullført", completionRate: "Fullføringsrate", calendarView: "75-Dagers Kalender", challengeProgress: "Utfordringsfremgang", days: "dager", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Milepæler", settings: "Innstillinger", addNewChallenge: "Legg Til Ny Utfordring", resetProgress: "Tilbakestill Fremgang", changeLanguage: "Endre Språk", selectLanguage: "Velg Språk", cancel: "Avbryt", yourName: "Your name" },
    challenge: { newChallenge: "Ny Utfordring", editChallenge: "Rediger Utfordring", challengeName: "Utfordringens Navn", description: "Beskrivelse", reward: "Belønning", startDate: "Startdato", save: "Lagre", cancel: "Avbryt", delete: "Slett Utfordring", deleteConfirm: "Er du sikker på at du vil slette denne utfordringen?", resetConfirm: "Er du sikker på at du vil tilbakestille denne utfordringen? All fremgang går tapt.", reset: "Tilbakestill", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Dag", days: "Dager", of: "av", completed: "Fullført", remaining: "Igjen" },
    milestones: { firstWeek: "Første Uke", twoWeeks: "To Uker", oneMonth: "En Måned", halfway: "Halvveis", twoMonths: "To Måneder", complete: "Utfordring Fullført" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minutters trening", description: "Fullfør en 45 minutters treningsøkt hver dag", reward: "Nytt treningstøy" },
      water: { name: "Drikk 3L vann", description: "Hold deg hydrert med minst 3 liter vann", reward: "Spa-dag" },
      reading: { name: "Les 10 sider", description: "Les minst 10 sider fra en sakprosabok daglig", reward: "Ny bok" },
      diet: { name: "Følg en diett", description: "Hold deg til den valgte sunne kostplanen", reward: "Middag på favorittrestauranten" },
      alcohol: { name: "Ingen alkohol", description: "Unngå alkoholholdige drikker (1 fridag per uke tillatt)", reward: "Helgetur" }
    }
  },
  da: {
    appName: "75 Soft",
    tabs: { dashboard: "Oversigt", today: "I dag", progress: "Fremgang", profile: "Profil" },
    dashboard: { daysRemaining: "Dage Tilbage", daysComplete: "Dage Fuldført", yourChallenges: "Dine Udfordringer", add: "Tilføj", startYourJourney: "Start Din Rejse", addFirstChallenge: "Tilføj din første udfordring for at starte din 75-dages forvandling", addChallenge: "Tilføj Udfordring" },
    today: { todaysTasks: "Dagens Opgaver", completed: "fuldført", finishDay: "Fuldfør Alle", greatJob: "Godt Arbejde!", allTasksComplete: "Du har fuldført alle dagens opgaver!", keepGoing: "Bliv Ved!", tasksRemaining: "opgaver tilbage", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Din Fremgang", currentStreak: "Nuværende Række", longestStreak: "Længste Række", daysComplete: "Dage Fuldført", completionRate: "Fuldførelsesrate", calendarView: "75-Dages Kalender", challengeProgress: "Udfordringsfremgang", days: "dage", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profil", milestones: "Milepæle", settings: "Indstillinger", addNewChallenge: "Tilføj Ny Udfordring", resetProgress: "Nulstil Fremgang", changeLanguage: "Skift Sprog", selectLanguage: "Vælg Sprog", cancel: "Annuller", yourName: "Your name" },
    challenge: { newChallenge: "Ny Udfordring", editChallenge: "Rediger Udfordring", challengeName: "Udfordringens Navn", description: "Beskrivelse", reward: "Belønning", startDate: "Startdato", save: "Gem", cancel: "Annuller", delete: "Slet Udfordring", deleteConfirm: "Er du sikker på, at du vil slette denne udfordring?", resetConfirm: "Er du sikker på, at du vil nulstille denne udfordring? Al fremgang går tabt.", reset: "Nulstil", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Dag", days: "Dage", of: "af", completed: "Fuldført", remaining: "Tilbage" },
    milestones: { firstWeek: "Første Uge", twoWeeks: "To Uger", oneMonth: "En Måned", halfway: "Halvvejs", twoMonths: "To Måneder", complete: "Udfordring Fuldført" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minutters træning", description: "Gennemfør en 45 minutters træning hver dag", reward: "Nyt træningstøj" },
      water: { name: "Drik 3L vand", description: "Hold dig hydreret med mindst 3 liter vand", reward: "Spa-dag" },
      reading: { name: "Læs 10 sider", description: "Læs mindst 10 sider fra en fagbog dagligt", reward: "Ny bog" },
      diet: { name: "Følg en diæt", description: "Hold dig til din valgte sunde kostplan", reward: "Middag på din yndlingsrestaurant" },
      alcohol: { name: "Ingen alkohol", description: "Undgå alkoholholdige drikke (1 fridag om ugen tilladt)", reward: "Weekendtur" }
    }
  },
  fi: {
    appName: "75 Soft",
    tabs: { dashboard: "Etusivu", today: "Tänään", progress: "Edistyminen", profile: "Profiili" },
    dashboard: { daysRemaining: "Päiviä Jäljellä", daysComplete: "Päiviä Suoritettu", yourChallenges: "Haasteesi", add: "Lisää", startYourJourney: "Aloita Matkasi", addFirstChallenge: "Lisää ensimmäinen haasteesi aloittaaksesi 75 päivän muutoksen", addChallenge: "Lisää Haaste" },
    today: { todaysTasks: "Tämän Päivän Tehtävät", completed: "suoritettu", finishDay: "Suorita Kaikki", greatJob: "Hienoa!", allTasksComplete: "Olet suorittanut kaikki tämän päivän tehtävät!", keepGoing: "Jatka!", tasksRemaining: "tehtävää jäljellä", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Edistymisesi", currentStreak: "Nykyinen Putki", longestStreak: "Pisin Putki", daysComplete: "Päiviä Suoritettu", completionRate: "Suoritusaste", calendarView: "75 Päivän Kalenteri", challengeProgress: "Haasteen Edistyminen", days: "päivää", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profiili", milestones: "Virstanpylväät", settings: "Asetukset", addNewChallenge: "Lisää Uusi Haaste", resetProgress: "Nollaa Edistyminen", changeLanguage: "Vaihda Kieli", selectLanguage: "Valitse Kieli", cancel: "Peruuta", yourName: "Your name" },
    challenge: { newChallenge: "Uusi Haaste", editChallenge: "Muokkaa Haastetta", challengeName: "Haasteen Nimi", description: "Kuvaus", reward: "Palkinto", startDate: "Aloituspäivä", save: "Tallenna", cancel: "Peruuta", delete: "Poista Haaste", deleteConfirm: "Haluatko varmasti poistaa tämän haasteen?", resetConfirm: "Haluatko varmasti nollata tämän haasteen? Kaikki edistyminen menetetään.", reset: "Nollaa", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Päivä", days: "Päivää", of: "/", completed: "Suoritettu", remaining: "Jäljellä" },
    milestones: { firstWeek: "Ensimmäinen Viikko", twoWeeks: "Kaksi Viikkoa", oneMonth: "Yksi Kuukausi", halfway: "Puolivälissä", twoMonths: "Kaksi Kuukautta", complete: "Haaste Suoritettu" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 minuutin harjoitus", description: "Suorita 45 minuutin harjoitus joka päivä", reward: "Uudet treenivaatteet" },
      water: { name: "Juo 3 litraa vettä", description: "Pysy nesteytettynä juomalla vähintään 3 litraa vettä", reward: "Kylpyläpäivä" },
      reading: { name: "Lue 10 sivua", description: "Lue päivittäin vähintään 10 sivua tietokirjallisuutta", reward: "Uusi kirja" },
      diet: { name: "Noudata ruokavaliota", description: "Pysy valitsemassasi terveellisessä ruokavaliossa", reward: "Illallinen suosikkiravintolassa" },
      alcohol: { name: "Ei alkoholia", description: "Vältä alkoholijuomia (1 vapaapäivä viikossa sallittu)", reward: "Viikonloppumatka" }
    }
  },
  he: {
    appName: "75 Soft",
    tabs: { dashboard: "ראשי", today: "היום", progress: "התקדמות", profile: "פרופיל" },
    dashboard: { daysRemaining: "ימים נותרו", daysComplete: "ימים הושלמו", yourChallenges: "האתגרים שלך", add: "הוסף", startYourJourney: "התחל את המסע שלך", addFirstChallenge: "הוסף את האתגר הראשון שלך כדי להתחיל את השינוי של 75 יום", addChallenge: "הוסף אתגר" },
    today: { todaysTasks: "משימות היום", completed: "הושלמו", finishDay: "השלם הכל", greatJob: "כל הכבוד!", allTasksComplete: "השלמת את כל המשימות להיום!", keepGoing: "המשך!", tasksRemaining: "משימות נותרו", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "ההתקדמות שלך", currentStreak: "רצף נוכחי", longestStreak: "הרצף הארוך ביותר", daysComplete: "ימים הושלמו", completionRate: "אחוז השלמה", calendarView: "לוח שנה 75 יום", challengeProgress: "התקדמות האתגר", days: "ימים", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "פרופיל", milestones: "אבני דרך", settings: "הגדרות", addNewChallenge: "הוסף אתגר חדש", resetProgress: "אפס התקדמות", changeLanguage: "שנה שפה", selectLanguage: "בחר שפה", cancel: "בטל", yourName: "Your name" },
    challenge: { newChallenge: "אתגר חדש", editChallenge: "ערוך אתגר", challengeName: "שם האתגר", description: "תיאור", reward: "פרס", startDate: "תאריך התחלה", save: "שמור", cancel: "בטל", delete: "מחק אתגר", deleteConfirm: "בטוח שאתה רוצה למחוק את האתגר הזה?", resetConfirm: "בטוח שאתה רוצה לאפס את האתגר הזה? כל ההתקדמות תאבד.", reset: "אפס", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "יום", days: "ימים", of: "מתוך", completed: "הושלם", remaining: "נותר" },
    milestones: { firstWeek: "שבוע ראשון", twoWeeks: "שבועיים", oneMonth: "חודש אחד", halfway: "באמצע הדרך", twoMonths: "חודשיים", complete: "אתגר הושלם" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "אימון 45 דקות", description: "השלם אימון של 45 דקות בכל יום", reward: "ביגוד ספורט חדש" },
      water: { name: "שתה 3 ליטר מים", description: "שמור על לחות עם לפחות 3 ליטר מים", reward: "יום ספא" },
      reading: { name: "קרא 10 עמודים", description: "קרא לפחות 10 עמודים מספר עיון", reward: "ספר חדש" },
      diet: { name: "עקוב אחר דיאטה", description: "הישאר נאמן לתוכנית התזונה הבריאה שבחרת", reward: "ארוחת ערב במסעדה האהובה" },
      alcohol: { name: "ללא אלכוהול", description: "הימנע ממשקאות אלכוהוליים (יום חופשי אחד בשבוע מותר)", reward: "חופשת סוף שבוע" }
    }
  },
  fa: {
    appName: "75 Soft",
    tabs: { dashboard: "خانه", today: "امروز", progress: "پیشرفت", profile: "پروفایل" },
    dashboard: { daysRemaining: "روز باقیمانده", daysComplete: "روز تکمیل شده", yourChallenges: "چالش‌های شما", add: "افزودن", startYourJourney: "سفر خود را شروع کنید", addFirstChallenge: "اولین چالش خود را اضافه کنید تا تحول 75 روزه را شروع کنید", addChallenge: "افزودن چالش" },
    today: { todaysTasks: "وظایف امروز", completed: "تکمیل شده", finishDay: "تکمیل همه", greatJob: "آفرین!", allTasksComplete: "شما تمام وظایف امروز را تکمیل کردید!", keepGoing: "ادامه بده!", tasksRemaining: "وظیفه باقیمانده", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "پیشرفت شما", currentStreak: "رکورد فعلی", longestStreak: "طولانی‌ترین رکورد", daysComplete: "روز تکمیل شده", completionRate: "نرخ تکمیل", calendarView: "تقویم 75 روزه", challengeProgress: "پیشرفت چالش", days: "روز", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "پروفایل", milestones: "نقاط عطف", settings: "تنظیمات", addNewChallenge: "افزودن چالش جدید", resetProgress: "بازنشانی پیشرفت", changeLanguage: "تغییر زبان", selectLanguage: "انتخاب زبان", cancel: "لغو", yourName: "Your name" },
    challenge: { newChallenge: "چالش جدید", editChallenge: "ویرایش چالش", challengeName: "نام چالش", description: "توضیحات", reward: "پاداش", startDate: "تاریخ شروع", save: "ذخیره", cancel: "لغو", delete: "حذف چالش", deleteConfirm: "آیا مطمئنید که می‌خواهید این چالش را حذف کنید؟", resetConfirm: "آیا مطمئنید که می‌خواهید این چالش را بازنشانی کنید؟ تمام پیشرفت از بین خواهد رفت.", reset: "بازنشانی", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "روز", days: "روز", of: "از", completed: "تکمیل شده", remaining: "باقیمانده" },
    milestones: { firstWeek: "هفته اول", twoWeeks: "دو هفته", oneMonth: "یک ماه", halfway: "نیمه راه", twoMonths: "دو ماه", complete: "چالش تکمیل شد" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "ورزش ۴۵ دقیقه‌ای", description: "هر روز یک ورزش ۴۵ دقیقه‌ای انجام دهید", reward: "لباس ورزشی جدید" },
      water: { name: "۳ لیتر آب بنوشید", description: "با نوشیدن حداقل ۳ لیتر آب هیدراته بمانید", reward: "روز اسپا" },
      reading: { name: "۱۰ صفحه بخوانید", description: "روزانه حداقل ۱۰ صفحه کتاب غیرداستانی بخوانید", reward: "کتاب جدید" },
      diet: { name: "رژیم را دنبال کنید", description: "به برنامه غذایی سالم انتخابی خود پایبند باشید", reward: "شام در رستوران مورد علاقه" },
      alcohol: { name: "بدون الکل", description: "از نوشیدنی‌های الکلی خودداری کنید (یک روز مرخصی در هفته مجاز است)", reward: "سفر آخر هفته" }
    }
  },
  ur: {
    appName: "75 Soft",
    tabs: { dashboard: "ہوم", today: "آج", progress: "پیشرفت", profile: "پروفائل" },
    dashboard: { daysRemaining: "باقی دن", daysComplete: "مکمل دن", yourChallenges: "آپ کے چیلنجز", add: "شامل کریں", startYourJourney: "اپنا سفر شروع کریں", addFirstChallenge: "75 دن کی تبدیلی شروع کرنے کے لیے پہلا چیلنج شامل کریں", addChallenge: "چیلنج شامل کریں" },
    today: { todaysTasks: "آج کے کام", completed: "مکمل", finishDay: "سب مکمل کریں", greatJob: "شاباش!", allTasksComplete: "آپ نے آج کے سارے کام مکمل کر لیے!", keepGoing: "جاری رکھیں!", tasksRemaining: "کام باقی", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "آپ کی پیشرفت", currentStreak: "موجودہ سلسلہ", longestStreak: "سب سے لمبا سلسلہ", daysComplete: "مکمل دن", completionRate: "تکمیل کی شرح", calendarView: "75 دن کا کیلنڈر", challengeProgress: "چیلنج کی پیشرفت", days: "دن", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "پروفائل", milestones: "سنگ میل", settings: "سیٹنگز", addNewChallenge: "نیا چیلنج شامل کریں", resetProgress: "پیشرفت ری سیٹ کریں", changeLanguage: "زبان بدلیں", selectLanguage: "زبان منتخب کریں", cancel: "منسوخ", yourName: "Your name" },
    challenge: { newChallenge: "نیا چیلنج", editChallenge: "چیلنج میں ترمیم کریں", challengeName: "چیلنج کا نام", description: "تفصیل", reward: "انعام", startDate: "شروع کی تاریخ", save: "محفوظ کریں", cancel: "منسوخ", delete: "چیلنج حذف کریں", deleteConfirm: "کیا آپ واقعی یہ چیلنج حذف کرنا چاہتے ہیں؟", resetConfirm: "کیا آپ واقعی یہ چیلنج ری سیٹ کرنا چاہتے ہیں؟ ساری پیشرفت ختم ہو جائے گی۔", reset: "ری سیٹ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "دن", days: "دن", of: "/", completed: "مکمل", remaining: "باقی" },
    milestones: { firstWeek: "پہلا ہفتہ", twoWeeks: "دو ہفتے", oneMonth: "ایک مہینہ", halfway: "آدھا راستہ", twoMonths: "دو مہینے", complete: "چیلنج مکمل" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 منٹ ورزش", description: "ہر روز 45 منٹ کی ورزش مکمل کریں", reward: "نئے ورزشی کپڑے" },
      water: { name: "3 لیٹر پانی پئیں", description: "کم از کم 3 لیٹر پانی پی کر ہائیڈریٹ رہیں", reward: "سپا دن" },
      reading: { name: "10 صفحات پڑھیں", description: "روزانہ غیر افسانوی کتاب کے کم از کم 10 صفحات پڑھیں", reward: "نئی کتاب" },
      diet: { name: "ڈائٹ پر عمل کریں", description: "اپنی منتخب صحت مند غذائی منصوبہ بندی پر قائم رہیں", reward: "پسندیدہ ریستوران میں رات کا کھانا" },
      alcohol: { name: "شراب نہیں", description: "شراب سے پرہیز کریں (ہفتے میں 1 دن چھٹی کی اجازت)", reward: "ویک اینڈ ٹرپ" }
    }
  },
  ta: {
    appName: "75 Soft",
    tabs: { dashboard: "முகப்பு", today: "இன்று", progress: "முன்னேற்றம்", profile: "சுயவிவரம்" },
    dashboard: { daysRemaining: "மீதமுள்ள நாட்கள்", daysComplete: "முடிந்த நாட்கள்", yourChallenges: "உங்கள் சவால்கள்", add: "சேர்", startYourJourney: "உங்கள் பயணத்தைத் தொடங்குங்கள்", addFirstChallenge: "75 நாள் மாற்றத்தைத் தொடங்க முதல் சவாலைச் சேர்க்கவும்", addChallenge: "சவால் சேர்" },
    today: { todaysTasks: "இன்றைய பணிகள்", completed: "முடிந்தது", finishDay: "அனைத்தையும் முடி", greatJob: "மிகச்சிறந்தது!", allTasksComplete: "இன்றைய அனைத்து பணிகளையும் முடித்துவிட்டீர்கள்!", keepGoing: "தொடருங்கள்!", tasksRemaining: "பணிகள் மீதம்", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "உங்கள் முன்னேற்றம்", currentStreak: "தற்போதைய தொடர்", longestStreak: "நீண்ட தொடர்", daysComplete: "முடிந்த நாட்கள்", completionRate: "முடிப்பு விகிதம்", calendarView: "75 நாள் காலண்டர்", challengeProgress: "சவால் முன்னேற்றம்", days: "நாட்கள்", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "சுயவிவரம்", milestones: "சாதனைகள்", settings: "அமைப்புகள்", addNewChallenge: "புதிய சவால் சேர்", resetProgress: "முன்னேற்றத்தை மீட்டமை", changeLanguage: "மொழி மாற்று", selectLanguage: "மொழி தேர்வு", cancel: "ரத்து", yourName: "Your name" },
    challenge: { newChallenge: "புதிய சவால்", editChallenge: "சவால் திருத்து", challengeName: "சவால் பெயர்", description: "விளக்கம்", reward: "வெகுமதி", startDate: "தொடக்க தேதி", save: "சேமி", cancel: "ரத்து", delete: "சவால் நீக்கு", deleteConfirm: "இந்த சவாலை நீக்க விரும்புகிறீர்களா?", resetConfirm: "இந்த சவாலை மீட்டமைக்க விரும்புகிறீர்களா? அனைத்து முன்னேற்றமும் இழக்கப்படும்.", reset: "மீட்டமை", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "நாள்", days: "நாட்கள்", of: "/", completed: "முடிந்தது", remaining: "மீதம்" },
    milestones: { firstWeek: "முதல் வாரம்", twoWeeks: "இரண்டு வாரங்கள்", oneMonth: "ஒரு மாதம்", halfway: "பாதி வழி", twoMonths: "இரண்டு மாதங்கள்", complete: "சவால் முடிந்தது" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 நிமிட உடற்பயிற்சி", description: "ஒவ்வொரு நாளும் 45 நிமிட உடற்பயிற்சியை முடிக்கவும்", reward: "புதிய உடற்பயிற்சி உடை" },
      water: { name: "3 லிட்டர் தண்ணீர் குடிக்கவும்", description: "குறைந்தது 3 லிட்டர் தண்ணீர் குடித்து நீரேற்றமாக இருங்கள்", reward: "ஸ்பா நாள்" },
      reading: { name: "10 பக்கங்கள் படிக்கவும்", description: "தினமும் குறைந்தது 10 பக்கங்கள் அறிவியல் புத்தகம் படிக்கவும்", reward: "புதிய புத்தகம்" },
      diet: { name: "உணவுமுறையைப் பின்பற்றுங்கள்", description: "நீங்கள் தேர்ந்தெடுத்த ஆரோக்கியமான உணவு திட்டத்தைப் பின்பற்றுங்கள்", reward: "பிடித்த உணவகத்தில் இரவு உணவு" },
      alcohol: { name: "மது இல்லை", description: "மது பானங்களைத் தவிர்க்கவும் (வாரத்தில் 1 நாள் விடுப்பு அனுமதிக்கப்படுகிறது)", reward: "வார இறுதி பயணம்" }
    }
  },
  te: {
    appName: "75 Soft",
    tabs: { dashboard: "హోమ్", today: "ఈరోజు", progress: "పురోగతి", profile: "ప్రొఫైల్" },
    dashboard: { daysRemaining: "మిగిలిన రోజులు", daysComplete: "పూర్తయిన రోజులు", yourChallenges: "మీ సవాళ్లు", add: "జోడించు", startYourJourney: "మీ ప్రయాణాన్ని ప్రారంభించండి", addFirstChallenge: "75 రోజుల మార్పును ప్రారంభించడానికి మొదటి సవాలును జోడించండి", addChallenge: "సవాలు జోడించు" },
    today: { todaysTasks: "ఈరోజు పనులు", completed: "పూర్తయింది", finishDay: "అన్నీ పూర్తి చేయండి", greatJob: "అద్భుతం!", allTasksComplete: "మీరు ఈరోజు అన్ని పనులు పూర్తి చేసారు!", keepGoing: "కొనసాగించండి!", tasksRemaining: "పనులు మిగిలి ఉన్నాయి", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "మీ పురోగతి", currentStreak: "ప్రస్తుత వరుస", longestStreak: "పొడవైన వరుస", daysComplete: "పూర్తయిన రోజులు", completionRate: "పూర్తి రేటు", calendarView: "75 రోజుల క్యాలెండర్", challengeProgress: "సవాలు పురోగతి", days: "రోజులు", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "ప్రొఫైల్", milestones: "మైలురాళ్లు", settings: "సెట్టింగ్‌లు", addNewChallenge: "కొత్త సవాలు జోడించు", resetProgress: "పురోగతి రీసెట్ చేయండి", changeLanguage: "భాష మార్చండి", selectLanguage: "భాష ఎంచుకోండి", cancel: "రద్దు", yourName: "Your name" },
    challenge: { newChallenge: "కొత్త సవాలు", editChallenge: "సవాలు సవరించు", challengeName: "సవాలు పేరు", description: "వివరణ", reward: "బహుమతి", startDate: "ప్రారంభ తేదీ", save: "సేవ్ చేయండి", cancel: "రద్దు", delete: "సవాలు తొలగించు", deleteConfirm: "మీరు ఈ సవాలును తొలగించాలనుకుంటున్నారా?", resetConfirm: "మీరు ఈ సవాలును రీసెట్ చేయాలనుకుంటున్నారా? అన్ని పురోగతి కోల్పోతారు.", reset: "రీసెట్", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "రోజు", days: "రోజులు", of: "/", completed: "పూర్తయింది", remaining: "మిగిలింది" },
    milestones: { firstWeek: "మొదటి వారం", twoWeeks: "రెండు వారాలు", oneMonth: "ఒక నెల", halfway: "సగం దారి", twoMonths: "రెండు నెలలు", complete: "సవాలు పూర్తయింది" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 నిమిషాల వ్యాయామం", description: "ప్రతి రోజు 45 నిమిషాల వ్యాయామాన్ని పూర్తి చేయండి", reward: "కొత్త వ్యాయామ దుస్తులు" },
      water: { name: "3 లీటర్ల నీరు త్రాగండి", description: "కనీసం 3 లీటర్ల నీరు త్రాగి హైడ్రేటెడ్‌గా ఉండండి", reward: "స్పా రోజు" },
      reading: { name: "10 పేజీలు చదవండి", description: "రోజూ కనీసం 10 పేజీలు నాన్-ఫిక్షన్ పుస్తకం చదవండి", reward: "కొత్త పుస్తకం" },
      diet: { name: "ఆహారాన్ని అనుసరించండి", description: "మీరు ఎంచుకున్న ఆరోగ్యకరమైన ఆహార ప్రణాళికను పాటించండి", reward: "ఇష్టమైన రెస్టారెంట్‌లో డిన్నర్" },
      alcohol: { name: "మద్యం వద్దు", description: "మద్యం పానీయాలను నివారించండి (వారానికి 1 రోజు సెలవు అనుమతించబడుతుంది)", reward: "వారాంతపు ట్రిప్" }
    }
  },
  mr: {
    appName: "75 Soft",
    tabs: { dashboard: "मुख्यपृष्ठ", today: "आज", progress: "प्रगती", profile: "प्रोफाइल" },
    dashboard: { daysRemaining: "उर्वरित दिवस", daysComplete: "पूर्ण दिवस", yourChallenges: "तुमची आव्हाने", add: "जोडा", startYourJourney: "तुमचा प्रवास सुरू करा", addFirstChallenge: "75 दिवसांचा बदल सुरू करण्यासाठी पहिले आव्हान जोडा", addChallenge: "आव्हान जोडा" },
    today: { todaysTasks: "आजची कार्ये", completed: "पूर्ण", finishDay: "सर्व पूर्ण करा", greatJob: "छान!", allTasksComplete: "तुम्ही आजची सर्व कार्ये पूर्ण केली!", keepGoing: "सुरू ठेवा!", tasksRemaining: "कार्ये उर्वरित", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "तुमची प्रगती", currentStreak: "सध्याची मालिका", longestStreak: "सर्वात लांब मालिका", daysComplete: "पूर्ण दिवस", completionRate: "पूर्णता दर", calendarView: "75 दिवस कॅलेंडर", challengeProgress: "आव्हान प्रगती", days: "दिवस", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "प्रोफाइल", milestones: "टप्पे", settings: "सेटिंग्ज", addNewChallenge: "नवीन आव्हान जोडा", resetProgress: "प्रगती रीसेट करा", changeLanguage: "भाषा बदला", selectLanguage: "भाषा निवडा", cancel: "रद्द करा", yourName: "Your name" },
    challenge: { newChallenge: "नवीन आव्हान", editChallenge: "आव्हान संपादित करा", challengeName: "आव्हान नाव", description: "वर्णन", reward: "बक्षीस", startDate: "प्रारंभ तारीख", save: "जतन करा", cancel: "रद्द करा", delete: "आव्हान हटवा", deleteConfirm: "तुम्हाला खात्री आहे का की तुम्ही हे आव्हान हटवू इच्छिता?", resetConfirm: "तुम्हाला खात्री आहे का की तुम्ही हे आव्हान रीसेट करू इच्छिता? सर्व प्रगती गमावली जाईल.", reset: "रीसेट", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "दिवस", days: "दिवस", of: "/", completed: "पूर्ण", remaining: "उर्वरित" },
    milestones: { firstWeek: "पहिला आठवडा", twoWeeks: "दोन आठवडे", oneMonth: "एक महिना", halfway: "अर्धा मार्ग", twoMonths: "दोन महिने", complete: "आव्हान पूर्ण" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 मिनिटे व्यायाम", description: "दररोज 45 मिनिटांचा व्यायाम पूर्ण करा", reward: "नवीन व्यायामाचे कपडे" },
      water: { name: "3 लिटर पाणी प्या", description: "किमान 3 लिटर पाणी पिऊन हायड्रेटेड रहा", reward: "स्पा दिवस" },
      reading: { name: "10 पाने वाचा", description: "दररोज किमान 10 पाने नॉन-फिक्शन पुस्तक वाचा", reward: "नवीन पुस्तक" },
      diet: { name: "आहाराचे पालन करा", description: "तुम्ही निवडलेल्या आरोग्यदायी खाण्याच्या योजनेवर टिका", reward: "आवडत्या रेस्टॉरंटमध्ये रात्रीचे जेवण" },
      alcohol: { name: "दारू नाही", description: "मद्यपान टाळा (आठवड्यातून 1 दिवस सुटी मिळाली)", reward: "वीकेंड ट्रिप" }
    }
  },
  gu: {
    appName: "75 Soft",
    tabs: { dashboard: "હોમ", today: "આજે", progress: "પ્રગતિ", profile: "પ્રોફાઇલ" },
    dashboard: { daysRemaining: "બાકી દિવસો", daysComplete: "પૂર્ણ દિવસો", yourChallenges: "તમારા પડકારો", add: "ઉમેરો", startYourJourney: "તમારી યાત્રા શરૂ કરો", addFirstChallenge: "75 દિવસનું પરિવર્તન શરૂ કરવા પહેલો પડકાર ઉમેરો", addChallenge: "પડકાર ઉમેરો" },
    today: { todaysTasks: "આજના કાર્યો", completed: "પૂર્ણ", finishDay: "બધું પૂર્ણ કરો", greatJob: "શાબાશ!", allTasksComplete: "તમે આજના બધા કાર્યો પૂર્ણ કર્યા!", keepGoing: "ચાલુ રાખો!", tasksRemaining: "કાર્યો બાકી", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "તમારી પ્રગતિ", currentStreak: "વર્તમાન શ્રેણી", longestStreak: "સૌથી લાંબી શ્રેણી", daysComplete: "પૂર્ણ દિવસો", completionRate: "પૂર્ણતા દર", calendarView: "75 દિવસ કેલેન્ડર", challengeProgress: "પડકાર પ્રગતિ", days: "દિવસો", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "પ્રોફાઇલ", milestones: "સિદ્ધિઓ", settings: "સેટિંગ્સ", addNewChallenge: "નવો પડકાર ઉમેરો", resetProgress: "પ્રગતિ રીસેટ કરો", changeLanguage: "ભાષા બદલો", selectLanguage: "ભાષા પસંદ કરો", cancel: "રદ કરો", yourName: "Your name" },
    challenge: { newChallenge: "નવો પડકાર", editChallenge: "પડકાર સંપાદિત કરો", challengeName: "પડકાર નામ", description: "વર્ણન", reward: "ઇનામ", startDate: "શરૂઆત તારીખ", save: "સાચવો", cancel: "રદ કરો", delete: "પડકાર કાઢી નાખો", deleteConfirm: "શું તમે ખરેખર આ પડકાર કાઢી નાખવા માંગો છો?", resetConfirm: "શું તમે ખરેખર આ પડકાર રીસેટ કરવા માંગો છો? બધી પ્રગતિ ખોવાઈ જશે.", reset: "રીસેટ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "દિવસ", days: "દિવસો", of: "/", completed: "પૂર્ણ", remaining: "બાકી" },
    milestones: { firstWeek: "પહેલું અઠવાડિયું", twoWeeks: "બે અઠવાડિયા", oneMonth: "એક મહિનો", halfway: "અડધો રસ્તો", twoMonths: "બે મહિના", complete: "પડકાર પૂર્ણ" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 મિનિટ કસરત", description: "દરરોજ 45 મિનિટની કસરત પૂર્ણ કરો", reward: "નવા કસરતના કપડાં" },
      water: { name: "3 લિટર પાણી પીવો", description: "ઓછામાં ઓછા 3 લિટર પાણી પીને હાઇડ્રેટેડ રહો", reward: "સ્પા દિવસ" },
      reading: { name: "10 પાના વાંચો", description: "દરરોજ ઓછામાં ઓછા 10 પાના નોન-ફિક્શન પુસ્તક વાંચો", reward: "નવું પુસ્તક" },
      diet: { name: "આહારનું પાલન કરો", description: "તમે પસંદ કરેલી સ્વસ્થ ખાવાની યોજના પર ટકી રહો", reward: "પ્રિય રેસ્ટોરન્ટમાં રાત્રિભોજન" },
      alcohol: { name: "દારૂ નહીં", description: "દારૂથી દૂર રહો (અઠવાડિયામાં 1 દિવસ રજા મળી)", reward: "વીકએન્ડ ટ્રિપ" }
    }
  },
  kn: {
    appName: "75 Soft",
    tabs: { dashboard: "ಮುಖಪುಟ", today: "ಇಂದು", progress: "ಪ್ರಗತಿ", profile: "ಪ್ರೊಫೈಲ್" },
    dashboard: { daysRemaining: "ಉಳಿದ ದಿನಗಳು", daysComplete: "ಪೂರ್ಣ ದಿನಗಳು", yourChallenges: "ನಿಮ್ಮ ಸವಾಲುಗಳು", add: "ಸೇರಿಸಿ", startYourJourney: "ನಿಮ್ಮ ಪ್ರಯಾಣ ಪ್ರಾರಂಭಿಸಿ", addFirstChallenge: "75 ದಿನಗಳ ಬದಲಾವಣೆ ಪ್ರಾರಂಭಿಸಲು ಮೊದಲ ಸವಾಲು ಸೇರಿಸಿ", addChallenge: "ಸವಾಲು ಸೇರಿಸಿ" },
    today: { todaysTasks: "ಇಂದಿನ ಕಾರ್ಯಗಳು", completed: "ಪೂರ್ಣ", finishDay: "ಎಲ್ಲಾ ಪೂರ್ಣಗೊಳಿಸಿ", greatJob: "ಅದ್ಭುತ!", allTasksComplete: "ನೀವು ಇಂದಿನ ಎಲ್ಲಾ ಕಾರ್ಯಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ!", keepGoing: "ಮುಂದುವರಿಸಿ!", tasksRemaining: "ಕಾರ್ಯಗಳು ಉಳಿದಿವೆ", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "ನಿಮ್ಮ ಪ್ರಗತಿ", currentStreak: "ಪ್ರಸ್ತುತ ಸರಣಿ", longestStreak: "ಅತಿ ಉದ್ದ ಸರಣಿ", daysComplete: "ಪೂರ್ಣ ದಿನಗಳು", completionRate: "ಪೂರ್ಣಗೊಳಿಸುವ ದರ", calendarView: "75 ದಿನಗಳ ಕ್ಯಾಲೆಂಡರ್", challengeProgress: "ಸವಾಲು ಪ್ರಗತಿ", days: "ದಿನಗಳು", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "ಪ್ರೊಫೈಲ್", milestones: "ಮೈಲಿಗಲ್ಲುಗಳು", settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", addNewChallenge: "ಹೊಸ ಸವಾಲು ಸೇರಿಸಿ", resetProgress: "ಪ್ರಗತಿ ಮರುಹೊಂದಿಸಿ", changeLanguage: "ಭಾಷೆ ಬದಲಿಸಿ", selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ", cancel: "ರದ್ದುಮಾಡಿ", yourName: "Your name" },
    challenge: { newChallenge: "ಹೊಸ ಸವಾಲು", editChallenge: "ಸವಾಲು ಸಂಪಾದಿಸಿ", challengeName: "ಸವಾಲು ಹೆಸರು", description: "ವಿವರಣೆ", reward: "ಬಹುಮಾನ", startDate: "ಪ್ರಾರಂಭ ದಿನಾಂಕ", save: "ಉಳಿಸಿ", cancel: "ರದ್ದುಮಾಡಿ", delete: "ಸವಾಲು ಅಳಿಸಿ", deleteConfirm: "ನೀವು ಈ ಸವಾಲನ್ನು ಅಳಿಸಲು ಖಚಿತವಾಗಿದ್ದೀರಾ?", resetConfirm: "ನೀವು ಈ ಸವಾಲನ್ನು ಮರುಹೊಂದಿಸಲು ಖಚಿತವಾಗಿದ್ದೀರಾ? ಎಲ್ಲಾ ಪ್ರಗತಿ ಕಳೆದುಹೋಗುತ್ತದೆ.", reset: "ಮರುಹೊಂದಿಸಿ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "ದಿನ", days: "ದಿನಗಳು", of: "/", completed: "ಪೂರ್ಣ", remaining: "ಉಳಿದಿದೆ" },
    milestones: { firstWeek: "ಮೊದಲ ವಾರ", twoWeeks: "ಎರಡು ವಾರಗಳು", oneMonth: "ಒಂದು ತಿಂಗಳು", halfway: "ಅರ್ಧದಾರಿ", twoMonths: "ಎರಡು ತಿಂಗಳು", complete: "ಸವಾಲು ಪೂರ್ಣ" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 ನಿಮಿಷ ವ್ಯಾಯಾಮ", description: "ಪ್ರತಿ ದಿನ 45 ನಿಮಿಷ ವ್ಯಾಯಾಮ ಮುಗಿಸಿ", reward: "ಹೊಸ ವ್ಯಾಯಾಮ ಬಟ್ಟೆ" },
      water: { name: "3 ಲೀಟರ್ ನೀರು ಕುಡಿಯಿರಿ", description: "ಕನಿಷ್ಠ 3 ಲೀಟರ್ ನೀರು ಕುಡಿದು ಹೈಡ್ರೇಟ್ ಆಗಿರಿ", reward: "ಸ್ಪಾ ದಿನ" },
      reading: { name: "10 ಪುಟಗಳು ಓದಿ", description: "ಪ್ರತಿ ದಿನ ಕನಿಷ್ಠ 10 ಪುಟ ನಾನ್-ಫಿಕ್ಷನ್ ಪುಸ್ತಕ ಓದಿ", reward: "ಹೊಸ ಪುಸ್ತಕ" },
      diet: { name: "ಡಯಟ್ ಅನುಸರಿಸಿ", description: "ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಆರೋಗ್ಯಕರ ಆಹಾರ ಯೋಜನೆಯನ್ನು ಅನುಸರಿಸಿ", reward: "ಇಷ್ಟವಾದ ರೆಸ್ಟೋರೆಂಟ್‌ನಲ್ಲಿ ಡಿನ್ನರ್" },
      alcohol: { name: "ಮದ್ಯ ಬೇಡ", description: "ಮದ್ಯಪಾನವನ್ನು ತಪ್ಪಿಸಿ (ವಾರದಲ್ಲಿ 1 ದಿನ ರಜೆ ಅನುಮತಿಸಲಾಗಿದೆ)", reward: "ವಾರಾಂತ್ಯ ಪ್ರವಾಸ" }
    }
  },
  ml: {
    appName: "75 Soft",
    tabs: { dashboard: "ഹോം", today: "ഇന്ന്", progress: "പുരോഗതി", profile: "പ്രൊഫൈൽ" },
    dashboard: { daysRemaining: "ബാക്കി ദിവസങ്ങൾ", daysComplete: "പൂർത്തിയായ ദിവസങ്ങൾ", yourChallenges: "നിങ്ങളുടെ വെല്ലുവിളികൾ", add: "ചേർക്കുക", startYourJourney: "നിങ്ങളുടെ യാത്ര ആരംഭിക്കുക", addFirstChallenge: "75 ദിവസത്തെ മാറ്റം ആരംഭിക്കാൻ ആദ്യ വെല്ലുവിളി ചേർക്കുക", addChallenge: "വെല്ലുവിളി ചേർക്കുക" },
    today: { todaysTasks: "ഇന്നത്തെ ടാസ്‌ക്കുകൾ", completed: "പൂർത്തിയായി", finishDay: "എല്ലാം പൂർത്തിയാക്കുക", greatJob: "നന്നായി!", allTasksComplete: "ഇന്നത്തെ എല്ലാ ടാസ്‌ക്കുകളും പൂർത്തിയാക്കി!", keepGoing: "തുടരുക!", tasksRemaining: "ടാസ്‌ക്കുകൾ ബാക്കി", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "നിങ്ങളുടെ പുരോഗതി", currentStreak: "നിലവിലെ സ്ട്രീക്ക്", longestStreak: "ഏറ്റവും നീണ്ട സ്ട്രീക്ക്", daysComplete: "പൂർത്തിയായ ദിവസങ്ങൾ", completionRate: "പൂർത്തീകരണ നിരക്ക്", calendarView: "75 ദിവസ കലണ്ടർ", challengeProgress: "വെല്ലുവിളി പുരോഗതി", days: "ദിവസങ്ങൾ", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "പ്രൊഫൈൽ", milestones: "നാഴികക്കല്ലുകൾ", settings: "ക്രമീകരണങ്ങൾ", addNewChallenge: "പുതിയ വെല്ലുവിളി ചേർക്കുക", resetProgress: "പുരോഗതി റീസെറ്റ് ചെയ്യുക", changeLanguage: "ഭാഷ മാറ്റുക", selectLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക", cancel: "റദ്ദാക്കുക", yourName: "Your name" },
    challenge: { newChallenge: "പുതിയ വെല്ലുവിളി", editChallenge: "വെല്ലുവിളി എഡിറ്റ് ചെയ്യുക", challengeName: "വെല്ലുവിളി പേര്", description: "വിവരണം", reward: "സമ്മാനം", startDate: "ആരംഭ തീയതി", save: "സേവ് ചെയ്യുക", cancel: "റദ്ദാക്കുക", delete: "വെല്ലുവിളി ഇല്ലാതാക്കുക", deleteConfirm: "ഈ വെല്ലുവിളി ഇല്ലാതാക്കണമെന്ന് ഉറപ്പാണോ?", resetConfirm: "ഈ വെല്ലുവിളി റീസെറ്റ് ചെയ്യണമെന്ന് ഉറപ്പാണോ? എല്ലാ പുരോഗതിയും നഷ്ടപ്പെടും.", reset: "റീസെറ്റ്", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "ദിവസം", days: "ദിവസങ്ങൾ", of: "/", completed: "പൂർത്തിയായി", remaining: "ബാക്കി" },
    milestones: { firstWeek: "ഒന്നാം ആഴ്ച", twoWeeks: "രണ്ട് ആഴ്ച", oneMonth: "ഒരു മാസം", halfway: "പകുതി വഴി", twoMonths: "രണ്ട് മാസം", complete: "വെല്ലുവിളി പൂർത്തിയായി" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45 മിനിറ്റ് വ്യായാമം", description: "ഓരോ ദിവസവും 45 മിനിറ്റ് വ്യായാമം പൂർത്തിയാക്കുക", reward: "പുതിയ വ്യായാമ വസ്ത്രം" },
      water: { name: "3 ലിറ്റർ വെള്ളം കുടിക്കുക", description: "കുറഞ്ഞത് 3 ലിറ്റർ വെള്ളം കുടിച്ച് ഹൈഡ്രേറ്റഡ് ആയിരിക്കുക", reward: "സ്പാ ദിനം" },
      reading: { name: "10 പേജുകൾ വായിക്കുക", description: "ദിവസേന കുറഞ്ഞത് 10 പേജ് നോൺ-ഫിക്ഷൻ പുസ്തകം വായിക്കുക", reward: "പുതിയ പുസ്തകം" },
      diet: { name: "ഭക്ഷണക്രമം പിന്തുടരുക", description: "നിങ്ങൾ തിരഞ്ഞെടുത്ത ആരോഗ്യകരമായ ഭക്ഷണ പദ്ധതി പിന്തുടരുക", reward: "പ്രിയപ്പെട്ട റെസ്റ്റോറന്റിൽ അത്താഴം" },
      alcohol: { name: "മദ്യം വേണ്ട", description: "മദ്യപാനം ഒഴിവാക്കുക (ആഴ്ചയിൽ 1 ദിവസം അവധി അനുവദനീയം)", reward: "വാരാന്ത്യ യാത്ര" }
    }
  },
  si: {
    appName: "75 Soft",
    tabs: { dashboard: "මුල් පිටුව", today: "අද", progress: "ප්‍රගතිය", profile: "පැතිකඩ" },
    dashboard: { daysRemaining: "ඉතිරි දින", daysComplete: "සම්පූර්ණ දින", yourChallenges: "ඔබේ අභියෝග", add: "එකතු කරන්න", startYourJourney: "ඔබේ ගමන ආරම්භ කරන්න", addFirstChallenge: "දින 75ක පරිවර්තනය ආරම්භ කිරීමට පළමු අභියෝගය එකතු කරන්න", addChallenge: "අභියෝගය එකතු කරන්න" },
    today: { todaysTasks: "අද කාර්යයන්", completed: "සම්පූර්ණයි", finishDay: "සියල්ල සම්පූර්ණ කරන්න", greatJob: "නියමයි!", allTasksComplete: "ඔබ අද සියලු කාර්යයන් සම්පූර්ණ කළා!", keepGoing: "ඉදිරියට යන්න!", tasksRemaining: "කාර්යයන් ඉතිරියි", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "ඔබේ ප්‍රගතිය", currentStreak: "වත්මන් ධාවනය", longestStreak: "දිගම ධාවනය", daysComplete: "සම්පූර්ණ දින", completionRate: "සම්පූර්ණ අනුපාතය", calendarView: "දින 75 දින දර්ශනය", challengeProgress: "අභියෝග ප්‍රගතිය", days: "දින", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "පැතිකඩ", milestones: "සන්ධිස්ථාන", settings: "සැකසුම්", addNewChallenge: "නව අභියෝගය එකතු කරන්න", resetProgress: "ප්‍රගතිය යළි පිහිටුවන්න", changeLanguage: "භාෂාව වෙනස් කරන්න", selectLanguage: "භාෂාව තෝරන්න", cancel: "අවලංගු කරන්න", yourName: "Your name" },
    challenge: { newChallenge: "නව අභියෝගය", editChallenge: "අභියෝගය සංස්කරණය කරන්න", challengeName: "අභියෝග නාමය", description: "විස්තරය", reward: "ත්‍යාගය", startDate: "ආරම්භක දිනය", save: "සුරකින්න", cancel: "අවලංගු කරන්න", delete: "අභියෝගය මකන්න", deleteConfirm: "මෙම අභියෝගය මැකීමට අවශ්‍ය බව විශ්වාසද?", resetConfirm: "මෙම අභියෝගය යළි පිහිටුවීමට අවශ්‍ය බව විශ්වාසද? සියලු ප්‍රගතිය නැති වේ.", reset: "යළි පිහිටුවන්න", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "දිනය", days: "දින", of: "/", completed: "සම්පූර්ණයි", remaining: "ඉතිරි" },
    milestones: { firstWeek: "පළමු සතිය", twoWeeks: "සති දෙක", oneMonth: "මාසයක්", halfway: "අඩ මග", twoMonths: "මාස දෙක", complete: "අභියෝගය සම්පූර්ණයි" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "මිනිත්තු 45 ව්‍යායාමය", description: "සෑම දිනකම මිනිත්තු 45 ව්‍යායාමයක් සම්පූර්ණ කරන්න", reward: "නව ක්‍රීඩා ඇඳුම්" },
      water: { name: "ලීටර් 3ක් වතුර බොන්න", description: "අවම වශයෙන් ලීටර් 3ක් වතුර බීමෙන් ජලහරණය වන්න", reward: "ස්පා දිනය" },
      reading: { name: "පිටු 10ක් කියවන්න", description: "දිනපතා අවම වශයෙන් පිටු 10ක් නොන්-ෆික්ෂන් පොතක් කියවන්න", reward: "නව පොතක්" },
      diet: { name: "ආහාර වේලාව අනුගමනය කරන්න", description: "ඔබ තෝරාගත් සෞඛ්‍ය සම්පන්න ආහාර සැලැස්මට අනුගත වන්න", reward: "ප්‍රියතම අවන්හලේ රාත්‍රී ආහාරය" },
      alcohol: { name: "මත්පැන් නැහැ", description: "මත්පැන් වලින් වළකින්න (සතියකට දින 1ක නිවාඩුවක් අවසර ඇත)", reward: "සති අන්ත සංචාරයක්" }
    }
  },
  my: {
    appName: "75 Soft",
    tabs: { dashboard: "ပင်မစာမျက်နှာ", today: "ယနေ့", progress: "တိုးတက်မှု", profile: "ပရိုဖိုင်" },
    dashboard: { daysRemaining: "ကျန်ရှိရက်", daysComplete: "ပြီးဆုံးရက်", yourChallenges: "သင့်စိန်ခေါ်မှုများ", add: "ထည့်ပါ", startYourJourney: "သင့်ခရီးစတင်ပါ", addFirstChallenge: "ရက် 75 အပြောင်းအလဲစတင်ရန် ပထမစိန်ခေါ်မှုထည့်ပါ", addChallenge: "စိန်ခေါ်မှုထည့်ပါ" },
    today: { todaysTasks: "ယနေ့လုပ်ငန်းများ", completed: "ပြီးစီး", finishDay: "အားလုံးပြီးပါ", greatJob: "ကောင်းလိုက်တာ!", allTasksComplete: "ယနေ့လုပ်ငန်းအားလုံးပြီးဆုံးပါပြီ!", keepGoing: "ဆက်သွားပါ!", tasksRemaining: "လုပ်ငန်းကျန်ရှိ", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "သင့်တိုးတက်မှု", currentStreak: "လက်ရှိဆက်တိုက်", longestStreak: "အရှည်ဆုံးဆက်တိုက်", daysComplete: "ပြီးဆုံးရက်", completionRate: "ပြီးစီးမှုနှုန်း", calendarView: "ရက် 75 ပြက္ခဒိန်", challengeProgress: "စိန်ခေါ်မှုတိုးတက်မှု", days: "ရက်", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "ပရိုဖိုင်", milestones: "မှတ်တိုင်များ", settings: "ဆက်တင်များ", addNewChallenge: "စိန်ခေါ်မှုအသစ်ထည့်ပါ", resetProgress: "တိုးတက်မှုပြန်စပါ", changeLanguage: "ဘာသာစကားပြောင်းပါ", selectLanguage: "ဘာသာစကားရွေးပါ", cancel: "ပယ်ဖျက်", yourName: "Your name" },
    challenge: { newChallenge: "စိန်ခေါ်မှုအသစ်", editChallenge: "စိန်ခေါ်မှုပြင်ပါ", challengeName: "စိန်ခေါ်မှုအမည်", description: "ဖော်ပြချက်", reward: "ဆုလာဘ်", startDate: "စတင်ရက်", save: "သိမ်းပါ", cancel: "ပယ်ဖျက်", delete: "စိန်ခေါ်မှုဖျက်ပါ", deleteConfirm: "ဤစိန်ခေါ်မှုကိုဖျက်မှာသေချာပါသလား?", resetConfirm: "ဤစိန်ခေါ်မှုကိုပြန်စမှာသေချာပါသလား? တိုးတက်မှုအားလုံးဆုံးရှုံးပါမည်။", reset: "ပြန်စ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "ရက်", days: "ရက်", of: "/", completed: "ပြီးစီး", remaining: "ကျန်ရှိ" },
    milestones: { firstWeek: "ပထမအပတ်", twoWeeks: "နှစ်ပတ်", oneMonth: "တစ်လ", halfway: "တစ်ဝက်", twoMonths: "နှစ်လ", complete: "စိန်ခေါ်မှုပြီးဆုံး" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "မိနစ် ၄၅ လေ့ကျင့်ခန်း", description: "နေ့တိုင်း မိနစ် ၄၅ လေ့ကျင့်ခန်းကို ပြီးမြောက်ပါ", reward: "အားကစား အဝတ်အစားအသစ်" },
      water: { name: "ရေ ၃ လီတာ သောက်ပါ", description: "ရေ ၃ လီတာ အနည်းဆုံး သောက်၍ ရေဓာတ်ပြည့်ဝပါစေ", reward: "စပါးနေ့" },
      reading: { name: "စာမျက်နှာ ၁၀ ဖတ်ပါ", description: "နေ့တိုင်း အနည်းဆုံး စာမျက်နှာ ၁၀ အမှန်တကယ်ဖြစ်ရပ်စာအုပ် ဖတ်ပါ", reward: "စာအုပ်အသစ်" },
      diet: { name: "အစားအစာ ထိန်းပါ", description: "သင်ရွေးချယ်ထားသော ကျန်းမာရေးနှင့်ညီသော အစားအသောက် အစီအစဉ်ကို လိုက်နာပါ", reward: "ကြိုက်နှစ်သက်ရာ စားသောက်ဆိုင်တွင် ညစာ" },
      alcohol: { name: "အရက်မသောက်ပါ", description: "အရက်ကို ရှောင်ပါ (တစ်ပတ်လျှင် ၁ ရက် နားခွင့်ရှိ)", reward: "စနေ-တနင်္ဂနွေ ခရီးထွက်" }
    }
  },
  km: {
    appName: "75 Soft",
    tabs: { dashboard: "ទំព័រដើម", today: "ថ្ងៃនេះ", progress: "វឌ្ឍនភាព", profile: "ប្រវត្តិរូប" },
    dashboard: { daysRemaining: "ថ្ងៃនៅសល់", daysComplete: "ថ្ងៃបានបញ្ចប់", yourChallenges: "បញ្ហាប្រឈមរបស់អ្នក", add: "បន្ថែម", startYourJourney: "ចាប់ផ្តើមដំណើរ", addFirstChallenge: "បន្ថែមបញ្ហាប្រឈមដំបូងដើម្បីចាប់ផ្តើមការផ្លាស់ប្តូរ 75 ថ្ងៃ", addChallenge: "បន្ថែមបញ្ហាប្រឈម" },
    today: { todaysTasks: "ភារកិច្ចថ្ងៃនេះ", completed: "បានបញ្ចប់", finishDay: "បញ្ចប់ទាំងអស់", greatJob: "ល្អណាស់!", allTasksComplete: "អ្នកបានបញ្ចប់ភារកិច្ចថ្ងៃនេះទាំងអស់!", keepGoing: "បន្តទៅ!", tasksRemaining: "ភារកិច្ចនៅសល់", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "វឌ្ឍនភាពរបស់អ្នក", currentStreak: "ខ្សែបច្ចុប្បន្ន", longestStreak: "ខ្សែវែងបំផុត", daysComplete: "ថ្ងៃបានបញ្ចប់", completionRate: "អត្រាបញ្ចប់", calendarView: "ប្រតិទិន 75 ថ្ងៃ", challengeProgress: "វឌ្ឍនភាពបញ្ហាប្រឈម", days: "ថ្ងៃ", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "ប្រវត្តិរូប", milestones: "សមិទ្ធិផល", settings: "ការកំណត់", addNewChallenge: "បន្ថែមបញ្ហាប្រឈមថ្មី", resetProgress: "កំណត់វឌ្ឍនភាពឡើងវិញ", changeLanguage: "ប្តូរភាសា", selectLanguage: "ជ្រើសភាសា", cancel: "បោះបង់", yourName: "Your name" },
    challenge: { newChallenge: "បញ្ហាប្រឈមថ្មី", editChallenge: "កែសម្រួលបញ្ហាប្រឈម", challengeName: "ឈ្មោះបញ្ហាប្រឈម", description: "ការពិពណ៌នា", reward: "រង្វាន់", startDate: "កាលបរិច្ឆេទចាប់ផ្តើម", save: "រក្សាទុក", cancel: "បោះបង់", delete: "លុបបញ្ហាប្រឈម", deleteConfirm: "អ្នកប្រាកដថាចង់លុបបញ្ហាប្រឈមនេះ?", resetConfirm: "អ្នកប្រាកដថាចង់កំណត់បញ្ហាប្រឈមនេះឡើងវិញ? វឌ្ឍនភាពទាំងអស់នឹងបាត់បង់។", reset: "កំណត់ឡើងវិញ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "ថ្ងៃ", days: "ថ្ងៃ", of: "/", completed: "បានបញ្ចប់", remaining: "នៅសល់" },
    milestones: { firstWeek: "សប្តាហ៍ដំបូង", twoWeeks: "ពីរសប្តាហ៍", oneMonth: "មួយខែ", halfway: "ពាក់កណ្តាល", twoMonths: "ពីរខែ", complete: "បញ្ហាប្រឈមបានបញ្ចប់" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "ហាត់ប្រាណ ៤៥ នាទី", description: "បញ្ចប់ការហាត់ប្រាណ ៤៥ នាទី រៀងរាល់ថ្ងៃ", reward: "សម្លៀកបំពាក់កីឡាថ្មី" },
      water: { name: "ផឹកទឹក ៣ លីត្រ", description: "រក្សាការជាប់ទឹក ដោយផឹកទឹកយ៉ាងតិច ៣ លីត្រ", reward: "ថ្ងៃស្ប៉ា" },
      reading: { name: "អាន ១០ ទំព័រ", description: "អានយ៉ាងតិច ១០ ទំព័រពីសៀវភៅមិនមែនរឿងប្រឌិតរៀងរាល់ថ្ងៃ", reward: "សៀវភៅថ្មី" },
      diet: { name: "អនុវត្តរបបអាហារ", description: "ប្រកាន់ខ្ជាប់នូវផែនការអាហារសុខភាពដែលអ្នកបានជ្រើសរើស", reward: "អាហារពេលល្ងាចនៅភោជនីយដ្ឋានដែលចូលចិត្ត" },
      alcohol: { name: "គ្មានស្រា", description: "ជៀសវាងភេសជ្ជៈដែលមានជាតិស្រា (អនុញ្ញាតឱ្យសម្រាក ១ ថ្ងៃក្នុងមួយសប្តាហ៍)", reward: "ដំណើរកំសាន្តចុងសប្តាហ៍" }
    }
  },
  lo: {
    appName: "75 Soft",
    tabs: { dashboard: "ໜ້າຫຼັກ", today: "ມື້ນີ້", progress: "ຄວາມກ້າວໜ້າ", profile: "ໂປຣໄຟລ໌" },
    dashboard: { daysRemaining: "ມື້ທີ່ເຫຼືອ", daysComplete: "ມື້ທີ່ສຳເລັດ", yourChallenges: "ສິ່ງທ້າທາຍຂອງທ່ານ", add: "ເພີ່ມ", startYourJourney: "ເລີ່ມການເດີນທາງຂອງທ່ານ", addFirstChallenge: "ເພີ່ມສິ່ງທ້າທາຍທຳອິດເພື່ອເລີ່ມການປ່ຽນແປງ 75 ມື້", addChallenge: "ເພີ່ມສິ່ງທ້າທາຍ" },
    today: { todaysTasks: "ໜ້າວຽກມື້ນີ້", completed: "ສຳເລັດ", finishDay: "ສຳເລັດທັງໝົດ", greatJob: "ດີຫຼາຍ!", allTasksComplete: "ທ່ານສຳເລັດໜ້າວຽກມື້ນີ້ທັງໝົດແລ້ວ!", keepGoing: "ສືບຕໍ່!", tasksRemaining: "ໜ້າວຽກເຫຼືອ", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "ຄວາມກ້າວໜ້າຂອງທ່ານ", currentStreak: "ຊຸດປັດຈຸບັນ", longestStreak: "ຊຸດຍາວທີ່ສຸດ", daysComplete: "ມື້ທີ່ສຳເລັດ", completionRate: "ອັດຕາສຳເລັດ", calendarView: "ປະຕິທິນ 75 ມື້", challengeProgress: "ຄວາມກ້າວໜ້າສິ່ງທ້າທາຍ", days: "ມື້", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "ໂປຣໄຟລ໌", milestones: "ເປົ້າໝາຍ", settings: "ການຕັ້ງຄ່າ", addNewChallenge: "ເພີ່ມສິ່ງທ້າທາຍໃໝ່", resetProgress: "ຕັ້ງຄວາມກ້າວໜ້າໃໝ່", changeLanguage: "ປ່ຽນພາສາ", selectLanguage: "ເລືອກພາສາ", cancel: "ຍົກເລີກ", yourName: "Your name" },
    challenge: { newChallenge: "ສິ່ງທ້າທາຍໃໝ່", editChallenge: "ແກ້ໄຂສິ່ງທ້າທາຍ", challengeName: "ຊື່ສິ່ງທ້າທາຍ", description: "ຄຳອະທິບາຍ", reward: "ລາງວັນ", startDate: "ວັນເລີ່ມຕົ້ນ", save: "ບັນທຶກ", cancel: "ຍົກເລີກ", delete: "ລຶບສິ່ງທ້າທາຍ", deleteConfirm: "ແນ່ໃຈບໍ່ວ່າຕ້ອງການລຶບສິ່ງທ້າທາຍນີ້?", resetConfirm: "ແນ່ໃຈບໍ່ວ່າຕ້ອງການຕັ້ງສິ່ງທ້າທາຍນີ້ໃໝ່? ຄວາມກ້າວໜ້າທັງໝົດຈະເສຍໄປ.", reset: "ຕັ້ງໃໝ່", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "ມື້", days: "ມື້", of: "/", completed: "ສຳເລັດ", remaining: "ເຫຼືອ" },
    milestones: { firstWeek: "ອາທິດທຳອິດ", twoWeeks: "ສອງອາທິດ", oneMonth: "ໜຶ່ງເດືອນ", halfway: "ເຄິ່ງທາງ", twoMonths: "ສອງເດືອນ", complete: "ສິ່ງທ້າທາຍສຳເລັດ" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "ອອກກຳລັງກາຍ 45 ນາທີ", description: "ອອກກຳລັງກາຍ 45 ນາທີໃຫ້ສຳເລັດທຸກມື້", reward: "ເຄື່ອງນຸ່ງກິລາໃໝ່" },
      water: { name: "ດື່ມນ້ຳ 3 ລິດ", description: "ຮັກສາຄວາມຊຸ່ມດ້ວຍການດື່ມນ້ຳຢ່າງໜ້ອຍ 3 ລິດ", reward: "ມື້ສະປາ" },
      reading: { name: "ອ່ານ 10 ໜ້າ", description: "ອ່ານໜັງສືບໍ່ແມ່ນນິຍາຍຢ່າງໜ້ອຍ 10 ໜ້າທຸກມື້", reward: "ປຶ້ມໃໝ່" },
      diet: { name: "ປະຕິບັດຕາມອາຫານ", description: "ປະຕິບັດຕາມແຜນອາຫານທີ່ດີຕໍ່ສຸຂະພາບທີ່ທ່ານເລືອກ", reward: "ອາຫານແລງທີ່ຮ້ານອາຫານທີ່ມັກ" },
      alcohol: { name: "ບໍ່ມີເຫຼົ້າ", description: "ຫຼີກລ່ຽງເຄື່ອງດື່ມແອນກໍຮໍ (ອະນຸຍາດໃຫ້ພັກ 1 ມື້ຕໍ່ອາທິດ)", reward: "ການເດີນທາງທ້າຍອາທິດ" }
    }
  },
  fil: {
    appName: "75 Soft",
    tabs: { dashboard: "Dashboard", today: "Ngayon", progress: "Progreso", profile: "Profile" },
    dashboard: { daysRemaining: "Natitirang Araw", daysComplete: "Natapos na Araw", yourChallenges: "Mga Hamon Mo", add: "Dagdag", startYourJourney: "Simulan ang Iyong Paglalakbay", addFirstChallenge: "Magdagdag ng unang hamon para simulan ang 75-araw na pagbabago", addChallenge: "Magdagdag ng Hamon" },
    today: { todaysTasks: "Mga Gawain Ngayon", completed: "natapos", finishDay: "Tapusin Lahat", greatJob: "Mahusay!", allTasksComplete: "Natapos mo na ang lahat ng gawain ngayon!", keepGoing: "Ituloy Mo!", tasksRemaining: "gawain natitira", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Iyong Progreso", currentStreak: "Kasalukuyang Streak", longestStreak: "Pinakamahabang Streak", daysComplete: "Natapos na Araw", completionRate: "Rate ng Pagkumpleto", calendarView: "75-Araw na Kalendaryo", challengeProgress: "Progreso ng Hamon", days: "araw", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profile", milestones: "Mga Milestone", settings: "Mga Setting", addNewChallenge: "Magdagdag ng Bagong Hamon", resetProgress: "I-reset ang Progreso", changeLanguage: "Palitan ang Wika", selectLanguage: "Pumili ng Wika", cancel: "Kanselahin", yourName: "Your name" },
    challenge: { newChallenge: "Bagong Hamon", editChallenge: "I-edit ang Hamon", challengeName: "Pangalan ng Hamon", description: "Paglalarawan", reward: "Gantimpala", startDate: "Petsa ng Pagsisimula", save: "I-save", cancel: "Kanselahin", delete: "Burahin ang Hamon", deleteConfirm: "Sigurado ka bang gusto mong burahin ang hamon na ito?", resetConfirm: "Sigurado ka bang gusto mong i-reset ang hamon na ito? Mawawala ang lahat ng progreso.", reset: "I-reset", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Araw", days: "Araw", of: "ng", completed: "Natapos", remaining: "Natitira" },
    milestones: { firstWeek: "Unang Linggo", twoWeeks: "Dalawang Linggo", oneMonth: "Isang Buwan", halfway: "Kalahati na", twoMonths: "Dalawang Buwan", complete: "Natapos ang Hamon" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45-minutong workout", description: "Kumpletuhin ang 45-minutong workout araw-araw", reward: "Bagong gym outfit" },
      water: { name: "Uminom ng 3L tubig", description: "Manatiling hydrated na may hindi bababa sa 3 litrong tubig", reward: "Spa day" },
      reading: { name: "Magbasa ng 10 pahina", description: "Magbasa ng hindi bababa sa 10 pahina ng non-fiction na libro araw-araw", reward: "Bagong libro" },
      diet: { name: "Sundin ang diet", description: "Sundin ang iyong piniling malusog na plano sa pagkain", reward: "Hapunan sa paboritong restaurant" },
      alcohol: { name: "Walang alak", description: "Iwasan ang mga inuming may alkohol (1 araw na pahinga sa isang linggo pinapayagan)", reward: "Weekend getaway" }
    }
  },
  sw: {
    appName: "75 Soft",
    tabs: { dashboard: "Dashibodi", today: "Leo", progress: "Maendeleo", profile: "Wasifu" },
    dashboard: { daysRemaining: "Siku Zilizobaki", daysComplete: "Siku Zilizokamilika", yourChallenges: "Changamoto Zako", add: "Ongeza", startYourJourney: "Anza Safari Yako", addFirstChallenge: "Ongeza changamoto yako ya kwanza kuanza mabadiliko ya siku 75", addChallenge: "Ongeza Changamoto" },
    today: { todaysTasks: "Kazi za Leo", completed: "imekamilika", finishDay: "Kamilisha Zote", greatJob: "Kazi Nzuri!", allTasksComplete: "Umekamilisha kazi zote za leo!", keepGoing: "Endelea!", tasksRemaining: "kazi zimebaki", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Maendeleo Yako", currentStreak: "Mfuatano wa Sasa", longestStreak: "Mfuatano Mrefu Zaidi", daysComplete: "Siku Zilizokamilika", completionRate: "Kiwango cha Ukamilishaji", calendarView: "Kalenda ya Siku 75", challengeProgress: "Maendeleo ya Changamoto", days: "siku", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Wasifu", milestones: "Mawe ya Mipaka", settings: "Mipangilio", addNewChallenge: "Ongeza Changamoto Mpya", resetProgress: "Weka Upya Maendeleo", changeLanguage: "Badilisha Lugha", selectLanguage: "Chagua Lugha", cancel: "Ghairi", yourName: "Your name" },
    challenge: { newChallenge: "Changamoto Mpya", editChallenge: "Hariri Changamoto", challengeName: "Jina la Changamoto", description: "Maelezo", reward: "Tuzo", startDate: "Tarehe ya Kuanza", save: "Hifadhi", cancel: "Ghairi", delete: "Futa Changamoto", deleteConfirm: "Una uhakika unataka kufuta changamoto hii?", resetConfirm: "Una uhakika unataka kuweka upya changamoto hii? Maendeleo yote yatapotea.", reset: "Weka Upya", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Siku", days: "Siku", of: "ya", completed: "Imekamilika", remaining: "Imebaki" },
    milestones: { firstWeek: "Wiki ya Kwanza", twoWeeks: "Wiki Mbili", oneMonth: "Mwezi Mmoja", halfway: "Nusu ya Njia", twoMonths: "Miezi Miwili", complete: "Changamoto Imekamilika" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Mazoezi dakika 45", description: "Kamilisha mazoezi ya dakika 45 kila siku", reward: "Nguo mpya za mazoezi" },
      water: { name: "Kunywa maji lita 3", description: "Kaa na maji kwa kunywa angalau lita 3 za maji", reward: "Siku ya spa" },
      reading: { name: "Soma kurasa 10", description: "Soma angalau kurasa 10 za kitabu kisichokuwa cha hadithi kila siku", reward: "Kitabu kipya" },
      diet: { name: "Fuata lishe", description: "Shikamana na mpango wako wa kula vizuri uliouchagua", reward: "Chakula cha jioni katika mkahawa unaoupenda" },
      alcohol: { name: "Hakuna pombe", description: "Epuka vinywaji vya kilevi (siku 1 ya mapumziko kwa wiki inaruhusiwa)", reward: "Likizo ya wiki" }
    }
  },
  am: {
    appName: "75 Soft",
    tabs: { dashboard: "ዳሽቦርድ", today: "ዛሬ", progress: "ሂደት", profile: "መገለጫ" },
    dashboard: { daysRemaining: "የቀሩ ቀናት", daysComplete: "የተጠናቀቁ ቀናት", yourChallenges: "ፈተናዎችህ", add: "ጨምር", startYourJourney: "ጉዞህን ጀምር", addFirstChallenge: "የ75 ቀን ለውጥ ለመጀመር የመጀመሪያ ፈተና ጨምር", addChallenge: "ፈተና ጨምር" },
    today: { todaysTasks: "የዛሬ ስራዎች", completed: "ተጠናቀቀ", finishDay: "ሁሉንም አጠናቅ", greatJob: "በጣም ጥሩ!", allTasksComplete: "የዛሬን ሁሉንም ስራዎች አጠናቀህ!", keepGoing: "ቀጥል!", tasksRemaining: "ስራዎች ቀረ", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "ሂደትህ", currentStreak: "የአሁኑ ተከታታይ", longestStreak: "ረጅሙ ተከታታይ", daysComplete: "የተጠናቀቁ ቀናት", completionRate: "የማጠናቀቅ ምጣኔ", calendarView: "የ75 ቀን ቀን መቁጠሪያ", challengeProgress: "የፈተና ሂደት", days: "ቀናት", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "መገለጫ", milestones: "ምዕራፎች", settings: "ቅንብሮች", addNewChallenge: "አዲስ ፈተና ጨምር", resetProgress: "ሂደት ዳግም አስጀምር", changeLanguage: "ቋንቋ ቀይር", selectLanguage: "ቋንቋ ምረጥ", cancel: "ሰርዝ", yourName: "Your name" },
    challenge: { newChallenge: "አዲስ ፈተና", editChallenge: "ፈተና አርትዕ", challengeName: "የፈተና ስም", description: "መግለጫ", reward: "ሽልማት", startDate: "የመጀመሪያ ቀን", save: "አስቀምጥ", cancel: "ሰርዝ", delete: "ፈተና ሰርዝ", deleteConfirm: "ይህን ፈተና መሰረዝ ትፈልጋለህ?", resetConfirm: "ይህን ፈተና ዳግም ማስጀመር ትፈልጋለህ? ሁሉም ሂደት ይጠፋል።", reset: "ዳግም አስጀምር", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "ቀን", days: "ቀናት", of: "ከ", completed: "ተጠናቀቀ", remaining: "ቀረ" },
    milestones: { firstWeek: "የመጀመሪያ ሳምንት", twoWeeks: "ሁለት ሳምንት", oneMonth: "አንድ ወር", halfway: "ግማሽ መንገድ", twoMonths: "ሁለት ወራት", complete: "ፈተና ተጠናቀቀ" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "የ45 ደቂቃ ስፖርት", description: "በየቀኑ የ45 ደቂቃ ስፖርት ያጠናቅቁ", reward: "አዲስ የስፖርት ልብስ" },
      water: { name: "3 ሊትር ውሃ ይጠጡ", description: "ቢያንስ 3 ሊትር ውሃ በመጠጣት ውሃማ ይሁኑ", reward: "የስፓ ቀን" },
      reading: { name: "10 ገጾች ያንብቡ", description: "በየቀኑ ቢያንስ 10 ገጾች ልቦለድ ያልሆነ መጽሐፍ ያንብቡ", reward: "አዲስ መጽሐፍ" },
      diet: { name: "አመጋገብን ይከተሉ", description: "የመረጡትን ጤናማ የአመጋገብ እቅድ ይከተሉ", reward: "በሚወዱት ምግብ ቤት እራት" },
      alcohol: { name: "አልኮል የለም", description: "አልኮሆል ያላቸው መጠጦችን ያስወግዱ (በሳምንት 1 ቀን እረፍት ይፈቀዳል)", reward: "የቅዳሜ-እሁድ ጉዞ" }
    }
  },
  ha: {
    appName: "75 Soft",
    tabs: { dashboard: "Gida", today: "Yau", progress: "Ci gaba", profile: "Bayanin kai" },
    dashboard: { daysRemaining: "Ranar da ya rage", daysComplete: "Ranar da aka gama", yourChallenges: "Kalubalen ku", add: "Kara", startYourJourney: "Fara tafiyar ku", addFirstChallenge: "Kara kalubale na farko don fara canji na kwanaki 75", addChallenge: "Kara Kalubale" },
    today: { todaysTasks: "Ayyukan yau", completed: "an gama", finishDay: "Gama Duka", greatJob: "Da kyau!", allTasksComplete: "Kun gama duk ayyukan yau!", keepGoing: "Ci gaba!", tasksRemaining: "ayyuka sun rage", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Ci gaban ku", currentStreak: "Jerin yanzu", longestStreak: "Jerin mafi tsawo", daysComplete: "Ranar da aka gama", completionRate: "Kimar gamawa", calendarView: "Kalandar kwanaki 75", challengeProgress: "Ci gaban kalubale", days: "kwanaki", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Bayanin kai", milestones: "Nasarori", settings: "Saituna", addNewChallenge: "Kara Kalubale Sabo", resetProgress: "Sake saita ci gaba", changeLanguage: "Canja harshe", selectLanguage: "Zabi harshe", cancel: "Soke", yourName: "Your name" },
    challenge: { newChallenge: "Kalubale Sabo", editChallenge: "Gyara Kalubale", challengeName: "Sunan Kalubale", description: "Bayani", reward: "Kyauta", startDate: "Ranar farawa", save: "Ajiye", cancel: "Soke", delete: "Share Kalubale", deleteConfirm: "Kuna tabbata kuna son share wannan kalubale?", resetConfirm: "Kuna tabbata kuna son sake saita wannan kalubale? Duk ci gaba za a rasa.", reset: "Sake saita", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Rana", days: "Kwanaki", of: "na", completed: "An gama", remaining: "Ya rage" },
    milestones: { firstWeek: "Mako na farko", twoWeeks: "Mako biyu", oneMonth: "Wata daya", halfway: "Rabi", twoMonths: "Watanni biyu", complete: "An gama Kalubale" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Motsa jiki na minti 45", description: "Kammala motsa jiki na minti 45 kowace rana", reward: "Sabon kayan motsa jiki" },
      water: { name: "Sha lita 3 na ruwa", description: "Ka kasance da ruwa ta hanyar shan aƙalla lita 3 na ruwa", reward: "Ranar spa" },
      reading: { name: "Karanta shafuka 10", description: "Karanta aƙalla shafuka 10 na littafin da ba almara ba kowace rana", reward: "Sabon littafi" },
      diet: { name: "Bi abincin", description: "Ka ci gaba da tsarin cin abinci mai kyau da ka zaɓa", reward: "Abincin dare a gidan abincin da kake so" },
      alcohol: { name: "Babu barasa", description: "Guje wa abubuwan sha masu giya (ana ba da izinin hutu rana 1 a mako)", reward: "Baligar karshen mako" }
    }
  },
  yo: {
    appName: "75 Soft",
    tabs: { dashboard: "Ile", today: "Loni", progress: "Ilọsiwaju", profile: "Profaili" },
    dashboard: { daysRemaining: "Ọjọ ti o ku", daysComplete: "Ọjọ ti o pari", yourChallenges: "Ipenija rẹ", add: "Fikun", startYourJourney: "Bẹrẹ irin-ajo rẹ", addFirstChallenge: "Fi ipenija akọkọ kun lati bẹrẹ iyipada ọjọ 75", addChallenge: "Fi Ipenija kun" },
    today: { todaysTasks: "Iṣẹ oni", completed: "ti pari", finishDay: "Pari Gbogbo", greatJob: "Daradara!", allTasksComplete: "O ti pari gbogbo iṣẹ oni!", keepGoing: "Tesiwaju!", tasksRemaining: "iṣẹ ku", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Ilọsiwaju rẹ", currentStreak: "Ila lọwọlọwọ", longestStreak: "Ila ti o gunjulo", daysComplete: "Ọjọ ti o pari", completionRate: "Oṣuwọn ipari", calendarView: "Kalẹnda ọjọ 75", challengeProgress: "Ilọsiwaju ipenija", days: "ọjọ", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profaili", milestones: "Awọn aṣeyọri", settings: "Eto", addNewChallenge: "Fi Ipenija Titun kun", resetProgress: "Tun ilọsiwaju bẹrẹ", changeLanguage: "Yi ede pada", selectLanguage: "Yan ede", cancel: "Fagilee", yourName: "Your name" },
    challenge: { newChallenge: "Ipenija Titun", editChallenge: "Satunkọ Ipenija", challengeName: "Orukọ Ipenija", description: "Apejuwe", reward: "Ẹbun", startDate: "Ọjọ ibẹrẹ", save: "Fipamọ", cancel: "Fagilee", delete: "Pa Ipenija rẹ", deleteConfirm: "Ṣe o da ọ loju pe o fẹ pa ipenija yii?", resetConfirm: "Ṣe o da ọ loju pe o fẹ tun ipenija yii bẹrẹ? Gbogbo ilọsiwaju yoo sọnu.", reset: "Tun bẹrẹ", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Ọjọ", days: "Ọjọ", of: "ninu", completed: "Ti pari", remaining: "Ku" },
    milestones: { firstWeek: "Ọsẹ akọkọ", twoWeeks: "Ọsẹ meji", oneMonth: "Oṣu kan", halfway: "Arin ọna", twoMonths: "Oṣu meji", complete: "Ipenija ti pari" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Ìdárayá ìṣẹ́jú 45", description: "Pari ìdárayá ìṣẹ́jú 45 ní ọjọ́ kọ̀ọ̀kan", reward: "Aṣọ ìdárayá tuntun" },
      water: { name: "Mu omi lita 3", description: "Jẹ́ omi tó tó nípa mímu omi lita 3 ó kéré jù", reward: "Ọjọ́ spa" },
      reading: { name: "Ka ojú-ìwé 10", description: "Ka ojú-ìwé 10 ó kéré jù ti ìwé tí kì í ṣe àròsọ ní ọjọ́ kọ̀ọ̀kan", reward: "Ìwé tuntun" },
      diet: { name: "Tẹ̀lé oúnjẹ", description: "Dúró sí ètò jíjẹun tí ó dára fún ara rẹ tí o yàn", reward: "Oúnjẹ alẹ́ ní ilé oúnjẹ àyànfẹ́" },
      alcohol: { name: "Kò sí ọtí", description: "Yàgò fún àwọn ohun mímu tí ó ní ọtí (1 ọjọ́ ìsinmi ní ọ̀sẹ̀ kan jẹ́ ìtẹ̀wọ́gbà)", reward: "Ìrìn àjò ìsinmi ọ̀sẹ̀" }
    }
  },
  zu: {
    appName: "75 Soft",
    tabs: { dashboard: "Ikhaya", today: "Namuhla", progress: "Inqubekela phambili", profile: "Iphrofayela" },
    dashboard: { daysRemaining: "Izinsuku ezisele", daysComplete: "Izinsuku eziphelile", yourChallenges: "Izinselelo zakho", add: "Engeza", startYourJourney: "Qala uhambo lwakho", addFirstChallenge: "Engeza inselelo yokuqala ukuqala ushintsho lwezinsuku ezingu-75", addChallenge: "Engeza Inselelo" },
    today: { todaysTasks: "Imisebenzi yanamuhla", completed: "kuphelile", finishDay: "Qeda Konke", greatJob: "Kuhle!", allTasksComplete: "Uqede yonke imisebenzi yanamuhla!", keepGoing: "Qhubeka!", tasksRemaining: "imisebenzi isele", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Inqubekela yakho phambili", currentStreak: "Uchungechunge lwamanje", longestStreak: "Uchungechunge olude kunalo lonke", daysComplete: "Izinsuku eziphelile", completionRate: "Izinga lokuqeda", calendarView: "Ikhalenda lezinsuku ezingu-75", challengeProgress: "Inqubekela yenselelo phambili", days: "izinsuku", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Iphrofayela", milestones: "Izimpumelelo", settings: "Izilungiselelo", addNewChallenge: "Engeza Inselelo Entsha", resetProgress: "Setha kabusha inqubekela phambili", changeLanguage: "Shintsha ulimi", selectLanguage: "Khetha ulimi", cancel: "Khansela", yourName: "Your name" },
    challenge: { newChallenge: "Inselelo Entsha", editChallenge: "Hlela Inselelo", challengeName: "Igama Lenselelo", description: "Incazelo", reward: "Umklomelo", startDate: "Usuku lokuqala", save: "Gcina", cancel: "Khansela", delete: "Susa Inselelo", deleteConfirm: "Uqinisekile ukuthi ufuna ukususa le nselelo?", resetConfirm: "Uqinisekile ukuthi ufuna ukusetha kabusha le nselelo? Yonke inqubekela phambili izoshabalala.", reset: "Setha kabusha", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Usuku", days: "Izinsuku", of: "ka", completed: "Kuphelile", remaining: "Kusele" },
    milestones: { firstWeek: "Iviki lokuqala", twoWeeks: "Amaviki amabili", oneMonth: "Inyanga eyodwa", halfway: "Phakathi nendawo", twoMonths: "Izinyanga ezimbili", complete: "Inselelo iphelile" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "Ukuzivocavoca okumaminithi angu-45", description: "Qeda ukuzivocavoca okumaminithi angu-45 nsuku zonke", reward: "Izingubo zokuzivocavoca ezintsha" },
      water: { name: "Phuza amalitha angu-3 amanzi", description: "Hlala unamanzi ngokuphuza okungenani amalitha angu-3 amanzi", reward: "Usuku lwe-spa" },
      reading: { name: "Funda amakhasi angu-10", description: "Funda okungenani amakhasi angu-10 encwadi engeyona eyezindaba zonke", reward: "Incwadi entsha" },
      diet: { name: "Landela ukudla okuthile", description: "Namathela ohlelweni lwakho lokudla okunempilo olikhethe", reward: "Isidlo sakusihlwa esitolo sokudla osithandayo" },
      alcohol: { name: "Akukho utshwala", description: "Gwema iziphuzo ezinophuzwana (usuku olu-1 lokuphumula ngeviki luvumelekile)", reward: "Uhambo lwempelasonto" }
    }
  },
  af: {
    appName: "75 Soft",
    tabs: { dashboard: "Tuisblad", today: "Vandag", progress: "Vordering", profile: "Profiel" },
    dashboard: { daysRemaining: "Dae Oor", daysComplete: "Dae Voltooi", yourChallenges: "Jou Uitdagings", add: "Voeg By", startYourJourney: "Begin Jou Reis", addFirstChallenge: "Voeg jou eerste uitdaging by om jou 75-dae transformasie te begin", addChallenge: "Voeg Uitdaging By" },
    today: { todaysTasks: "Vandag se Take", completed: "voltooi", finishDay: "Voltooi Alles", greatJob: "Goed Gedoen!", allTasksComplete: "Jy het al vandag se take voltooi!", keepGoing: "Hou Aan!", tasksRemaining: "take oor", addWater: "+250ml", addPages: "+1 page", startTimer: "Start Timer" },
    progress: { yourProgress: "Jou Vordering", currentStreak: "Huidige Reeks", longestStreak: "Langste Reeks", daysComplete: "Dae Voltooi", completionRate: "Voltooiingskoers", calendarView: "75-Dae Kalender", challengeProgress: "Uitdaging Vordering", days: "dae", weakestChallenge: "Weakest Challenge", weeklyTrend: "Weekly Trend", mostMissed: "Most Missed", thisWeek: "This Week", improvement: "Improving", decline: "Declining", steady: "Steady" },
    profile: { profile: "Profiel", milestones: "Mylpale", settings: "Instellings", addNewChallenge: "Voeg Nuwe Uitdaging By", resetProgress: "Herstel Vordering", changeLanguage: "Verander Taal", selectLanguage: "Kies Taal", cancel: "Kanselleer", yourName: "Your name" },
    challenge: { newChallenge: "Nuwe Uitdaging", editChallenge: "Wysig Uitdaging", challengeName: "Uitdaging Naam", description: "Beskrywing", reward: "Beloning", startDate: "Begindatum", save: "Stoor", cancel: "Kanselleer", delete: "Verwyder Uitdaging", deleteConfirm: "Is jy seker jy wil hierdie uitdaging verwyder?", resetConfirm: "Is jy seker jy wil hierdie uitdaging herstel? Alle vordering sal verlore gaan.", reset: "Herstel", namePlaceholder: "e.g., 45-minute workout", descriptionPlaceholder: "What does this challenge involve?", rewardPlaceholder: "What will you treat yourself to?" },
    common: { day: "Dag", days: "Dae", of: "van", completed: "Voltooi", remaining: "Oor" },
    milestones: { firstWeek: "Eerste Week", twoWeeks: "Twee Weke", oneMonth: "Een Maand", halfway: "Halfpad", twoMonths: "Twee Maande", complete: "Uitdaging Voltooi" },
    quotes: ["Small steps every day lead to big changes.", "Progress, not perfection.", "You are stronger than you think.", "Every day is a fresh start.", "Believe in yourself and all that you are.", "The only bad workout is the one that didn't happen.", "Consistency is the key to success.", "Your future self will thank you.", "One day at a time.", "You've got this!"],
    defaultChallenges: {
      workout: { name: "45-minuut oefening", description: "Voltooi elke dag 'n 45-minuut oefening", reward: "Nuwe oefenklere" },
      water: { name: "Drink 3L water", description: "Bly gehidreer deur minstens 3 liter water te drink", reward: "Spa dag" },
      reading: { name: "Lees 10 bladsye", description: "Lees daagliks minstens 10 bladsye van 'n nie-fiksie boek", reward: "Nuwe boek" },
      diet: { name: "Volg 'n dieet", description: "Hou by jou gekose gesonde eetplan", reward: "Aandete by gunsteling restaurant" },
      alcohol: { name: "Geen alkohol", description: "Vermy alkoholiese drankies (1 dag af per week toegelaat)", reward: "Naweek-wegbreek" }
    }
  }
};

const LANGUAGE_STORAGE_KEY = "@75soft_language";

export const getTranslation = (lang: LanguageCode): Translations => {
  return translations[lang] || translations.en;
};

export const saveLanguage = async (lang: LanguageCode): Promise<void> => {
  try {
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch (error) {
    console.error("Failed to save language:", error);
  }
};

export const loadLanguage = async (): Promise<LanguageCode> => {
  try {
    const lang = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (lang && languages.some(l => l.code === lang)) {
      return lang as LanguageCode;
    }
  } catch (error) {
    console.error("Failed to load language:", error);
  }
  return "en";
};
