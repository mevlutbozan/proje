import AsyncStorage from "@react-native-async-storage/async-storage";

export type LanguageCode = 
  | "en" | "tr" | "es" | "fr" | "de" | "pt" | "ru" | "zh" | "ar" | "hi";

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
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "ru", name: "Russian", nativeName: "Русский" },
  { code: "zh", name: "Chinese", nativeName: "中文" },
  { code: "ar", name: "Arabic", nativeName: "العربية" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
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
