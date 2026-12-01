/* Настройки анкеты-отзыва. ENDPOINT = то же веб-приложение Google Apps Script, что у /opros/ (только приём строки в таблицу).
   Ответ ложится в таблицу «Fit Club опрос» (полный текст в последней колонке), ПК раз в 5 минут пересылает его
   в группу «Марафоны бизнес план» и Кате в личку (Опрос_старых_участниц/opros_sync.py, задача FitClub_opros_sync).
   Если отправка не удалась, страница предлагает отправить Кате в Telegram. Секретов здесь нет и быть не должно. */
window.OPROS = {
  ENDPOINT: 'https://script.google.com/macros/s/AKfycbzlvfAjapoO9xdCf4BeemfyuIhXn4eXHxOlCeVglLlM7qDjgnF66wf7-bCf0ZhuLgMK/exec',
  TG_KATYA: 'https://t.me/catherina2442'
};
